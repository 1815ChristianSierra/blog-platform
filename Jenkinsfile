// Pipeline de integración continua de blog-platform.
// Corre dentro del Jenkins del proyecto (docker-compose.jenkins.yml).
pipeline {
  agent any

  options {
    timestamps()
    disableConcurrentBuilds()
    timeout(time: 45, unit: 'MINUTES')
    buildDiscarder(logRotator(numToKeepStr: '15'))
  }

  environment {
    CI = 'true'
    // Red de Docker donde vive Jenkins; el Postgres de pruebas se une a ella
    RED_DOCKER = 'blog-platform_default'
    // Red del entorno de staging (proyecto "blog-staging")
    RED_STAGING = 'blog-staging_default'
    // Postgres desechable de esta ejecución (EXECUTOR_NUMBER evita choques)
    PG_NAME = "blog-ci-pg-${env.EXECUTOR_NUMBER}"
    TEST_DATABASE_URL = "postgresql://ci:ci@blog-ci-pg-${env.EXECUTOR_NUMBER}:5432/blog_test?schema=public"
  }

  stages {
    stage('Dependencias') {
      parallel {
        stage('Backend') {
          steps {
            dir('backend') {
              sh 'node -v && npm -v'
              sh 'npm ci --no-audit --no-fund'
              // generate no se conecta a la BD, pero prisma.config.ts exige DATABASE_URL
              sh 'DATABASE_URL=postgresql://ci:ci@localhost:5432/ci npx prisma generate'
            }
          }
        }
        stage('Frontend') {
          steps {
            dir('frontend') {
              sh 'npm ci --no-audit --no-fund'
            }
          }
        }
      }
    }

    stage('Lint del frontend') {
      steps {
        dir('frontend') {
          sh 'npm run lint'
        }
      }
    }

    stage('Pruebas del backend') {
      steps {
        // Postgres 16 solo para esta ejecución; sin puertos publicados
        sh '''
          docker rm -f "$PG_NAME" >/dev/null 2>&1 || true
          docker run -d --name "$PG_NAME" --network "$RED_DOCKER" \
            -e POSTGRES_USER=ci -e POSTGRES_PASSWORD=ci -e POSTGRES_DB=blog_test \
            postgres:16-alpine
          for i in $(seq 1 30); do
            docker exec "$PG_NAME" pg_isready -h 127.0.0.1 -U ci -d blog_test && break
            sleep 2
          done
          docker exec "$PG_NAME" pg_isready -h 127.0.0.1 -U ci -d blog_test
        '''
        dir('backend') {
          // El globalSetup de Vitest aplica las migraciones sobre TEST_DATABASE_URL
          sh 'TEST_UPLOADS_DIR="$WORKSPACE/.uploads-test" npm run test:coverage -- --reporter=default --reporter=junit --outputFile.junit=reports/junit.xml'
        }
      }
    }

    stage('Pruebas del frontend') {
      steps {
        dir('frontend') {
          sh 'npm run test:coverage -- --reporter=default --reporter=junit --outputFile.junit=reports/junit.xml'
        }
      }
    }

    stage('SonarQube Cloud') {
      // En pull requests no se analiza: el plan gratis de Sonar solo guarda la rama principal
      when { not { changeRequest() } }
      steps {
        sh 'node scripts/preparar-lcov.mjs'
        withCredentials([string(credentialsId: 'sonar-token', variable: 'SONAR_TOKEN')]) {
          // --volumes-from comparte con el scanner el workspace de este Jenkins.
          // Las reglas y el Quality Gate salen de sonar-project.properties.
          sh '''
            docker run --rm -u root -e SONAR_TOKEN \
              --volumes-from blog-jenkins -w "$WORKSPACE" \
              sonarsource/sonar-scanner-cli \
              sonar-scanner -Dsonar.projectBaseDir="$WORKSPACE"
          '''
        }
      }
    }

    // Construye las imágenes con la misma definición que se despliega en staging.
    // Solo la rama qa usa el proyecto blog-staging; el resto usa blog-ci para que
    // dos builds a la vez no se pisen las imágenes que va a desplegar qa.
    stage('Imágenes Docker') {
      steps {
        withCredentials([file(credentialsId: 'env-staging', variable: 'ENV_STAGING')]) {
          sh '''
            PROYECTO=blog-ci
            if [ "$BRANCH_NAME" = "qa" ]; then PROYECTO=blog-staging; fi
            docker compose -p "$PROYECTO" --env-file "$ENV_STAGING" -f docker-compose.yml -f docker-compose.staging.yml build
          '''
        }
      }
    }

    // Solo la rama qa se despliega en staging
    stage('Staging') {
      when { branch 'qa' }
      stages {
        stage('Desplegar') {
          steps {
            withCredentials([file(credentialsId: 'env-staging', variable: 'ENV_STAGING')]) {
              sh '''
                COMPOSE="docker compose --env-file $ENV_STAGING -f docker-compose.yml -f docker-compose.staging.yml"
                $COMPOSE up -d
                for i in $(seq 1 40); do
                  estado=$(docker inspect -f '{{.State.Health.Status}}' blog-frontend-staging 2>/dev/null || echo ninguno)
                  echo "frontend de staging: $estado"
                  [ "$estado" = "healthy" ] && exit 0
                  sleep 5
                done
                $COMPOSE ps -a
                $COMPOSE logs --tail 40
                exit 1
              '''
            }
          }
        }

        stage('Pruebas E2E') {
          steps {
            // Imagen oficial de Playwright con la misma versión que usa el proyecto
            sh '''
              PW=$(node -p "require('./frontend/node_modules/@playwright/test/package.json').version")
              docker run --rm --init --ipc=host -u root \
                --network "$RED_STAGING" \
                --volumes-from blog-jenkins -w "$WORKSPACE/frontend" \
                -e CI=true -e E2E_BASE_URL=http://blog-frontend-staging:3000 \
                "mcr.microsoft.com/playwright:v${PW}-noble" \
                npx playwright test
            '''
          }
          post {
            always {
              archiveArtifacts artifacts: 'frontend/playwright-report/**,frontend/test-results/**', allowEmptyArchive: true
            }
          }
        }

        stage('Prueba de humo (k6)') {
          steps {
            sh '''
              docker run --rm \
                --network "$RED_STAGING" \
                --volumes-from blog-jenkins -w "$WORKSPACE" \
                -e BASE_URL=http://blog-backend-staging:3001 \
                grafana/k6 run k6/smoke.js
            '''
          }
        }
      }
    }
  }

  post {
    always {
      junit allowEmptyResults: true, testResults: 'backend/reports/junit.xml,frontend/reports/junit.xml,frontend/reports/e2e-junit.xml'
      sh 'docker rm -f "$PG_NAME" >/dev/null 2>&1 || true'
      cleanWs()
    }
  }
}