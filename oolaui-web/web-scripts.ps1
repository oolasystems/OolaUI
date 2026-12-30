$fullLog = "test-results-full.txt"
$summaryLog = "test-results.txt"

# Run Vitest and save the complete output
npx vitest run 2>&1 | Tee-Object -FilePath $fullLog

$vitestExitCode = $LASTEXITCODE
$log = Get-Content $fullLog -Raw

# Extract Vitest failures and final test summary
$pattern = '(?ms)^\s*(?:FAIL\s+.*|❯\s+.*|Test Files\s+.*|Tests\s+.*|AssertionError.*|Error:.*|⎯{3,}.*)$'

$results = [regex]::Matches($log, $pattern) |
    ForEach-Object { $_.Value }

if ($results) {
    $results | Set-Content $summaryLog
}
else {
    "No failures detected.`n`n$($log -split "`r?`n" | Where-Object { $_ -match 'Test Files|Tests ' })" |
        Set-Content $summaryLog
}

Write-Host "`nFull results : $fullLog"
Write-Host "Failure summary: $summaryLog"
Write-Host "Vitest exit code: $vitestExitCode"

exit $vitestExitCode