@echo off
rem Double-click: starts the ndhmd agent and opens the web workbench.
rem To choose a browser, remove "rem " below (chrome or msedge).
rem set NDHMD_BROWSER=chrome
chcp 65001 >nul
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js was not found. Install it from https://nodejs.org and run this again.
  pause
  exit /b 1
)
node start.mjs %*
if errorlevel 1 pause
