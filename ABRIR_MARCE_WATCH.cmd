@echo off
cd /d "%~dp0"
node scripts\review-server.mjs
if errorlevel 1 pause
