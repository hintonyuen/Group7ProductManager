@echo off
REM Double-click on Windows. Keep this window open while using the demo.
cd /d "%~dp0"
set PORT=8765
set HUB=http://localhost:%PORT%/group7-team-share.html
set URL=http://localhost:%PORT%/group7-monthly-absence-report-prototype.html
set GUIDED=http://localhost:%PORT%/group7-live-demo-guided.html

echo.
echo Group 7 demo server
echo ===================
echo Team share (all components — recommended):
echo   %HUB%
echo Step-by-step LIVE demo:
echo   %GUIDED%
echo Dashboard only:
echo   %URL%
echo.
echo Press Ctrl+C to stop the server.
echo.

where py >nul 2>nul
if %ERRORLEVEL% EQU 0 (
  py -m http.server %PORT%
  goto :done
)
where python >nul 2>nul
if %ERRORLEVEL% EQU 0 (
  python -m http.server %PORT%
  goto :done
)

echo Python not found. Install from https://www.python.org/downloads/
echo Tick "Add python.exe to PATH" during install.
pause
exit /b 1

:done
pause