@echo off
chcp 65001 >nul
title nonxo editor
cd /d "%~dp0"
set "S=_editor\server.py"
py -3 -c "import sys;sys.exit(sys.version_info<(3,8))" >nul 2>nul && (py -3 "%S%" & goto end)
python -c "import sys;sys.exit(sys.version_info<(3,8))" >nul 2>nul && (python "%S%" & goto end)
if exist "%USERPROFILE%\anaconda3\python.exe" ("%USERPROFILE%\anaconda3\python.exe" "%S%" & goto end)
for /d %%D in ("%LOCALAPPDATA%\Programs\Python\Python3*") do if exist "%%D\python.exe" ("%%D\python.exe" "%S%" & goto end)
echo Python 3 not found. Install it from python.org, then open this file again.
:end
if errorlevel 1 pause
