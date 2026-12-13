@echo off
setlocal
cd /d "%~dp0..\.." || exit /b 1
set "NODE=node.exe"
if exist ".local\node22\node.exe" set "NODE=.local\node22\node.exe"
"%NODE%" --import tsx scripts\presentations\preview.ts
if errorlevel 1 pause
