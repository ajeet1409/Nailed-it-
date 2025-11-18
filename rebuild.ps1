# PowerShell script to rebuild the frontend
Write-Host "🔨 Rebuilding AiVoiceHragent..." -ForegroundColor Cyan

# Navigate to frontend directory
Set-Location -Path "AiVoiceHragent"

# Run build
Write-Host "📦 Running npm run build..." -ForegroundColor Yellow
npm run build

# Check if build was successful
if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Build completed successfully!" -ForegroundColor Green
    Write-Host ""
    Write-Host "🚀 Next steps:" -ForegroundColor Cyan
    Write-Host "   1. Restart your server (npm start)" -ForegroundColor White
    Write-Host "   2. Refresh your browser" -ForegroundColor White
    Write-Host "   3. Upload CSV and check console for 'ONE-BY-ONE mode' message" -ForegroundColor White
} else {
    Write-Host "❌ Build failed!" -ForegroundColor Red
}

# Go back to root
Set-Location -Path ".."

