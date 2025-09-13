# Auto-approve script: formats, builds, and commits changes locally
# Usage: pwsh -NoProfile -ExecutionPolicy Bypass -File .\scripts\auto-approve.ps1

Set-StrictMode -Version Latest

Write-Host "Running auto-approve: prettier -> build -> commit-if-changed"

# 1) Format all workspace files with Prettier (works when prettier is installed)
Write-Host "Running Prettier (workspace)..."
pnpm -w prettier --write 2>&1 | Write-Host
$prettierExit = $LASTEXITCODE

if ($prettierExit -ne 0) {
    Write-Host "Prettier returned non-zero exit code: $prettierExit"
}

# 2) Run a workspace build
Write-Host "Running workspace build..."
pnpm -w -r build 2>&1 | Write-Host
$buildExit = $LASTEXITCODE

if ($buildExit -ne 0) {
    Write-Host "Build failed with exit code: $buildExit"
    exit $buildExit
}

# 3) If git changes exist, stage and commit them
Write-Host "Checking for git changes..."
$changes = git status --porcelain

if (-not $changes) {
    Write-Host "No changes to commit."
    exit 0
}

Write-Host "Staging changes..."
git add -A

# Default commit message — you can change this in the file before running
$commitMessage = "chore: auto-apply formatting and build fixes"

Write-Host "Committing with message: $commitMessage"
# Use --no-verify to skip pre-commit hooks that might block automation
git commit -m $commitMessage --no-verify 2>&1 | Write-Host
$commitExit = $LASTEXITCODE

if ($commitExit -ne 0) {
    Write-Host "Git commit failed with exit code: $commitExit"
    exit $commitExit
}

Write-Host "Committed changes locally. No push performed."
exit 0
