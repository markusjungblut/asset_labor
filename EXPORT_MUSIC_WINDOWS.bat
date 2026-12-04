@echo off
setlocal enableextensions
chcp 65001 >nul

set "BG_DIR="
for %%D in (
  "%VEDRAS_BROWSERGAME_DIR%"
  "%~dp0..\browsergame"
  "%USERPROFILE%\Desktop\browsergame"
  "%USERPROFILE%\OneDrive\Desktop\browsergame"
  "%USERPROFILE%\Documents\GitHub\browsergame"
  "%USERPROFILE%\Documents\browsergame"
  "%USERPROFILE%\source\repos\browsergame"
  "%USERPROFILE%\browsergame"
) do (
  if not defined BG_DIR (
    if not "%%~D"=="" (
      if exist "%%~D\tools\asset-studio\EXPORT_MUSIC_WINDOWS.bat" (
        set "BG_DIR=%%~fD"
      )
    )
  )
)

if not defined BG_DIR (
  echo =============================================================
  echo  VEDRAS REICHE - MUSIK-EXPORTER - OPTION A
  echo =============================================================
  if exist "%~dp0..\browsergame" (
    echo  Der Ordner "%~dp0..\browsergame" wurde gefunden, aber
    echo  "tools\asset-studio\EXPORT_MUSIC_WINDOWS.bat" fehlt dort noch.
    echo.
    echo  Wahrscheinliche Ursache:
    echo   browsergame ist noch nicht auf dem aktuellen main-Stand.
    echo   Bitte im browsergame-Ordner einmal ausfuehren:
    echo     git checkout main
    echo     git pull
    echo.
  ) else (
    echo  FEHLER: Der browsergame-Ordner wurde nicht automatisch gefunden.
    echo  Bitte Pfad zum browsergame-Ordner eingeben oder Ordner hier reinziehen:
    set /p "BG_DIR=Pfad: "
    if defined BG_DIR set "BG_DIR=%BG_DIR:"=%"
  )
)

if not defined BG_DIR (
  pause
  exit /b 2
)

set "TARGET=%BG_DIR%\tools\asset-studio\EXPORT_MUSIC_WINDOWS.bat"
if not exist "%TARGET%" (
  echo  FEHLER: "%TARGET%" wurde nicht gefunden.
  echo  Bitte in "%BG_DIR%" einmal "git checkout main" und "git pull" ausfuehren.
  pause
  exit /b 2
)

set "MUSIC_SRC=%~dp0assets\music"
call "%TARGET%" --source "%MUSIC_SRC%" %*
exit /b %ERRORLEVEL%
