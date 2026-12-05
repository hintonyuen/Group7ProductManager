@echo off
cd /d "%~dp0"
set PORT=8765
set GUIDED=http://localhost:%PORT%/group7-live-demo-guided.html
echo.
echo Opening LIVE demo guide in your browser...
echo   %GUIDED%
echo.
echo Keep this window open. Press Ctrl+C to stop.
echo.
start "" "%GUIDED%"
where py >nul 2>nul
if %ERRORLEVEL% EQU 0 ( py -m http.server %PORT% & goto :done )
where python >nul 2>nul
if %ERRORLEVEL% EQU 0 ( python -m http.server %PORT% & goto :done )
echo Python not found. Install from https://www.python.org/downloads/
pause
exit /b 1
:done
pause