@echo off
setlocal enableextensions
chcp 65001 >nul

set "TARGET=%~dp0..\browsergame\tools\asset-studio\EXPORT_MUSIC_WINDOWS.bat"
if not exist "%TARGET%" (
  echo =============================================================
  echo  VEDRAS REICHE - MUSIK-EXPORTER (OPTION A)
  echo =============================================================
  echo  FEHLER: "%TARGET%" wurde nicht gefunden.
  echo  Bitte browsergame und asset_labor nebeneinander im selben
  echo  Oberordner klonen und danach erneut starten.
  pause
  exit /b 2
)

call "%TARGET%" %*
exit /b %ERRORLEVEL%
