Set-Location "D:\Web presence\marius.marai\GitHub local\pro"
$ErrorActionPreference = "Stop"

$coreProfile = @"
# EXECUTIVE PROFILE: MARIUS MARAI
- Location: Bucharest, Romania (Global / Remote Executive Leadership across EMEA, US, and APAC).
- Languages: Fluent in English, Romanian, French, Italian, and Portuguese; working knowledge of Spanish.
- Experience: 20+ years in commercial strategy, enterprise sales, and IT/Industry 4.0; nearly 15 years in senior operational and sales leadership.
- Core Domains: Chief Operating Officer (COO), VP of Sales, Sales Director, Country Manager, Business Operations Director, AI & Automation Transformation.

# KEY QUANTIFIED IMPACT & CASE STUDIES (SANITIZED EXECUTIVE SUMMARY)
1. Global AI & Automation Governance at Enterprise Scale:
   - Orchestrated operational efficiency and 36 AI-driven automation tools across 39+ global customer service sites supporting 41,000 to 48,000+ employees.
   - Deployed human-in-the-loop governance frameworks across 6,000+ leaders, delivering a 483x productivity multiplier and saving 286,000+ hours annually.
2. Regional Business Operations Turnaround (600+ FTEs):
   - Cut operational response times by 75% and achieved 60% year-over-year cost savings through deterministic process redesign and automation.
3. Commercial & Sales Organization Scaling ($10M to $60M+ & $720M+ Quota Oversight):
   - Transformed an inherited 10-person support unit into a 40+ FTE multi-department sales organization spanning Romania, the Philippines, and the United States.
   - Scaled annual quotas from $10M to over $60M (and managed broader operational quotas up to $720M+), while cutting operating costs by 40% via vendor renegotiation.
   - At Veeam, accelerated monthly inside sales quota attainment from 75% to 90%+ within 60 days and sustained 100%+ execution.
   - At Oracle, closed enterprise software/infrastructure deals up to $1.7M USD.

# CREDENTIALS & CERTIFICATIONS
- Education: Bachelor's Degree.
- Certifications: Lean Six Sigma Black Belt, Asana Admin Certification, Salesforce Operational Certification, Agile & Scrum practitioner.

# WEBSITE STRUCTURE & ECOSYSTEM (mariusmarai.com)
- Home (https://mariusmarai.com/): Executive overview and the 3 core pillars (Strategy Translated Into Execution, Automation as a Force Multiplier, Global Human-Centered Leadership).
- CV / Executive Profile (https://mariusmarai.com/cv.html): Full career timeline, governance metrics, and leadership track record.
- Projects & Ecosystem (https://mariusmarai.com/projects.html): Humans of Linked In (HoLI) community, The Versus (VS.) Series newsletter, HoLI Networking & Jobs, and @mariusmarAI case studies.
- Interactive Play (https://mariusmarai.com/interactive-play.html): Operational diagnostic playbooks, P&L and AI readiness checklists.
- Multilingual Blog (https://mariusmarai.com/blog/en/): 16 deep-dive articles published across 6 languages (EN, ES, FR, IT, PT, RO) covering 4 pillars: Market Trends & Pulse, AI/Automation & Ops, Business/Geo/FinTech, and Career/Remote/Hybrid Skills.
- Contact & Scheduling (https://mariusmarai.com/contact.html and https://connect.mariusmarai.com): Direct contact form and executive networking call booking.
- LinkedIn: https://www.linkedin.com/in/mariusmarai/
"@

# Extrage dinamic toate cele 96 de articole din blog/articles-index.json
$articles = Get-Content .\blog\articles-index.json -Raw -Encoding UTF8 | ConvertFrom-Json
$sb = [System.Text.StringBuilder]::new()
[void]$sb.AppendLine($coreProfile)
[void]$sb.AppendLine("")
[void]$sb.AppendLine("# PUBLISHED BLOG ARTICLES INDEX (ALL 6 LANGUAGES - 96 ENTRIES)")

foreach ($art in $articles) {
    [void]$sb.AppendLine("- [$($art.lang.ToUpper())] [$($art.category)] $($art.title) -> https://mariusmarai.com$($art.url) | Summary: $($art.excerpt)")
}

$escapedKb = $sb.ToString().Replace('\', '\\').Replace('`', '\`').Replace('${', '\${')
$jsOutput = "export const KNOWLEDGE_BASE = ``$escapedKb``;`n"
[System.IO.File]::WriteAllText("$PWD\ai-worker\src\knowledge.js", $jsOutput, [System.Text.UTF8Encoding]::new($false))

Write-Host "OK: knowledge.js generat cu succes ($($articles.Count) articole indexate)." -ForegroundColor Green