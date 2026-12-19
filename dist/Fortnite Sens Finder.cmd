@echo off
set "edge=%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe"
if not exist "%edge%" set "edge=%ProgramFiles%\Microsoft\Edge\Application\msedge.exe"
if exist "%edge%" (
 start "" "%edge%" "--app=file:///%~dp0Finder.html"
) else (
 start "" "%~dp0Finder.html"
)
