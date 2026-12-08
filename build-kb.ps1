Set-Location "D:\Web presence\marius.marai\GitHub local\pro"
$ErrorActionPreference = "Stop"

function Extract-CleanHtmlText([string]$filePath) {
    if (-not (Test-Path $filePath)) { return "" }
    $html = Get-Content $filePath -Raw -Encoding UTF8
    $html = [regex]::Replace($html, '(?is)<script[^>]*>.*?</script>', ' ')
    $html = [regex]::Replace($html, '(?is)<style[^>]*>.*?</style>', ' ')
    $html = [regex]::Replace($html, '(?is)<nav[^>]*>.*?</nav>', ' ')
    $html = [regex]::Replace($html, '(?is)<footer[^>]*>.*?</footer>', ' ')
    $text = [regex]::Replace($html, '<[^>]+>', ' ')
    $text = [System.Net.WebUtility]::HtmlDecode($text)
    $text = [regex]::Replace($text, '\s+', ' ').Trim()
    if ($text.Length -gt 6500) { $text = $text.Substring(0, 6500) + "..." }
    return $text
}

$coreProfile = @"
# EXECUTIVE PROFILE & AI ARCHITECTURE: MARIUS MARAI
- Location: Bucharest, Romania (Global / Remote Executive Leadership across EMEA, US, and APAC).
- Languages: Fluent in English, Romanian, French, Italian, and Portuguese; working knowledge of Spanish.
- Experience: 20+ years in commercial strategy, enterprise sales, and IT/Industry 4.0; nearly 15 years in senior operational and sales leadership.
- Core Domains: Chief Operating Officer (COO), VP of Sales, Sales Director, Country Manager, Business Operations Director, AI & Automation Transformation.

# HOW MARIUS AUTOMATED THE 36 AI AGENTS & GOVERNANCE ARCHITECTURE
- Hybrid Deterministic + AI Architecture ("Human-in-the-Loop"): Marius separates deterministic business rules (handled via structured spreadsheets, VBA macros, APIs, and strict validation gates) from unstructured synthesis, triage, and classification (handled by AI agents).
- Governance at Scale: Orchestrated 36 AI-driven automation tools across 39+ global customer service sites (41,000 to 48,000+ employees) and 6,000+ leaders, achieving a 483x productivity multiplier and saving 286,000+ hours annually without sacrificing auditability or human accountability.
- Commercial & Regional Turnarounds: Cut regional operational response times by 75% and achieved 60% YoY cost savings (600+ FTEs); scaled sales organizations from 10 to 40+ FTEs and annual quotas from $10M to $60M+ (and up to $720M+ operational oversight) while reducing operating costs by 40%.
- Credentials: Bachelor's Degree, Lean Six Sigma Black Belt, Asana Admin Certification, Salesforce Operational Certification, Agile & Scrum practitioner.
- Contact & Links: LinkedIn (https://www.linkedin.com/in/mariusmarai/), Contact Page (https://mariusmarai.com/contact.html), Scheduling (https://connect.mariusmarai.com).
"@

$sb = [System.Text.StringBuilder]::new()
[void]$sb.AppendLine($coreProfile)

$rootPages = @("index.html", "cv.html", "projects.html", "interactive-play.html")
foreach ($page in $rootPages) {
    $cleanText = Extract-CleanHtmlText ".\$page"
    if ($cleanText) {
        [void]$sb.AppendLine("")
        [void]$sb.AppendLine("# PAGE CONTENT: https://mariusmarai.com/$page")
        [void]$sb.AppendLine($cleanText)
    }
}

$articles = Get-Content .\blog\articles-index.json -Raw -Encoding UTF8 | ConvertFrom-Json
[void]$sb.AppendLine("")
[void]$sb.AppendLine("# PUBLISHED BLOG ARTICLES INDEX (ALL 6 LANGUAGES - 96 ENTRIES)")
foreach ($art in $articles) {
    [void]$sb.AppendLine("- [$($art.lang.ToUpper())] [$($art.category)] $($art.title) -> https://mariusmarai.com$($art.url) | Summary: $($art.excerpt)")
}

$escapedKb = $sb.ToString().Replace('\', '\\').Replace('`', '\`').Replace('${', '\${')
$jsOutput = "export const KNOWLEDGE_BASE = ``$escapedKb``;`n"
[System.IO.File]::WriteAllText("$PWD\ai-worker\src\knowledge.js", $jsOutput, [System.Text.UTF8Encoding]::new($false))
Write-Host "OK: knowledge.js actualizat cu 4 pagini din radacina + $($articles.Count) articole." -ForegroundColor Green