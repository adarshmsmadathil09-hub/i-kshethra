@echo off
cd /d "%~dp0.."
powershell -NoProfile -Command "$ErrorActionPreference='Stop'; $d='website-backups'; New-Item -ItemType Directory -Force $d | Out-Null; $f=$d+'\website-'+(Get-Date -Format 'yyyy-MM-dd_HH-mm-ss')+'.zip'; Compress-Archive -Path 'upload' -DestinationPath $f; Get-ChildItem $d -Filter 'website-*.zip' | Sort-Object Name -Descending | Select-Object -Skip 10 | Remove-Item; Write-Host ('Backup saved: '+$f)"
pause
