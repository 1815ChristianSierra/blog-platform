@echo off
rem Uso: scripts\sonar.cmd
rem Requiere: Postgres encendido (docker compose start) y la variable SONAR_TOKEN.
setlocal

if "%SONAR_TOKEN%"=="" (
  echo Falta la variable SONAR_TOKEN. Ejecuta antes: set SONAR_TOKEN=tu_token
  exit /b 1
)

pushd "%~dp0.."

echo === 1/4 Pruebas y cobertura del backend ===
call npm --prefix backend run test:coverage
if errorlevel 1 goto fallo

echo === 2/4 Pruebas y cobertura del frontend ===
call npm --prefix frontend run test:coverage
if errorlevel 1 goto fallo

echo === 3/4 Preparando los reportes para Sonar ===
node scripts\preparar-lcov.mjs
if errorlevel 1 goto fallo

echo === 4/4 Analizando con SonarQube Cloud ===
docker run --rm -e SONAR_TOKEN -v "%cd%:/usr/src" sonarsource/sonar-scanner-cli
if errorlevel 1 goto fallo

popd
echo Analisis terminado.
exit /b 0

:fallo
echo.
echo El proceso se detuvo por un error.
popd
exit /b 1