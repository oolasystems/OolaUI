php artisan test 2>&1 | Tee-Object -FilePath "test-results-full.txt"

$log = Get-Content "test-results-full.txt" -Raw

$pattern = '(?s)(?:FAILURES!|Tests:).*'

if ($log -match $pattern) {
    $matches[0] | Set-Content "test-results.txt"
}