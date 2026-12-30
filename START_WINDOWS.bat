@echo off
setlocal EnableExtensions DisableDelayedExpansion
chcp 65001 >nul

set "GAME=%~dp0..\browsergame"
if defined VEDRAS_BROWSERGAME_DIR set "GAME=%VEDRAS_BROWSERGAME_DIR%"
for %%I in ("%GAME%") do set "GAME=%%~fI"
set "TARGET=%GAME%\tools\asset-studio\START_STUDIO_WINDOWS.bat"

if exist "%TARGET%" goto startStudio
if exist "%GAME%\" goto missingFile
echo FEHLER: Der Spielordner "%GAME%" wurde nicht gefunden.
echo Pruefe den Ordnernamen und den Speicherort beider Repositories.
echo Bei einem anderen Pfad VEDRAS_BROWSERGAME_DIR auf den Spielordner setzen.
goto failed

:missingFile
echo FEHLER: Der Spielordner existiert, aber der Starter fehlt:
echo "%TARGET%"
echo Pruefe den Branch und die Vollstaendigkeit des browsergame-Checkouts.

:failed
pause
exit /b 2

:startStudio
if not defined VEDRAS_RAW_ASSETS_DIR set "VEDRAS_RAW_ASSETS_DIR=%~dp0assets"
call "%TARGET%" %*
exit /b %ERRORLEVEL%
