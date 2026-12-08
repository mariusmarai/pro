Set-Location "D:\Web presence\marius.marai\GitHub local\pro"
$ErrorActionPreference = "Stop"

function Extract-FullCleanHtmlText([string]$filePath) {
    if (-not (Test-Path $filePath)) { return "" }
    $html = Get-Content $filePath -Raw -Encoding UTF8
    $html = [regex]::Replace($html, '(?is)<script[^>]*>.*?</script>', ' ')
    $html = [regex]::Replace($html, '(?is)<style[^>]*>.*?</style>', ' ')
    $html = [regex]::Replace($html, '(?is)<nav[^>]*>.*?</nav>', ' ')
    $html = [regex]::Replace($html, '(?is)<footer[^>]*>.*?</footer>', ' ')
    $text = [regex]::Replace($html, '<[^>]+>', ' ')
    $text = [System.Net.WebUtility]::HtmlDecode($text)
    $text = [regex]::Replace($text, '\s+', ' ').Trim()
    return $text
}

$sb = [System.Text.StringBuilder]::new()
[void]$sb.AppendLine("# OFFICIAL WEBSITE SOURCE OF TRUTH (mariusmarai.com)")
[void]$sb.AppendLine("- Official Links: Home (https://mariusmarai.com/), CV (https://mariusmarai.com/cv.html), Projects (https://mariusmarai.com/projects.html), Interactive Play (https://mariusmarai.com/interactive-play.html), Contact (https://mariusmarai.com/contact.html), LinkedIn (https://www.linkedin.com/in/mariusmarai/).")
[void]$sb.AppendLine("- AI Automation Architecture Summary (Sanitized): Marius designed and governed 36 AI-driven automation tools across 39+ global customer service sites (41,000-48,000+ employees) and 6,000+ leaders using a hybrid deterministic + AI human-in-the-loop model (separating deterministic rules/spreadsheets/VBA/APIs from AI classification and synthesis), achieving a 483x productivity multiplier and saving 286,000+ hours annually.")

$rootPages = @("index.html", "cv.html", "projects.html", "interactive-play.html", "contact.html", "privacy.html")
foreach ($page in $rootPages) {
    $cleanText = Extract-FullCleanHtmlText ".\$page"
    if ($cleanText) {
        [void]$sb.AppendLine("")
        [void]$sb.AppendLine("# FULL PAGE CONTENT: https://mariusmarai.com/$page")
        [void]$sb.AppendLine($cleanText)
    }
}

$articles = Get-Content .\blog\articles-index.json -Raw -Encoding UTF8 | ConvertFrom-Json
[void]$sb.AppendLine("")
[void]$sb.AppendLine("# PUBLISHED BLOG ARTICLES INDEX (ALL 6 LANGUAGES - $($articles.Count) ENTRIES)")
foreach ($art in $articles) {
    [void]$sb.AppendLine("- [$($art.lang.ToUpper())] [$($art.category)] $($art.title) -> https://mariusmarai.com$($art.url) | Summary: $($art.excerpt)")
}

$escapedKb = $sb.ToString().Replace('\', '\\').Replace('`', '\`').Replace('${', '\${')
$jsOutput = "export const KNOWLEDGE_BASE = ``$escapedKb``;`n"
[System.IO.File]::WriteAllText("$PWD\ai-worker\src\knowledge.js", $jsOutput, [System.Text.UTF8Encoding]::new($false))
Write-Host "OK: knowledge.js generat integral din paginile site-ului + $($articles.Count) articole." -ForegroundColor Green