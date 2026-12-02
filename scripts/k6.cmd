@echo off
rem Uso: scripts\k6.cmd smoke | load | stress
rem Corre k6 dentro de la red de Docker del proyecto y apunta al backend.
setlocal
set PRUEBA=%1
if "%PRUEBA%"=="" set PRUEBA=smoke

pushd "%~dp0.."
docker run --rm -i --network blog-platform_default -v "%cd%\k6:/scripts" -e BASE_URL=http://backend:3001 grafana/k6 run /scripts/%PRUEBA%.js
set RESULTADO=%ERRORLEVEL%
popd

exit /b %RESULTADO%