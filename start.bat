@echo off
title AEGIS AI Passport - Launcher
setlocal enabledelayedexpansion

echo.
echo ============================================================
echo            AEGIS AI PASSPORT - Y2K EDITION
echo   The First Digital Identity ^& Trust Infrastructure
echo              for Autonomous AI Agents
echo ============================================================
echo.

cd /d "%~dp0"

set PORT=8000
set URL=http://localhost:%PORT%/

REM --- Try to detect an available runtime ---
set RUNTIME=
set RUNTIME_NAME=

where python >nul 2>nul
if %errorlevel%==0 (
    set RUNTIME=python
    set RUNTIME_NAME=Python
    goto :start_server
)

where py >nul 2>nul
if %errorlevel%==0 (
    set RUNTIME=py
    set RUNTIME_NAME=Python Launcher
    goto :start_server
)

where node >nul 2>nul
if %errorlevel%==0 (
    set RUNTIME=node
    set RUNTIME_NAME=Node.js
    goto :start_server
)

where npx >nul 2>nul
if %errorlevel%==0 (
    set RUNTIME=npx
    set RUNTIME_NAME=npx
    goto :start_server
)

REM --- No runtime found, just open the file ---
echo [!] No HTTP server runtime found (Python or Node.js).
echo [!] Opening index.html directly in your default browser.
echo.
start "" "%CD%\index.html"
timeout /t 3 >nul
echo.
echo AEGIS is running in your browser.
echo Close this window when finished.
pause
exit /b 0

:start_server
echo [+] Using %RUNTIME_NAME% to serve the project.
echo [+] Server starting on %URL%
echo [+] Press Ctrl+C in this window to stop the server.
echo.

REM Start the server in a new window so it stays alive quietly
if "%RUNTIME%"=="python" (
    start "AEGIS Server" /min cmd /c "python -m http.server %PORT%"
)
if "%RUNTIME%"=="py" (
    start "AEGIS Server" /min cmd /c "py -m http.server %PORT%"
)
if "%RUNTIME%"=="node" (
    REM Check for http-server, fall back to a one-liner node static server
    where http-server >nul 2>nul
    if %errorlevel%==0 (
        start "AEGIS Server" /min cmd /c "http-server -p %PORT% -c-1"
    ) else (
        REM Write a tiny one-off static server
        echo // AEGIS static server > "%TEMP%\aegis_server.js"
        echo var http = require('http'), fs = require('fs'), path = require('path'), url = require('url'); >> "%TEMP%\aegis_server.js"
        echo var ROOT = process.cwd(); >> "%TEMP%\aegis_server.js"
        echo var MIME = {'.html':'text/html','.css':'text/css','.js':'application/javascript','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.ico':'image/x-icon'}; >> "%TEMP%\aegis_server.js"
        echo http.createServer(function(req, res) { >> "%TEMP%\aegis_server.js"
        echo   var p = path.join(ROOT, url.parse(req.url).pathname); >> "%TEMP%\aegis_server.js"
        echo   if (fs.existsSync(p) ^&^& fs.statSync(p).isDirectory()) p = path.join(p, 'index.html'); >> "%TEMP%\aegis_server.js"
        echo   fs.readFile(p, function(err, data) { >> "%TEMP%\aegis_server.js"
        echo     if (err) { res.writeHead(404); res.end('Not found'); return; } >> "%TEMP%\aegis_server.js"
        echo     res.writeHead(200, {'Content-Type': MIME[path.extname(p)] || 'application/octet-stream'}); >> "%TEMP%\aegis_server.js"
        echo     res.end(data); >> "%TEMP%\aegis_server.js"
        echo   }); >> "%TEMP%\aegis_server.js"
        echo }).listen(%PORT%, function() { console.log('AEGIS on %URL%'); }); >> "%TEMP%\aegis_server.js"
        start "AEGIS Server" /min cmd /c "node "%TEMP%\aegis_server.js%""
    )
)
if "%RUNTIME%"=="npx" (
    start "AEGIS Server" /min cmd /c "npx --yes http-server -p %PORT% -c-1"
)

REM Give the server a moment to come up
timeout /t 2 >nul

REM Open the browser
echo [+] Opening %URL% in your default browser...
start "" "%URL%"

echo.
echo ============================================================
echo   AEGIS AI Passport is now running.
echo   Server: %URL%
echo   Stop:   close the "AEGIS Server" window, or press Ctrl+C
echo ============================================================
echo.
echo This launcher will stay open. Close it to release the port.
pause
