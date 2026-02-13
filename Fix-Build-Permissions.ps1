# HeartMatch Build Permissions Fix
# Run this script as Administrator to fix NSIS bundler "Access denied" errors

Write-Host "Adding Windows Defender exclusion for build directory..." -ForegroundColor Yellow

try {
    Add-MpPreference -ExclusionPath "G:\HeartMatch\src-tauri\target" -ErrorAction Stop
    Write-Host "✓ Successfully added exclusion!" -ForegroundColor Green
    Write-Host ""
    Write-Host "You can now run: npm run tauri:build" -ForegroundColor Cyan
} catch {
    Write-Host "✗ Error: $_" -ForegroundColor Red
    Write-Host ""
    Write-Host "Make sure you're running PowerShell as Administrator!" -ForegroundColor Yellow
    Write-Host "Right-click PowerShell → Run as Administrator" -ForegroundColor Yellow
}
