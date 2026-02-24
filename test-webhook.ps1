# PowerShell test script to manually send data to your pipeline monitor
# Usage: .\test-webhook.ps1 -WebhookUrl "https://pipeline.shuakipie.dev/api/webhook"

param(
    [string]$WebhookUrl = "https://pipeline.shuakipie.dev/api/webhook"
)

Write-Host "Testing webhook connection to: $WebhookUrl" -ForegroundColor Cyan
Write-Host ""

# Test payload
$payload = @{
    event = "test"
    workflow = "Manual Test"
    status = "success"
    run_id = 999999
    run_number = 1
    head_branch = "main"
    head_sha = "test123"
    actor = "shuakipie87"
    repository = "shuakipie87/influencer-marketing-dashboard-working"
    html_url = "https://github.com/shuakipie87/influencer-marketing-dashboard-working/actions"
    created_at = (Get-Date).ToUniversalTime().ToString("yyyy-MM-ddTHH:mm:ssZ")
    updated_at = (Get-Date).ToUniversalTime().ToString("yyyy-MM-ddTHH:mm:ssZ")
} | ConvertTo-Json

Write-Host "Sending payload:" -ForegroundColor Yellow
Write-Host $payload
Write-Host ""

try {
    # Send request
    $response = Invoke-WebRequest -Uri $WebhookUrl `
        -Method POST `
        -Body $payload `
        -ContentType "application/json" `
        -UseBasicParsing

    Write-Host "Response:" -ForegroundColor Green
    Write-Host "HTTP Status: $($response.StatusCode)"
    Write-Host "Body: $($response.Content)"
    Write-Host ""
    Write-Host "✅ SUCCESS: Webhook delivered successfully!" -ForegroundColor Green
}
catch {
    Write-Host "Response:" -ForegroundColor Red
    Write-Host "Error: $($_.Exception.Message)"
    
    if ($_.Exception.Response) {
        Write-Host "HTTP Status: $($_.Exception.Response.StatusCode.value__)"
        $reader = New-Object System.IO.StreamReader($_.Exception.Response.GetResponseStream())
        $responseBody = $reader.ReadToEnd()
        Write-Host "Body: $responseBody"
    }
    
    Write-Host ""
    Write-Host "❌ FAILED: Webhook delivery failed" -ForegroundColor Red
}
