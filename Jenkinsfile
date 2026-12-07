// Pipeline de integración continua de blog-platform.
// Corre dentro del Jenkins del proyecto (docker-compose.jenkins.yml).
pipeline {
  agent any

  options {
    timestamps()
    disableConcurrentBuilds()
    timeout(time: 30, unit: 'MINUTES')
    buildDiscarder(logRotator(numToKeepStr: '15'))
  }

  environment {
    CI = 'true'
    // Red de Docker donde vive Jenkins; el Postgres de pruebas se une a ella
    RED_DOCKER = 'blog-platform_default'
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
          sh 'npm run test:coverage -- --reporter=default --reporter=junit --outputFile.junit=reports/junit.xml'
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

    stage('Imágenes Docker') {
      steps {
        sh '''
          docker build --target runtime -t blog-platform/backend:ci ./backend
          docker build --build-arg NEXT_PUBLIC_API_URL=http://localhost:3001 -t blog-platform/frontend:ci ./frontend
        '''
      }
    }
  }

  post {
    always {
      junit allowEmptyResults: true, testResults: 'backend/reports/junit.xml,frontend/reports/junit.xml'
      sh 'docker rm -f "$PG_NAME" >/dev/null 2>&1 || true'
      cleanWs()
    }
  }
}