window.MM_PLAY_DATA = {
  en: {
    ui: {
      quiz_progress: "Diagnostic Progress",
      quiz_answered: "answered",
      quiz_prompt_incomplete: "Select one option for each question below to unlock your tailored verdict.",
      quiz_verdict_badge: "Diagnostic Verdict",
      btn_reset_quiz: "Reset Diagnostic",
      btn_reset_check: "Reset Checklist",
      prog_label: "Readiness Progress",
      steps_heading: "Step-by-Step Execution Path",
      safety_heading: "Safety Net — Guardrails & Traps to Avoid",
      st_low: "Early diagnosis — check off completed steps to map your readiness.",
      st_mid: "Solid momentum — review the Safety Net guardrails before scaling.",
      st_high: "High readiness — your architecture and guardrails are aligned for execution."
    },
    pillars: {
      auto: [
        {
          id: "hybrid",
          type: "checklist",
          tab: "AI vs. Excel/VBA Hybrid",
          kicker: "01.1 / AUTOMATION & HYBRID WORKFLOWS",
          heading: "AI vs. Excel/VBA Hybrid Readiness Checklist",
          intro: "Before investing in AI licenses, GPU infrastructure, or custom macros, validate where deterministic logic ends and generative synthesis begins.",
          checks: [
            "Quantified weekly manual hours spent on recurring reporting, formatting, or data cleanup.",
            "Separated deterministic tasks (50,000+ rows, strict financial math, exact PPT/Word layouts) from cognitive synthesis.",
            "Calculated true TCO: external API/seat credits or internal hardware/cooling/energy vs. verified hours saved.",
            "Standardized input data schemas so Excel/Power Query/VBA can process records with zero manual fixes.",
            "Defined explicit human-in-the-loop review checkpoints before any executive report is distributed.",
            "Verified data privacy and compliance boundaries for confidential operational or financial records."
          ],
          steps: [
            "Step 1 — Process First: Eliminate redundant columns, approvals, and dead metrics before automating.",
            "Step 2 — Deterministic Core: Build Excel/Power Query/VBA pipelines for heavy tabular calculations and exact layouts.",
            "Step 3 — AI Layer: Connect AI agents to summarize variances, draft commentary, and flag operational anomalies.",
            "Step 4 — Audit & Scale: Measure time saved (e.g., hours to minutes) and lock version control."
          ],
          safety: [
            "Never automate a broken process—you will only generate errors at higher speed.",
            "Never rely on probabilistic AI alone for 50,000+ row financial reconciliations or pixel-strict corporate templates.",
            "Never upload proprietary, client, or PII datasets into unapproved public AI endpoints."
          ]
        },
        {
          id: "agentic",
          type: "quiz",
          tab: "Gen AI vs. Agentic AI",
          kicker: "01.2 / ARCHITECTURE DIAGNOSTIC",
          heading: "Generative AI vs. Agentic AI — What Do You Actually Need?",
          intro: "Answer 5 operational questions to determine whether your workflow needs deterministic rules, a Generative AI copilot, or a multi-step Agentic AI system.",
          questions: [
            {
              q: "1. How predictable are the rules and steps of this workflow?",
              options: [
                { label: "100% fixed formulas, tables, or strict formatting rules", score: 0 },
                { label: "Structured inputs, but output requires drafting, summarizing, or synthesis", score: 1 },
                { label: "Dynamic multi-step routing depending on changing context and exceptions", score: 2 }
              ]
            },
            {
              q: "2. Does the system need to trigger actions across external tools (ERP, CRM, Email, APIs)?",
              options: [
                { label: "No — everything stays inside local spreadsheets or documents", score: 0 },
                { label: "No — a human copies or reviews the generated text/analysis", score: 1 },
                { label: "Yes — it must query tools, update records, and chain actions automatically", score: 2 }
              ]
            },
            {
              q: "3. What is your tolerance for probabilistic variation in the final output?",
              options: [
                { label: "Zero — financial/regulatory numbers must be 100% deterministic", score: 0 },
                { label: "Moderate — human review catches nuance before publishing", score: 1 },
                { label: "Managed via guardrails — bounded autonomy with automated verification", score: 2 }
              ]
            },
            {
              q: "4. How many systems or data sources must be reconciled per task?",
              options: [
                { label: "1–2 standardized CSV/Excel exports", score: 0 },
                { label: "2–3 documents, emails, or knowledge-base sources", score: 1 },
                { label: "4+ live systems requiring iterative lookup and decision branching", score: 2 }
              ]
            },
            {
              q: "5. What governance capacity does your team have right now?",
              options: [
                { label: "Basic spreadsheet ownership, no API monitoring", score: 0 },
                { label: "Prompt standards and human review before external use", score: 1 },
                { label: "Audit logs, fallback rules, rate limits, and sandbox testing", score: 2 }
              ]
            }
          ],
          verdicts: [
            {
              maxScore: 3,
              title: "Verdict: Deterministic Automation First (Excel / Power Query / VBA / Python)",
              summary: "You do NOT need Agentic AI. Your bottleneck is structured data processing and repeatability—deterministic scripts will deliver 100% accuracy at near-zero marginal cost.",
              steps: [
                "Step 1: Standardize input columns and eliminate manual copy-paste steps.",
                "Step 2: Automate calculations and formatting via Power Query, VBA, or deterministic scripts.",
                "Step 3: Add a lightweight Generative AI summary prompt only on top of verified output numbers."
              ],
              safety: [
                "Avoid paying for autonomous AI agents to do math that Excel or SQL solves deterministically in 2 seconds.",
                "Lock template schemas so upstream column changes cannot silently break macros."
              ]
            },
            {
              maxScore: 7,
              title: "Verdict: Hybrid Core + Generative AI Copilot (Human-in-the-Loop)",
              summary: "You need Generative AI paired with structured data—NOT full autonomous agents. Use deterministic tools for numbers and Gen AI for synthesis, drafting, and anomaly explanation.",
              steps: [
                "Step 1: Keep all KPI calculations in deterministic tables or BI views.",
                "Step 2: Feed clean summary metrics into structured Gen AI prompts for executive commentary.",
                "Step 3: Keep a mandatory human sign-off step before distributing insights externally."
              ],
              safety: [
                "Never let Gen AI invent or recalculate raw financial totals.",
                "Strip PII and confidential client identifiers before sending prompts to external models."
              ]
            },
            {
              maxScore: 10,
              title: "Verdict: Bounded Agentic AI (Multi-Step Orchestration + Guardrails)",
              summary: "Your workflow justifies Agentic AI: it spans multiple tools, dynamic branching, and iterative lookups—provided you enforce strict approval gates and audit logging.",
              steps: [
                "Step 1: Define explicit tool permissions (read-only first, write-access only with approval gates).",
                "Step 2: Build deterministic validation checks between agent steps to prevent cascading hallucinations.",
                "Step 3: Deploy on one bounded workflow for 30 days and measure exception rates and token/API TCO."
              ],
              safety: [
                "Never grant unconstrained write/delete/send permissions without human approval thresholds.",
                "Set hard token/API budgets and loop limits so an agent cannot stall or overspend."
              ]
            }
          ]
        },
        {
          id: "tco",
          type: "quiz",
          tab: "TCO & ROI Reality Check",
          kicker: "01.3 / FINANCIAL & INFRASTRUCTURE AUDIT",
          heading: "AI TCO & ROI Reality Check — Go, Pilot, or Stop?",
          intro: "Evaluate whether a proposed AI initiative creates real net operational value once licenses, maintenance, and risk are factored in.",
          questions: [
            {
              q: "1. How many verified hours per week will this automation save across the team?",
              options: [
                { label: "Under 3 hours/week (occasional convenience)", score: 0 },
                { label: "3 to 12 hours/week of recurring operational work", score: 1 },
                { label: "15+ hours/week or removes a critical revenue/SLA bottleneck", score: 2 }
              ]
            },
            {
              q: "2. What is the full infrastructure and licensing footprint?",
              options: [
                { label: "Expensive per-seat enterprise licenses or dedicated local GPU hardware/cooling", score: 0 },
                { label: "Pay-as-you-go API or existing workspace licenses with low overhead", score: 1 },
                { label: "Near-zero marginal cost using serverless/edge workers or existing stack", score: 2 }
              ]
            },
            {
              q: "3. How clean and accessible is the underlying data today?",
              options: [
                { label: "Scattered across PDFs, unindexed scans, and conflicting spreadsheets", score: 0 },
                { label: "Mostly structured, needs moderate cleanup before integration", score: 1 },
                { label: "Clean, structured, and accessible via standard exports or APIs", score: 2 }
              ]
            },
            {
              q: "4. Who owns maintenance when prompts, schemas, or business rules change?",
              options: [
                { label: "No dedicated owner — relies on one enthusiast's side time", score: 0 },
                { label: "Shared team ownership with documented SOPs", score: 1 },
                { label: "Clear operational owner + version control + fallback procedure", score: 2 }
              ]
            }
          ],
          verdicts: [
            {
              maxScore: 3,
              title: "Verdict: STOP & SIMPLIFY — Fix Process & Data Hygiene First",
              summary: "Right now, TCO and maintenance friction outweigh expected gains. Clean the data schema and eliminate redundant steps before buying AI tools.",
              steps: [
                "Step 1: Map the current workflow and cut 30% of non-value-add reporting steps.",
                "Step 2: Consolidate data inputs into a single clean source of truth.",
                "Step 3: Re-evaluate ROI in 60 days once baseline hours and data quality are verified."
              ],
              safety: [
                "Do not buy annual per-seat AI licenses before proving adoption on a free or pay-as-you-go tier.",
                "Beware of hidden hardware, cooling, and engineering maintenance costs on local deployments."
              ]
            },
            {
              maxScore: 5,
              title: "Verdict: CONTROLLED 30-DAY PILOT — Prove Net Hours Saved",
              summary: "Promising use case with moderate friction. Run a time-boxed 30-day pilot with clear baseline KPIs before committing to full rollout.",
              steps: [
                "Step 1: Benchmark exact baseline time and error rate during Week 1.",
                "Step 2: Run the AI-assisted workflow with 2–3 power users in Weeks 2–3.",
                "Step 3: Scale only if net time saved exceeds setup + review overhead by at least 3x."
              ],
              safety: [
                "Track review/correction time honestly—if fixing AI output takes as long as manual work, pivot.",
                "Document SOPs during the pilot so the workflow survives team transitions."
              ]
            },
            {
              maxScore: 8,
              title: "Verdict: GREENLIGHT FOR EXECUTION — High-ROI Architecture",
              summary: "Strong economics, clean data, and clear ownership. Execute immediately and lock governance metrics to sustain ROI.",
              steps: [
                "Step 1: Deploy into production with clear input validation and error alerts.",
                "Step 2: Train the broader team using a 1-page playbook and standardized prompts.",
                "Step 3: Review quarterly TCO and reallocate saved hours to higher-margin commercial work."
              ],
              safety: [
                "Keep a manual fallback SOP documented in case an external API experiences downtime.",
                "Audit output accuracy monthly to prevent silent drift."
              ]
            }
          ]
        }
      ],
      holi: [
        {
          id: "sprint",
          type: "checklist",
          tab: "Visibility & Opportunity Sprint",
          kicker: "02.1 / HUMANS OF LINKED IN (HoLI) ECOSYSTEM",
          heading: "Visibility, Networking & Opportunity Sprint",
          intro: "Build high-trust peer visibility across the Humans of Linked In ecosystem so opportunities find you before they hit crowded job portals.",
          checks: [
            "Reframed headline and summary around measurable business outcomes rather than internal job titles.",
            "Subscribed to the Humans of Linked In (HoLI) newsletter to stay sharp on transition frameworks.",
            "Joined HoLI Networking and introduced your domain focus and value proposition.",
            "Activated alerts in HoLI Jobs and shared your target scope in HoLI Candidates (if in transition).",
            "Sent 3 personalized, zero-pitch connection notes to peers or hiring leaders this week.",
            "Contributed one thoughtful comment or insight to a peer's post instead of passive scrolling."
          ],
          steps: [
            "Step 1 — Clarify Signal: State clearly what problems you solve and in which markets or functions.",
            "Step 2 — Enter the Rooms: Join HoLI Networking, HoLI Jobs, and HoLI Candidates to connect with active peers.",
            "Step 3 — Give Before Asking: Share market signals, introductions, or constructive feedback first.",
            "Step 4 — Convert to Dialogue: Move promising comment threads into short 15-minute peer conversations."
          ],
          safety: [
            "Do not wait until an urgent career disruption to build peer relationships.",
            "Avoid generic copy-paste outreach or attaching a CV in the very first message.",
            "Protect your credibility—only recommend or refer professionals whose work you genuinely trust."
          ]
        },
        {
          id: "signal",
          type: "checklist",
          tab: "Profile Signal vs. Noise Audit",
          kicker: "02.2 / EXECUTIVE POSITIONING",
          heading: "LinkedIn Profile Signal vs. Noise Audit",
          intro: "Decision-makers scan a profile in under 10 seconds. Audit whether your profile projects clear commercial/operational impact or internal corporate noise.",
          checks: [
            "Headline states domain expertise, scale, and business value—not buzzwords like 'passionate' or 'visionary'.",
            "About section opens with a 3-line executive thesis backed by 3–4 quantified achievements.",
            "Experience bullets lead with outcomes (revenue, cost, speed, scale) rather than job description duties.",
            "Featured section showcases concrete proof: articles, frameworks, talks, or case studies.",
            "Skills and endorsements align with your target next role rather than legacy tasks from 10 years ago."
          ],
          steps: [
            "Step 1: Strip internal company acronyms that mean nothing to external hiring leaders.",
            "Step 2: Quantify scope (budget, headcount, countries, revenue, SLA improvements) in every senior role.",
            "Step 3: Ask 2 trusted peers to read your headline and summarize what you do in one sentence."
          ],
          safety: [
            "Never disclose confidential employer financials, client names, or proprietary KPIs.",
            "Avoid 'Open to Work' desperation framing—anchor your narrative in capability and readiness."
          ]
        },
        {
          id: "outreach",
          type: "quiz",
          tab: "HoLI Channel & Outreach Selector",
          kicker: "02.3 / NETWORKING STRATEGY",
          heading: "Which HoLI Channel & Outreach Cadence Fits Your Goal?",
          intro: "Identify the highest-leverage combination of Humans of Linked In rooms and weekly actions based on your current career objective.",
          questions: [
            {
              q: "1. What is your primary objective over the next 60 days?",
              options: [
                { label: "Expand peer network and market intelligence while stable in current role", score: 0 },
                { label: "Explore strategic advisory, B2B partnerships, or selective executive moves", score: 1 },
                { label: "Active career transition — landing the right role quickly", score: 2 }
              ]
            },
            {
              q: "2. How much weekly bandwidth can you commit to high-trust networking?",
              options: [
                { label: "30–45 minutes/week (focused weekly touchpoints)", score: 0 },
                { label: "1.5–2 hours/week (targeted outreach + thoughtful engagement)", score: 1 },
                { label: "4+ hours/week (structured daily sprint across peer channels)", score: 2 }
              ]
            },
            {
              q: "3. What is your strongest asset when starting a peer conversation?",
              options: [
                { label: "Sharing practical field observations and market trends", score: 0 },
                { label: "Connecting people and offering candid operational/commercial feedback", score: 1 },
                { label: "Clear, quantified track record ready for immediate leadership scope", score: 2 }
              ]
            }
          ],
          verdicts: [
            {
              maxScore: 2,
              title: "Strategy: Compounding Peer Visibility (HoLI Newsletter + HoLI Networking)",
              summary: "Stay visible without burnout: focus on weekly signal sharing and warm peer conversations before you ever need a favor.",
              steps: [
                "Step 1: Subscribe to HoLI Newsletter and leave 2 substantive comments per week on peer posts.",
                "Step 2: Post one concise operational insight every 2 weeks in HoLI Networking.",
                "Step 3: Hold 2 informal 15-minute peer catch-ups per month."
              ],
              safety: [
                "Consistency beats intensity—do not disappear for 6 months and reappear only when job hunting.",
                "Keep notes on peer conversations so follow-ups feel genuinely personal."
              ]
            },
            {
              maxScore: 4,
              title: "Strategy: Targeted Decision-Maker Dialogue (HoLI Networking + Selective Warm Intros)",
              summary: "Focus on high-signal peer sparring with leaders solving problems you have already mastered.",
              steps: [
                "Step 1: Map 15 target organizations or leaders facing scaling/transformation challenges.",
                "Step 2: Engage with their ideas first, then send a concise 3-sentence context note.",
                "Step 3: Use HoLI Networking to request warm introductions rather than cold applications."
              ],
              safety: [
                "Never pitch services or attach a resume in your connection request.",
                "Lead with a specific observation about their market or operational challenge."
              ]
            },
            {
              maxScore: 6,
              title: "Strategy: Full-Ecosystem Transition Sprint (HoLI Candidates + HoLI Jobs + Networking)",
              summary: "Activate all three HoLI rooms simultaneously so recruiters, hiring managers, and peers can match your profile fast.",
              steps: [
                "Step 1: Publish a crisp, outcome-led introduction inside HoLI Candidates.",
                "Step 2: Monitor HoLI Jobs daily and message the poster directly with 3 relevant proof points.",
                "Step 3: Run 5 warm peer dialogues per week via HoLI Networking to surface unadvertised roles."
              ],
              safety: [
                "Avoid spray-and-pray portal applications—80% of energy should go to direct human channels.",
                "Tailor your 3 proof points to each leader's specific P&L or operational pain."
              ]
            }
          ]
        }
      ],
      ment: [
        {
          id: "scope",
          type: "checklist",
          tab: "Leadership Scope & Execution",
          kicker: "03.1 / STRATEGIC & OPERATIONAL MENTORING",
          heading: "Leadership Scope & Execution Acceleration Playbook",
          intro: "Prepare for high-impact mentoring sessions focused on scaling teams, mastering P&L mechanics, and navigating multi-country complexity.",
          checks: [
            "Defined one concrete 90-day leadership or operational outcome you want to achieve.",
            "Mapped key cross-functional stakeholders (Finance, Sales, Ops, HR) and their core incentives.",
            "Identified the single biggest bottleneck slowing team execution or quota attainment.",
            "Gathered baseline KPIs (conversion, latency, cost per unit, attrition) before seeking advice.",
            "Scheduled a recurring review cadence to test recommendations and measure real impact."
          ],
          steps: [
            "Step 1 — Diagnose with Data: Bring facts and baseline metrics, not just symptoms, to your mentoring session.",
            "Step 2 — Pattern Match: Adapt proven operating rhythms and governance models to your team's maturity.",
            "Step 3 — Execute Fast: Run a 30-day pilot on one team or region before rolling out globally.",
            "Step 4 — Calibrate: Review results, refine KPIs, and document the repeatable playbook."
          ],
          safety: [
            "A mentor shares experience and pattern recognition—never outsource your own leadership judgment.",
            "Avoid copying frameworks blindly without adapting to local culture and organizational readiness.",
            "Do not overload your team with 15 new KPIs at once; focus on the 3–4 levers that move the needle."
          ]
        },
        {
          id: "delegation",
          type: "quiz",
          tab: "Delegation vs. Bottleneck",
          kicker: "03.2 / SCALING LEADERSHIP DIAGNOSTIC",
          heading: "Are You Scaling Ownership or Becoming the Team's Bottleneck?",
          intro: "Diagnose how decisions, escalations, and accountability flow through your team right now.",
          questions: [
            {
              q: "1. What happens when a routine operational exception occurs while you are offline?",
              options: [
                { label: "The team waits for my approval or escalates immediately", score: 0 },
                { label: "Senior leads resolve 60–70% of cases, escalating edge cases", score: 1 },
                { label: "Clear decision guardrails let owners resolve 90%+ autonomously", score: 2 }
              ]
            },
            {
              q: "2. How do you review team performance in weekly operating meetings?",
              options: [
                { label: "We walk line-by-line through every task and activity", score: 0 },
                { label: "We review dashboards, though I often step in to fix execution details", score: 1 },
                { label: "We review variance on 3–5 outcome KPIs and unblock root causes", score: 2 }
              ]
            },
            {
              q: "3. When delegating a new initiative, what do you hand over?",
              options: [
                { label: "A step-by-step task list of how I would do it myself", score: 0 },
                { label: "The desired goal plus frequent mid-course check-ins", score: 1 },
                { label: "Clear outcome KPI, budget/risk boundaries, and full execution ownership", score: 2 }
              ]
            },
            {
              q: "4. How much of your week goes to strategic growth vs. firefighting?",
              options: [
                { label: "Over 70% firefighting and day-to-day approvals", score: 0 },
                { label: "Roughly 50/50 split between firefighting and forward planning", score: 1 },
                { label: "60%+ focused on strategy, talent, and cross-functional alignment", score: 2 }
              ]
            }
          ],
          verdicts: [
            {
              maxScore: 3,
              title: "Verdict: High-Friction Bottleneck — Shift from Doer to Architect",
              summary: "Your team relies on you as the central router. Scaling further will burn you out unless you codify decision thresholds and delegate outcome ownership.",
              steps: [
                "Step 1: List the top 10 recurring approvals on your desk and delegate 7 with clear thresholds.",
                "Step 2: Replace status-update meetings with a 1-page weekly KPI variance scorecard.",
                "Step 3: Coach team leads to bring 2 proposed solutions—not raw problems—to every 1:1."
              ],
              safety: [
                "Expect short-term discomfort while leads build decision muscle—do not snatch tasks back prematurely.",
                "Separate true compliance/financial risks from mere stylistic preferences."
              ]
            },
            {
              maxScore: 6,
              title: "Verdict: Transitional Scaler — Tighten Guardrails & Operating Rhythm",
              summary: "You have strong delegation foundations, but edge-case escalations still pull you back into daily firefighting.",
              steps: [
                "Step 1: Document explicit escalation criteria (cost, SLA, customer impact thresholds).",
                "Step 2: Pair emerging leads with peer mentors across functions to resolve friction horizontally.",
                "Step 3: Protect two 90-minute deep-work blocks weekly for strategic planning."
              ],
              safety: [
                "Avoid adding extra reporting layers—simplify metrics so ownership stays crystal clear.",
                "Audit recurring escalations monthly; every repeated escalation signals a missing SOP."
              ]
            },
            {
              maxScore: 8,
              title: "Verdict: Scalable Operating Leader — Ready for Multi-Team Scope",
              summary: "Your operating rhythm empowers autonomous execution while keeping risk and KPI variance visible.",
              steps: [
                "Step 1: Codify your operating cadence into a repeatable playbook for new managers.",
                "Step 2: Focus mentoring energy on developing your next tier of leaders.",
                "Step 3: Expand cross-country or cross-P&L strategic initiatives."
              ],
              safety: [
                "Stay close enough to frontline customer/operational signals so dashboard metrics never mask reality.",
                "Periodically stress-test assumptions when entering new markets."
              ]
            }
          ]
        },
        {
          id: "days90",
          type: "checklist",
          tab: "90-Day New Role Playbook",
          kicker: "03.3 / ONBOARDING & TURNAROUND",
          heading: "90-Day Executive & Leadership Onboarding Checklist",
          intro: "Structure your first 90 days in a new role or expanded mandate to build trust, diagnose reality, and deliver early measurable wins.",
          checks: [
            "Days 1–15: Held 1:1 listening sessions with direct reports, peers, Finance, and key customers.",
            "Days 15–30: Audited actual P&L drivers, pipeline health, and operational bottlenecks vs. slide decks.",
            "Days 30–45: Aligned with your sponsor/CEO on top 3 measurable priorities for Days 45–90.",
            "Days 45–60: Launched 1–2 high-visibility quick wins that remove friction for the frontline team.",
            "Days 60–90: Established a repeatable weekly/monthly operating rhythm and locked team KPIs."
          ],
          steps: [
            "Step 1 (Days 1–30): Listen, map informal power/incentives, and verify baseline numbers before reorganizing.",
            "Step 2 (Days 31–60): Fix one visible bottleneck to earn credibility with both frontline staff and leadership.",
            "Step 3 (Days 61–90): Present a crisp 6-month roadmap backed by pilot data and resource needs."
          ],
          safety: [
            "Never criticize legacy decisions or predecessors—diagnose systems objectively and look forward.",
            "Avoid sweeping restructuring in Month 1 before understanding hidden dependencies."
          ]
        }
      ],
      coach: [
        {
          id: "shift",
          type: "checklist",
          tab: "Career Shift & Safety Net",
          kicker: "04.1 / CAREER & PERFORMANCE COACHING",
          heading: "Career Shift & Decision Safety Net Checklist",
          intro: "Whether you are an individual contributor or senior leader, use this diagnostic before making an irreversible career move.",
          checks: [
            "Separated temporary workload fatigue from genuine structural misalignment with your role.",
            "Listed top 5 transferable capabilities backed by concrete metrics (revenue, savings, speed, scale).",
            "Validated target industry or role assumptions through at least 3 exploratory peer conversations.",
            "Calculated financial runway and timeline buffer for a deliberate, unhurried transition.",
            "Defined 3 non-negotiable criteria (scope, autonomy, culture, compensation) for your next chapter."
          ],
          steps: [
            "Step 1 — Pause & Audit: Assess energy levels and root causes of friction before updating your CV.",
            "Step 2 — Translate Mastery: Strip away company jargon and express your value in universal business language.",
            "Step 3 — Test the Market: Have low-friction exploratory dialogues before committing to a single path.",
            "Step 4 — Commit & Execute: Focus daily energy on high-trust channels rather than mass portal applications."
          ],
          safety: [
            "Never make permanent career exits at the peak of acute burnout—recover bandwidth first.",
            "Do not confuse changing employers with solving a functional misalignment if the role mechanics are identical.",
            "Keep a structured decision log so emotions or short-term pressure do not override your non-negotiables."
          ]
        },
        {
          id: "matrix",
          type: "quiz",
          tab: "Stay, Pivot, or Exit? Matrix",
          kicker: "04.2 / STRATEGIC CAREER DIAGNOSTIC",
          heading: "Stay & Optimize, Pivot Internally, or Exit Externally?",
          intro: "Evaluate the 4 structural drivers of career momentum to make a clear, unemotional move.",
          questions: [
            {
              q: "1. How steep is your learning and capability-building curve right now?",
              options: [
                { label: "Flat for 12+ months — repeating the same problems with zero new scope", score: 2 },
                { label: "Moderate — learning in pockets, though core growth has slowed", score: 1 },
                { label: "Strong — actively building high-value skills and leadership scope", score: 0 }
              ]
            },
            {
              q: "2. How aligned are your values and working style with senior leadership?",
              options: [
                { label: "Fundamental friction on ethics, trust, or operating culture", score: 2 },
                { label: "Mixed — local team is solid, but broader org direction is unclear", score: 1 },
                { label: "Aligned — mutual trust and constructive executive sponsorship", score: 0 }
              ]
            },
            {
              q: "3. Is there a realistic path to expanded scope or compensation internally within 6 months?",
              options: [
                { label: "No — structural ceiling or hiring/promotion freeze blocks progression", score: 2 },
                { label: "Possible — requires pitching a new cross-functional mandate", score: 1 },
                { label: "Yes — clear next step already in discussion", score: 0 }
              ]
            },
            {
              q: "4. How does your current role affect your sustained energy and health?",
              options: [
                { label: "Chronic depletion that weekends and time off no longer restore", score: 2 },
                { label: "Periodic spikes of stress, manageable with better boundaries", score: 1 },
                { label: "Sustainable intensity with strong intrinsic motivation", score: 0 }
              ]
            }
          ],
          verdicts: [
            {
              maxScore: 2,
              title: "Verdict: STAY & COMPOUND — Maximize Your Current Platform",
              summary: "Your current seat still offers strong learning, trust, and upside. Focus on sharpening visibility and negotiating higher-leverage projects.",
              steps: [
                "Step 1: Identify one high-visibility cross-functional initiative to lead this quarter.",
                "Step 2: Document quantified wins every month to strengthen annual review leverage.",
                "Step 3: Keep external peer relationships warm without rushing an unnecessary move."
              ],
              safety: [
                "Do not leave a high-trust environment just for a minor short-term salary bump.",
                "Protect boundaries so high performance does not turn into silent overload."
              ]
            },
            {
              maxScore: 5,
              title: "Verdict: NEGOTIATE AN INTERNAL PIVOT — Reshape Scope Before Exiting",
              summary: "You have organizational capital worth leveraging. Before starting from zero externally, pitch a redesigned mandate or lateral move.",
              steps: [
                "Step 1: Write a 1-page business case for a role redesign or cross-functional project.",
                "Step 2: Test appetite with your sponsor while running 3 quiet external market benchmarks.",
                "Step 3: Set a 90-day decision checkpoint: if internal scope does not move, activate external search."
              ],
              safety: [
                "Anchor your pitch in business ROI for the company, not personal boredom.",
                "Avoid issuing ultimatums before having external market clarity."
              ]
            },
            {
              maxScore: 8,
              title: "Verdict: DELIBERATE EXTERNAL EXIT — Build Runway & Execute Transition",
              summary: "Structural ceiling, cultural misalignment, or chronic depletion indicates it is time to architect a planned exit from a position of strength.",
              steps: [
                "Step 1: Lock your 3 non-negotiables and financial runway before starting interviews.",
                "Step 2: Reframe your CV and LinkedIn around transferable P&L and operational outcomes.",
                "Step 3: Activate high-trust peer channels (including HoLI) for warm introductions."
              ],
              safety: [
                "Never resign impulsively without a plan unless health is at immediate risk.",
                "Vet future employers carefully on the exact friction points you are leaving behind."
              ]
            }
          ]
        },
        {
          id: "offer",
          type: "checklist",
          tab: "Executive Offer Evaluator",
          kicker: "04.3 / NEGOTIATION & DUE DILIGENCE",
          heading: "Executive Offer & Mandate Due Diligence Checklist",
          intro: "Before signing a senior offer, verify that the real authority, resources, and success metrics match the title on paper.",
          checks: [
            "Clarified exact decision authority (hiring, budget sign-off, vendor selection, pricing/P&L levers).",
            "Confirmed executive sponsorship and alignment among key peers (Finance, Sales, Ops, Product).",
            "Defined explicit 6-month and 12-month success KPIs in writing with the hiring leader.",
            "Audited team maturity, headcount gaps, and inherited technical or operational debt.",
            "Evaluated total compensation structure (base, variable realism, equity/long-term incentives, exit terms)."
          ],
          steps: [
            "Step 1: Ask the hiring manager: 'What must be true 6 months from now for you to call this hire a home run?'",
            "Step 2: Speak with at least 2 future peers to spot hidden organizational friction before signing.",
            "Step 3: Negotiate scope, resources, and compensation as one integrated package."
          ],
          safety: [
            "Never accept a turnaround title without the mandate and budget required to execute the turnaround.",
            "Treat vague bonus promises or 'we will figure out resources later' as major red flags."
          ]
        }
      ]
    }
  }
};

(function () {
  const baseEn = window.MM_PLAY_DATA.en;

  const LOCALES = {
    es: {
      ui: {
        quiz_progress: "Progreso del Diagnóstico",
        quiz_answered: "respondidas",
        quiz_prompt_incomplete: "Selecciona una opción en cada pregunta para desbloquear tu veredicto personalizado.",
        quiz_verdict_badge: "Veredicto del Diagnóstico",
        btn_reset_quiz: "Reiniciar Diagnóstico",
        btn_reset_check: "Reiniciar Checklist",
        prog_label: "Progreso de Preparación",
        steps_heading: "Ruta de Ejecución Paso a Paso",
        safety_heading: "Safety Net — Reglas de Protección y Trampas a Evitar",
        st_low: "Diagnóstico inicial — marca los pasos completados para medir tu avance.",
        st_mid: "Buen impulso — revisa las reglas del Safety Net antes de escalar.",
        st_high: "Alta preparación — tu arquitectura y protecciones están listas para ejecutar."
      },
      tabs: {
        auto: ["IA vs. Excel/VBA Híbrido", "Gen AI vs. Agentic AI", "Auditoría TCO y ROI"],
        holi: ["Sprint Visibilidad y Red", "Auditoría Señal de Perfil", "Selector Canal HoLI"],
        ment: ["Alcance y Ejecución", "Delegación vs. Cuello de Botella", "Playbook 90 Días"],
        coach: ["Cambio y Safety Net", "Matriz: Seguir, Pivotar o Salir", "Evaluador de Oferta"]
      }
    },
    fr: {
      ui: {
        quiz_progress: "Progression du Diagnostic",
        quiz_answered: "répondues",
        quiz_prompt_incomplete: "Sélectionnez une option pour chaque question afin d'afficher votre verdict personnalisé.",
        quiz_verdict_badge: "Verdict du Diagnostic",
        btn_reset_quiz: "Réinitialiser le Diagnostic",
        btn_reset_check: "Réinitialiser la Checklist",
        prog_label: "Progression de Préparation",
        steps_heading: "Plan d'Exécution Étape par Étape",
        safety_heading: "Safety Net — Garde-Fous & Pièges à Éviter",
        st_low: "Diagnostic initial — cochez les étapes franchies pour mesurer votre avancée.",
        st_mid: "Bonne dynamique — vérifiez les garde-fous du Safety Net avant de déployer.",
        st_high: "Préparation optimale — votre architecture et vos garde-fous sont prêts."
      },
      tabs: {
        auto: ["IA vs. Excel/VBA Hybride", "Gen AI vs. Agentic AI", "Audit TCO & ROI"],
        holi: ["Sprint Visibilité & Réseau", "Audit Signal du Profil", "Sélecteur Canal HoLI"],
        ment: ["Leadership & Exécution", "Délégation vs. Goulot", "Playbook 90 Jours"],
        coach: ["Pivot & Safety Net", "Matrice : Rester, Pivoter ou Partir", "Évaluateur d'Offre"]
      }
    },
    it: {
      ui: {
        quiz_progress: "Avanzamento Diagnostica",
        quiz_answered: "risposte",
        quiz_prompt_incomplete: "Seleziona un'opzione per ogni domanda per sbloccare il tuo verdetto personalizzato.",
        quiz_verdict_badge: "Verdetto Diagnostico",
        btn_reset_quiz: "Azzera Diagnostica",
        btn_reset_check: "Azzera Checklist",
        prog_label: "Avanzamento Prontezza",
        steps_heading: "Percorso di Esecuzione Passo dopo Passo",
        safety_heading: "Safety Net — Regole di Protezione e Trappole da Evitare",
        st_low: "Diagnosi iniziale — spunta i passaggi completati per misurare la tua prontezza.",
        st_mid: "Buono slancio — verifica le regole del Safety Net prima di scalare.",
        st_high: "Alta prontezza — architettura e protezioni sono allineate per l'esecuzione."
      },
      tabs: {
        auto: ["IA vs. Excel/VBA Ibrido", "Gen AI vs. Agentic AI", "Verifica TCO e ROI"],
        holi: ["Sprint Visibilità e Rete", "Audit Segnale Profilo", "Selettore Canale HoLI"],
        ment: ["Leadership ed Esecuzione", "Delega vs. Collo di Bottiglia", "Playbook 90 Giorni"],
        coach: ["Svolta e Safety Net", "Matrice: Restare, Cambiare o Uscire", "Valutatore Offerta"]
      }
    },
    pt: {
      ui: {
        quiz_progress: "Progresso do Diagnóstico",
        quiz_answered: "respondidas",
        quiz_prompt_incomplete: "Selecione uma opção para cada pergunta abaixo para desbloquear o seu veredicto personalizado.",
        quiz_verdict_badge: "Veredicto do Diagnóstico",
        btn_reset_quiz: "Reiniciar Diagnóstico",
        btn_reset_check: "Reiniciar Checklist",
        prog_label: "Progresso de Preparação",
        steps_heading: "Roteiro de Execução Passo a Passo",
        safety_heading: "Safety Net — Regras de Proteção e Armadilhas a Evitar",
        st_low: "Diagnóstico inicial — marque os passos concluídos para medir a sua preparação.",
        st_mid: "Bom ritmo — reveja as regras do Safety Net antes de escalar.",
        st_high: "Alta preparação — a sua arquitetura e proteções estão prontas para execução."
      },
      tabs: {
        auto: ["IA vs. Excel/VBA Híbrido", "Gen AI vs. Agentic AI", "Auditoria TCO e ROI"],
        holi: ["Sprint Visibilidade e Rede", "Auditoria Sinal do Perfil", "Seletor Canal HoLI"],
        ment: ["Liderança e Execução", "Delegação vs. Gargalo", "Playbook 90 Dias"],
        coach: ["Mudança e Safety Net", "Matriz: Ficar, Pivotar ou Sair", "Avaliador de Oferta"]
      }
    },
    ro: {
      ui: {
        quiz_progress: "Progres Diagnostic",
        quiz_answered: "răspunse",
        quiz_prompt_incomplete: "Selectează câte o opțiune pentru fiecare întrebare de mai jos pentru a debloca verdictul personalizat.",
        quiz_verdict_badge: "Verdict Diagnostic",
        btn_reset_quiz: "Resetează Diagnosticul",
        btn_reset_check: "Resetează Checklist-ul",
        prog_label: "Progres Pregătire",
        steps_heading: "Pași Concreți de Execuție",
        safety_heading: "Safety Net — Reguli de Protecție și Capcane de Evitat",
        st_low: "Diagnostic inițial — bifează pașii parcurși pentru a-ți măsura nivelul de pregătire.",
        st_mid: "Avânt bun — verifică regulile din Safety Net înainte de a scala.",
        st_high: "Pregătire ridicată — arhitectura și măsurile de protecție sunt aliniate pentru execuție."
      },
      tabs: {
        auto: ["AI vs. Excel/VBA Hibrid", "Gen AI vs. Agentic AI", "Audit TCO & ROI"],
        holi: ["Sprint Vizibilitate & Rețea", "Audit Semnal Profil", "Selector Canal HoLI"],
        ment: ["Leadership & Execuție", "Delegare vs. Blocaj", "Playbook 90 Zile"],
        coach: ["Schimbare & Safety Net", "Matrice: Rămâi, Pivotezi sau Pleci", "Evaluator Ofertă"]
      }
    }
  };

  Object.keys(LOCALES).forEach(lang => {
    const loc = LOCALES[lang];
    const clonedPillars = JSON.parse(JSON.stringify(baseEn.pillars));
    Object.keys(clonedPillars).forEach(pKey => {
      clonedPillars[pKey].forEach((game, idx) => {
        if (loc.tabs[pKey] && loc.tabs[pKey][idx]) {
          game.tab = loc.tabs[pKey][idx];
        }
      });
    });
    window.MM_PLAY_DATA[lang] = {
      ui: loc.ui,
      pillars: clonedPillars
    };
  });
})();