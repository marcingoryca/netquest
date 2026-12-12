@echo off
setlocal
cd /d "%~dp0"

set "PORT=%~1"
if "%PORT%"=="" set "PORT=8130"
set "HOST=127.0.0.1"
set "PY="

where py >nul 2>nul
if not errorlevel 1 set "PY=py -3"

if not defined PY (
    where python >nul 2>nul
    if not errorlevel 1 set "PY=python"
)

if not defined PY (
    echo.
    echo   Nie znaleziono Pythona w PATH.
    echo   NetQuest dziala tez bez serwera - otwieram index.html bezposrednio.
    echo.
    start "" "index.html"
    exit /b 0
)

echo.
echo   NetQuest - akademia sieci
echo   http://%HOST%:%PORT%/
echo   Zatrzymanie serwera: Ctrl+C
echo.

start "" "http://%HOST%:%PORT%/"
%PY% -m http.server %PORT% --bind %HOST%
