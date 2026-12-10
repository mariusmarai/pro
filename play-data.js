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
  },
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
    pillars: {
      auto: [
        {
          id: "hybrid",
          type: "checklist",
          tab: "IA vs. Excel/VBA Híbrido",
          kicker: "01.1 / AUTOMATIZACIÓN Y FLUJOS HÍBRIDOS",
          heading: "Checklist de Preparación: IA vs. Excel/VBA Híbrido",
          intro: "Antes de invertir en licencias de IA, infraestructura GPU o macros a medida, valida dónde termina la lógica determinista y dónde empieza la síntesis generativa.",
          checks: [
            "Cuantificadas las horas manuales semanales dedicadas a informes recurrentes, formato o limpieza de datos.",
            "Separadas las tareas deterministas (más de 50.000 filas, cálculo financiero estricto, plantillas exactas) de la síntesis cognitiva.",
            "Calculado el TCO real: licencias/API externas o hardware/refrigeración/energía interna frente a horas ahorradas verificadas.",
            "Estandarizados los esquemas de entrada para que Excel/Power Query/VBA procesen registros sin correcciones manuales.",
            "Definidos puntos de revisión humana obligatorios (human-in-the-loop) antes de distribuir cualquier informe ejecutivo.",
            "Verificados los límites de privacidad y cumplimiento para datos operativos o financieros confidenciales."
          ],
          steps: [
            "Paso 1 — Primero el Proceso: Elimina columnas redundantes, aprobaciones innecesarias y métricas muertas antes de automatizar.",
            "Paso 2 — Núcleo Determinista: Construye flujos en Excel/Power Query/VBA para cálculos tabulares pesados y diseños exactos.",
            "Paso 3 — Capa de IA: Conecta agentes de IA para resumir desviaciones, redactar comentarios y detectar anomalías operativas.",
            "Paso 4 — Auditoría y Escala: Mide el tiempo ahorrado (de horas a minutos) y bloquea el control de versiones."
          ],
          safety: [
            "Nunca automatices un proceso roto: solo generarás errores a mayor velocidad.",
            "Nunca dependas solo de IA probabilística para conciliaciones financieras de más de 50.000 filas o plantillas corporativas estrictas.",
            "Nunca subas datos confidenciales, de clientes o personales (PII) a endpoints públicos de IA no aprobados."
          ]
        },
        {
          id: "agentic",
          type: "quiz",
          tab: "Gen AI vs. Agentic AI",
          kicker: "01.2 / DIAGNÓSTICO DE ARQUITECTURA",
          heading: "IA Generativa vs. IA Agéntica — ¿Qué Necesitas Realmente?",
          intro: "Responde 5 preguntas operativas para determinar si tu flujo requiere reglas deterministas, un copiloto de IA Generativa o un sistema de IA Agéntica multipaso.",
          questions: [
            {
              q: "1. ¿Qué tan predecibles son las reglas y los pasos de este flujo de trabajo?",
              options: [
                { label: "100% fórmulas fijas, tablas o reglas estrictas de formato", score: 0 },
                { label: "Entradas estructuradas, pero la salida requiere redacción, resumen o síntesis", score: 1 },
                { label: "Enrutamiento dinámico multipaso según contexto cambiante y excepciones", score: 2 }
              ]
            },
            {
              q: "2. ¿El sistema debe ejecutar acciones en herramientas externas (ERP, CRM, Email, APIs)?",
              options: [
                { label: "No — todo permanece dentro de hojas de cálculo o documentos locales", score: 0 },
                { label: "No — una persona copia o revisa el texto o análisis generado", score: 1 },
                { label: "Sí — debe consultar sistemas, actualizar registros y encadenar acciones automáticamente", score: 2 }
              ]
            },
            {
              q: "3. ¿Cuál es tu tolerancia a la variación probabilística en el resultado final?",
              options: [
                { label: "Cero — los números financieros o regulatorios deben ser 100% deterministas", score: 0 },
                { label: "Moderada — la revisión humana detecta matices antes de publicar", score: 1 },
                { label: "Gestionada con salvaguardas — autonomía acotada con verificación automática", score: 2 }
              ]
            },
            {
              q: "4. ¿Cuántos sistemas o fuentes de datos deben conciliarse por tarea?",
              options: [
                { label: "1–2 exportaciones CSV/Excel estandarizadas", score: 0 },
                { label: "2–3 documentos, correos o fuentes de base de conocimiento", score: 1 },
                { label: "4 o más sistemas en vivo que requieren consultas iterativas y ramificación", score: 2 }
              ]
            },
            {
              q: "5. ¿Qué capacidad de gobernanza tiene tu equipo actualmente?",
              options: [
                { label: "Propiedad básica de hojas de cálculo, sin monitorización de APIs", score: 0 },
                { label: "Estándares de prompts y revisión humana antes del uso externo", score: 1 },
                { label: "Registros de auditoría, reglas de respaldo, límites de tasa y pruebas en sandbox", score: 2 }
              ]
            }
          ],
          verdicts: [
            {
              maxScore: 3,
              title: "Veredicto: Automatización Determinista Primero (Excel / Power Query / VBA / Python)",
              summary: "NO necesitas IA Agéntica. Tu cuello de botella es el procesamiento estructurado y la repetibilidad: los scripts deterministas ofrecen 100% de precisión a coste marginal casi cero.",
              steps: [
                "Paso 1: Estandariza columnas de entrada y elimina pasos manuales de copiar y pegar.",
                "Paso 2: Automatiza cálculos y formatos mediante Power Query, VBA o scripts deterministas.",
                "Paso 3: Añade un prompt ligero de IA Generativa solo sobre cifras ya verificadas."
              ],
              safety: [
                "Evita pagar por agentes autónomos para hacer cálculos que Excel o SQL resuelven en 2 segundos.",
                "Bloquea los esquemas de plantilla para que cambios externos de columnas no rompan macros."
              ]
            },
            {
              maxScore: 7,
              title: "Veredicto: Núcleo Híbrido + Copiloto de IA Generativa (Human-in-the-Loop)",
              summary: "Necesitas IA Generativa combinada con datos estructurados, NO agentes totalmente autónomos. Usa herramientas deterministas para los números e IA para síntesis y explicación.",
              steps: [
                "Paso 1: Mantén todos los cálculos de KPI en tablas deterministas o vistas de BI.",
                "Paso 2: Alimenta métricas limpias en prompts estructurados de IA para comentarios ejecutivos.",
                "Paso 3: Mantén una validación humana obligatoria antes de distribuir análisis externamente."
              ],
              safety: [
                "Nunca dejes que la IA Generativa invente o recalcule totales financieros brutos.",
                "Elimina datos personales (PII) e identificadores confidenciales antes de enviar prompts a modelos externos."
              ]
            },
            {
              maxScore: 10,
              title: "Veredicto: IA Agéntica Acotada (Orquestación Multipaso + Salvaguardas)",
              summary: "Tu flujo justifica IA Agéntica: abarca múltiples herramientas, decisiones dinámicas y consultas iterativas, siempre que impongas puertas de aprobación y auditoría.",
              steps: [
                "Paso 1: Define permisos explícitos por herramienta (solo lectura primero; escritura solo con aprobación).",
                "Paso 2: Crea validaciones deterministas entre pasos del agente para frenar alucinaciones en cascada.",
                "Paso 3: Despliega en un único flujo acotado durante 30 días midiendo excepciones y TCO de tokens/API."
              ],
              safety: [
                "Nunca otorgues permisos ilimitados de escritura, borrado o envío sin umbrales de aprobación humana.",
                "Fija presupuestos estrictos de tokens/API y límites de bucle para evitar bloqueos o sobrecostes."
              ]
            }
          ]
        },
        {
          id: "tco",
          type: "quiz",
          tab: "Auditoría TCO y ROI",
          kicker: "01.3 / AUDITORÍA FINANCIERA Y DE INFRAESTRUCTURA",
          heading: "Control Real de TCO y ROI en IA — ¿Ejecutar, Pilotar o Frenar?",
          intro: "Evalúa si una iniciativa de IA genera valor operativo neto real una vez descontados licencias, mantenimiento y riesgo.",
          questions: [
            {
              q: "1. ¿Cuántas horas semanales verificadas ahorrará esta automatización en el equipo?",
              options: [
                { label: "Menos de 3 horas/semana (comodidad puntual)", score: 0 },
                { label: "Entre 3 y 12 horas/semana de trabajo operativo recurrente", score: 1 },
                { label: "Más de 15 horas/semana o elimina un cuello de botella crítico de ingresos/SLA", score: 2 }
              ]
            },
            {
              q: "2. ¿Cuál es la huella completa de infraestructura y licencias?",
              options: [
                { label: "Licencias empresariales costosas por usuario o hardware GPU/refrigeración local dedicada", score: 0 },
                { label: "API de pago por uso o licencias existentes con bajo coste adicional", score: 1 },
                { label: "Coste marginal casi cero usando serverless/edge workers o stack actual", score: 2 }
              ]
            },
            {
              q: "3. ¿Qué tan limpios y accesibles están los datos subyacentes hoy?",
              options: [
                { label: "Dispersos en PDFs, escaneos sin indexar y hojas contradictorias", score: 0 },
                { label: "Mayormente estructurados, requieren limpieza moderada antes de integrar", score: 1 },
                { label: "Limpios, estructurados y accesibles mediante exportaciones estándar o APIs", score: 2 }
              ]
            },
            {
              q: "4. ¿Quién asume el mantenimiento cuando cambian prompts, esquemas o reglas de negocio?",
              options: [
                { label: "Sin responsable asignado — depende del tiempo libre de un entusiasta", score: 0 },
                { label: "Propiedad compartida del equipo con procedimientos (SOP) documentados", score: 1 },
                { label: "Responsable operativo claro + control de versiones + plan de respaldo", score: 2 }
              ]
            }
          ],
          verdicts: [
            {
              maxScore: 3,
              title: "Veredicto: FRENAR Y SIMPLIFICAR — Corrige Proceso e Higiene de Datos Primero",
              summary: "Ahora mismo el TCO y la fricción de mantenimiento superan el beneficio esperado. Limpia el esquema de datos y elimina pasos redundantes antes de comprar herramientas de IA.",
              steps: [
                "Paso 1: Mapea el flujo actual y recorta el 30% de pasos de reporte que no aportan valor.",
                "Paso 2: Consolida las entradas de datos en una única fuente limpia de verdad.",
                "Paso 3: Reevalúa el ROI en 60 días tras verificar horas base y calidad del dato."
              ],
              safety: [
                "No compres licencias anuales por asiento antes de demostrar adopción en un plan gratuito o de pago por uso.",
                "Vigila los costes ocultos de hardware, refrigeración y mantenimiento técnico en despliegues locales."
              ]
            },
            {
              maxScore: 5,
              title: "Veredicto: PILOTO CONTROLADO DE 30 DÍAS — Demuestra Ahorro Neto",
              summary: "Caso de uso prometedor con fricción moderada. Ejecuta un piloto acotado de 30 días con KPIs base claros antes de comprometer un despliegue completo.",
              steps: [
                "Paso 1: Mide el tiempo base exacto y la tasa de error durante la Semana 1.",
                "Paso 2: Opera el flujo asistido por IA con 2–3 usuarios clave en las Semanas 2–3.",
                "Paso 3: Escala solo si el ahorro neto supera al menos 3 veces el coste de configuración y revisión."
              ],
              safety: [
                "Mide con honestidad el tiempo de revisión: si corregir la salida de IA lleva tanto como hacerlo manual, pivota.",
                "Documenta los SOP durante el piloto para que el flujo sobreviva a cambios de personal."
              ]
            },
            {
              maxScore: 8,
              title: "Veredicto: LUZ VERDE DE EJECUCIÓN — Arquitectura de Alto ROI",
              summary: "Economía sólida, datos limpios y propiedad clara. Ejecuta de inmediato y fija métricas de gobernanza para sostener el retorno.",
              steps: [
                "Paso 1: Despliega en producción con validación clara de entradas y alertas de error.",
                "Paso 2: Forma al equipo con una guía de 1 página y prompts estandarizados.",
                "Paso 3: Revisa el TCO trimestralmente y reasigna las horas ahorradas a actividades comerciales de mayor margen."
              ],
              safety: [
                "Mantén documentado un procedimiento manual de respaldo por si falla una API externa.",
                "Audita mensualmente la precisión de resultados para evitar desviaciones silenciosas."
              ]
            }
          ]
        }
      ],
      holi: [
        {
          id: "sprint",
          type: "checklist",
          tab: "Sprint Visibilidad y Red",
          kicker: "02.1 / ECOSISTEMA HUMANS OF LINKED IN (HoLI)",
          heading: "Sprint de Visibilidad, Networking y Oportunidades",
          intro: "Construye visibilidad de alta confianza en el ecosistema Humans of Linked In para que las oportunidades te encuentren antes de llegar a portales saturados.",
          checks: [
            "Reescrito el titular y extracto en torno a resultados de negocio medibles en lugar de cargos internos.",
            "Suscrito a la newsletter Humans of Linked In (HoLI) para dominar marcos prácticos de transición.",
            "Unido a HoLI Networking y presentado tu área de impacto y propuesta de valor.",
            "Activadas alertas en HoLI Jobs y compartido tu objetivo en HoLI Candidates (si estás en transición).",
            "Enviadas 3 notas personalizadas de conexión sin venta directa a colegas o líderes esta semana.",
            "Aportado un comentario de valor en la publicación de un colega en lugar de navegar pasivamente."
          ],
          steps: [
            "Paso 1 — Clarifica tu Señal: Explica con precisión qué problemas resuelves y en qué mercados o funciones.",
            "Paso 2 — Entra en las Salas: Únete a HoLI Networking, HoLI Jobs y HoLI Candidates para conectar con profesionales activos.",
            "Paso 3 — Aporta Antes de Pedir: Comparte señales de mercado, contactos o feedback constructivo primero.",
            "Paso 4 — Convierte en Diálogo: Lleva los hilos relevantes a conversaciones breves de 15 minutos entre pares."
          ],
          safety: [
            "No esperes a una urgencia profesional para construir relaciones de confianza.",
            "Evita mensajes genéricos de copiar y pegar o adjuntar el CV en el primer contacto.",
            "Protege tu credibilidad: recomienda únicamente a profesionales cuyo trabajo conozcas y respaldes."
          ]
        },
        {
          id: "signal",
          type: "checklist",
          tab: "Auditoría Señal de Perfil",
          kicker: "02.2 / POSICIONAMIENTO EJECUTIVO",
          heading: "Auditoría de Perfil LinkedIn: Señal vs. Ruido",
          intro: "Los decisores escanean un perfil en menos de 10 segundos. Audita si tu perfil proyecta impacto comercial/operativo claro o ruido corporativo interno.",
          checks: [
            "El titular indica especialidad, escala y valor de negocio, sin clichés como 'apasionado' o 'visionario'.",
            "La sección Acerca de abre con una tesis ejecutiva de 3 líneas respaldada por 3–4 logros cuantificados.",
            "Los puntos de experiencia empiezan con resultados (ingresos, ahorro, velocidad, escala) y no con tareas.",
            "La sección Destacados muestra pruebas concretas: artículos, marcos de trabajo, charlas o casos de estudio.",
            "Las aptitudes y validaciones están alineadas con tu próximo rol objetivo y no con tareas de hace 10 años."
          ],
          steps: [
            "Paso 1: Elimina acrónimos internos de empresa que no significan nada para decisores externos.",
            "Paso 2: Cuantifica el alcance (presupuesto, equipo, países, ingresos, mejoras de SLA) en cada rol sénior.",
            "Paso 3: Pide a 2 colegas de confianza que lean tu titular y resuman en una frase qué aportas."
          ],
          safety: [
            "Nunca divulgues cifras financieras confidenciales, nombres de clientes ni KPIs propietarios.",
            "Evita proyectar urgencia en 'Open to Work': ancla tu narrativa en capacidad y preparación."
          ]
        },
        {
          id: "outreach",
          type: "quiz",
          tab: "Selector Canal HoLI",
          kicker: "02.3 / ESTRATEGIA DE NETWORKING",
          heading: "¿Qué Canal HoLI y Cadencia de Contacto Encajan con tu Objetivo?",
          intro: "Identifica la combinación de mayor impacto entre las salas de Humans of Linked In y acciones semanales según tu momento profesional.",
          questions: [
            {
              q: "1. ¿Cuál es tu objetivo principal en los próximos 60 días?",
              options: [
                { label: "Ampliar red de pares e inteligencia de mercado estando estable en mi rol actual", score: 0 },
                { label: "Explorar asesoría estratégica, alianzas B2B o movimientos ejecutivos selectivos", score: 1 },
                { label: "Transición profesional activa — conseguir el rol adecuado rápidamente", score: 2 }
              ]
            },
            {
              q: "2. ¿Cuánto tiempo semanal puedes dedicar a networking de alta confianza?",
              options: [
                { label: "30–45 minutos/semana (puntos de contacto semanales enfocados)", score: 0 },
                { label: "1,5–2 horas/semana (contacto dirigido + interacción de valor)", score: 1 },
                { label: "4+ horas/semana (sprint diario estructurado en canales de pares)", score: 2 }
              ]
            },
            {
              q: "3. ¿Cuál es tu mayor fortaleza al iniciar una conversación profesional?",
              options: [
                { label: "Compartir observaciones prácticas de campo y tendencias de mercado", score: 0 },
                { label: "Conectar personas y ofrecer feedback operativo o comercial honesto", score: 1 },
                { label: "Historial claro y cuantificado listo para asumir liderazgo inmediato", score: 2 }
              ]
            }
          ],
          verdicts: [
            {
              maxScore: 2,
              title: "Estrategia: Visibilidad Acumulativa (HoLI Newsletter + HoLI Networking)",
              summary: "Mantente visible sin desgaste: céntrate en compartir señal semanal y conversaciones cercanas antes de necesitar un favor.",
              steps: [
                "Paso 1: Suscríbete a la Newsletter HoLI y deja 2 comentarios sustanciales por semana en posts de colegas.",
                "Paso 2: Publica una reflexión operativa breve cada 2 semanas en HoLI Networking.",
                "Paso 3: Mantén 2 charlas informales de 15 minutos al mes con profesionales de tu sector."
              ],
              safety: [
                "La constancia supera a la intensidad: no desaparezcas 6 meses para volver solo cuando buscas empleo.",
                "Anota detalles clave de cada charla para que el seguimiento sea genuinamente personal."
              ]
            },
            {
              maxScore: 4,
              title: "Estrategia: Diálogo Directo con Decisores (HoLI Networking + Presentaciones Cálidas)",
              summary: "Enfócate en intercambios de alto nivel con líderes que resuelven retos que tú ya has dominado.",
              steps: [
                "Paso 1: Identifica 15 organizaciones o líderes con retos de escalado o transformación.",
                "Paso 2: Interactúa primero con sus ideas y envía después una nota breve de 3 frases con contexto.",
                "Paso 3: Usa HoLI Networking para pedir presentaciones cálidas en lugar de postulaciones frías."
              ],
              safety: [
                "Nunca vendas servicios ni adjuntes tu currículum en la solicitud de conexión.",
                "Abre siempre con una observación específica sobre su mercado o reto operativo."
              ]
            },
            {
              maxScore: 6,
              title: "Estrategia: Sprint Integral de Transición (HoLI Candidates + HoLI Jobs + Networking)",
              summary: "Activa simultáneamente las tres salas HoLI para que reclutadores, directivos y pares conecten tu perfil con rapidez.",
              steps: [
                "Paso 1: Publica una presentación clara y orientada a resultados dentro de HoLI Candidates.",
                "Paso 2: Revisa HoLI Jobs a diario y escribe directamente al responsable con 3 pruebas de impacto.",
                "Paso 3: Mantén 5 diálogos semanales vía HoLI Networking para acceder a vacantes no publicadas."
              ],
              safety: [
                "Evita enviar candidaturas masivas en portales: el 80% de tu energía debe ir a canales humanos directos.",
                "Adapta tus 3 pruebas de impacto al problema específico de P&L u operaciones de cada líder."
              ]
            }
          ]
        }
      ],
      ment: [
        {
          id: "scope",
          type: "checklist",
          tab: "Alcance y Ejecución",
          kicker: "03.1 / MENTORÍA ESTRATÉGICA Y OPERATIVA",
          heading: "Playbook de Alcance de Liderazgo y Aceleración de Ejecución",
          intro: "Prepárate para sesiones de mentoría de alto impacto centradas en escalar equipos, dominar la cuenta de resultados (P&L) y gestionar operaciones multipaís.",
          checks: [
            "Definido un objetivo concreto de liderazgo u operaciones a 90 días.",
            "Mapeados los actores clave (Finanzas, Ventas, Operaciones, RR. HH.) y sus incentivos principales.",
            "Identificado el cuello de botella principal que frena la ejecución o el cumplimiento de cuota.",
            "Recopilados KPIs base (conversión, tiempos de respuesta, coste unitario, rotación) antes de pedir consejo.",
            "Fijada una cadencia periódica de revisión para probar recomendaciones y medir impacto real."
          ],
          steps: [
            "Paso 1 — Diagnóstico con Datos: Lleva hechos y métricas base, no solo síntomas, a tu sesión de mentoría.",
            "Paso 2 — Ajuste de Patrones: Adapta ritmos operativos probados a la madurez real de tu equipo.",
            "Paso 3 — Ejecución Rápida: Lanza un piloto de 30 días en un equipo o región antes de escalar.",
            "Paso 4 — Calibración: Revisa resultados, ajusta KPIs y documenta el manual repetible."
          ],
          safety: [
            "Un mentor aporta experiencia y reconocimiento de patrones: nunca delegues tu propio criterio directivo.",
            "Evita copiar marcos sin adaptarlos a la cultura local y preparación de la organización.",
            "No satures al equipo con 15 KPIs nuevos a la vez; concéntrate en las 3–4 palancas que mueven el resultado."
          ]
        },
        {
          id: "delegation",
          type: "quiz",
          tab: "Delegación vs. Cuello de Botella",
          kicker: "03.2 / DIAGNÓSTICO DE ESCALADO DIRECTIVO",
          heading: "¿Estás Escalando Responsabilidad o Siendo el Cuello de Botella del Equipo?",
          intro: "Diagnostica cómo fluyen las decisiones, escalaciones y rendición de cuentas dentro de tu equipo.",
          questions: [
            {
              q: "1. ¿Qué ocurre cuando surge una excepción operativa rutinaria mientras estás desconectado?",
              options: [
                { label: "El equipo espera mi aprobación o escala el problema de inmediato", score: 0 },
                { label: "Los responsables sénior resuelven el 60–70% y escalan casos límite", score: 1 },
                { label: "Reglas claras permiten que los dueños resuelvan más del 90% con autonomía", score: 2 }
              ]
            },
            {
              q: "2. ¿Cómo revisas el desempeño en las reuniones operativas semanales?",
              options: [
                { label: "Repasamos línea por línea cada tarea y actividad", score: 0 },
                { label: "Revisamos cuadros de mando, pero suelo intervenir en detalles de ejecución", score: 1 },
                { label: "Revisamos desviaciones en 3–5 KPIs de resultado y desbloqueamos causas raíz", score: 2 }
              ]
            },
            {
              q: "3. Al delegar una nueva iniciativa, ¿qué entregas exactamente?",
              options: [
                { label: "Una lista paso a paso de cómo lo haría yo mismo", score: 0 },
                { label: "El objetivo deseado más revisiones intermedias frecuentes", score: 1 },
                { label: "KPI de resultado claro, límites de presupuesto/riesgo y propiedad total", score: 2 }
              ]
            },
            {
              q: "4. ¿Qué proporción de tu semana dedicas a crecimiento estratégico frente a apagar fuegos?",
              options: [
                { label: "Más del 70% apagando fuegos y aprobando asuntos del día a día", score: 0 },
                { label: "Reparto aproximado 50/50 entre urgencias y planificación", score: 1 },
                { label: "Más del 60% enfocado en estrategia, talento y alineación transversal", score: 2 }
              ]
            }
          ],
          verdicts: [
            {
              maxScore: 3,
              title: "Veredicto: Cuello de Botella de Alta Fricción — Pasa de Ejecutor a Arquitecto",
              summary: "Tu equipo depende de ti como enrutador central. Seguir escalando te agotará salvo que codifiques umbrales de decisión y delegues propiedad sobre resultados.",
              steps: [
                "Paso 1: Lista las 10 aprobaciones recurrentes en tu mesa y delega 7 con umbrales claros.",
                "Paso 2: Sustituye reuniones de estatus por un cuadro semanal de desviaciones de KPI en 1 página.",
                "Paso 3: Entrena a tus mandos para traer 2 soluciones propuestas —no problemas crudos— a cada 1:1."
              ],
              safety: [
                "Asume cierta incomodidad inicial mientras los líderes desarrollan criterio; no recuperes tareas antes de tiempo.",
                "Distingue riesgos reales de cumplimiento/finanzas de simples preferencias de estilo."
              ]
            },
            {
              maxScore: 6,
              title: "Veredicto: Escalador en Transición — Ajusta Salvaguardas y Ritmo Operativo",
              summary: "Tienes buenas bases de delegación, pero las escalaciones de casos límite aún te arrastran al día a día.",
              steps: [
                "Paso 1: Documenta criterios explícitos de escalación (umbrales de coste, SLA e impacto en cliente).",
                "Paso 2: Conecta líderes emergentes entre áreas para resolver fricciones horizontalmente.",
                "Paso 3: Protege dos bloques semanales de 90 minutos para planificación estratégica."
              ],
              safety: [
                "Evita añadir capas extra de reporte; simplifica métricas para que la propiedad siga cristalina.",
                "Audita escalaciones recurrentes cada mes: cada escalación repetida señala un SOP ausente."
              ]
            },
            {
              maxScore: 8,
              title: "Veredicto: Líder Operativo Escalable — Listo para Alcance Multiequipo",
              summary: "Tu ritmo operativo impulsa la ejecución autónoma manteniendo visibles el riesgo y las desviaciones de KPI.",
              steps: [
                "Paso 1: Codifica tu cadencia operativa en un manual replicable para nuevos managers.",
                "Paso 2: Dedica energía de mentoría a desarrollar tu siguiente capa de líderes.",
                "Paso 3: Expande iniciativas estratégicas multipaís o entre líneas de P&L."
              ],
              safety: [
                "Mantente lo bastante cerca de clientes y primera línea para que los dashboards nunca oculten la realidad.",
                "Pon a prueba tus supuestos periódicamente al entrar en nuevos mercados."
              ]
            }
          ]
        },
        {
          id: "days90",
          type: "checklist",
          tab: "Playbook 90 Días",
          kicker: "03.3 / INCORPORACIÓN Y TRANSFORMACIÓN",
          heading: "Checklist de Incorporación Ejecutiva en los Primeros 90 Días",
          intro: "Estructura tus primeros 90 días en un nuevo rol o mandato ampliado para construir confianza, diagnosticar la realidad y lograr victorias tempranas.",
          checks: [
            "Días 1–15: Realizadas sesiones 1:1 de escucha con reportes directos, pares, Finanzas y clientes clave.",
            "Días 15–30: Auditados los motores reales del P&L, salud del pipeline y cuellos de botella frente a presentaciones.",
            "Días 30–45: Alineadas con tu patrocinador/CEO las 3 prioridades medibles para los Días 45–90.",
            "Días 45–60: Lanzadas 1–2 mejoras rápidas de alta visibilidad que eliminan fricción en primera línea.",
            "Días 60–90: Establecido un ritmo operativo semanal/mensual repetible y fijados los KPIs del equipo."
          ],
          steps: [
            "Paso 1 (Días 1–30): Escucha, mapea incentivos informales y verifica cifras base antes de reorganizar.",
            "Paso 2 (Días 31–60): Resuelve un cuello de botella visible para ganar credibilidad ante equipo y dirección.",
            "Paso 3 (Días 61–90): Presenta una hoja de ruta clara a 6 meses respaldada por datos piloto y recursos."
          ],
          safety: [
            "Nunca critiques decisiones pasadas ni a predecesores: diagnostica sistemas con objetividad y mira hacia delante.",
            "Evita reestructuraciones bruscas en el Mes 1 antes de comprender dependencias ocultas."
          ]
        }
      ],
      coach: [
        {
          id: "shift",
          type: "checklist",
          tab: "Cambio y Safety Net",
          kicker: "04.1 / COACHING DE CARRERA Y DESEMPEÑO",
          heading: "Checklist de Cambio Profesional y Safety Net de Decisión",
          intro: "Tanto si eres especialista como líder sénior, aplica este diagnóstico antes de tomar una decisión irreversible de carrera.",
          checks: [
            "Separado el cansancio temporal por carga de trabajo de una desalineación estructural con tu rol.",
            "Listadas tus 5 capacidades transferibles principales respaldadas por métricas (ingresos, ahorro, velocidad, escala).",
            "Validadas tus hipótesis sobre el sector o rol destino mediante al menos 3 conversaciones exploratorias.",
            "Calculado el colchón financiero y horizonte temporal para una transición deliberada y sin precipitación.",
            "Definidos 3 criterios innegociables (alcance, autonomía, cultura, compensación) para tu siguiente etapa."
          ],
          steps: [
            "Paso 1 — Pausa y Auditoría: Evalúa tu nivel de energía y las causas raíz de fricción antes de actualizar el CV.",
            "Paso 2 — Traduce tu Dominio: Elimina jerga interna y expresa tu valor en lenguaje universal de negocio.",
            "Paso 3 — Testa el Mercado: Mantén diálogos exploratorios sin fricción antes de comprometerte con una sola vía.",
            "Paso 4 — Ejecuta con Foco: Concentra tu energía diaria en canales de alta confianza y no en envíos masivos."
          ],
          safety: [
            "Nunca tomes decisiones permanentes de salida en el pico de un agotamiento agudo: recupera claridad primero.",
            "No confundas cambiar de empresa con resolver un desajuste funcional si la mecánica del puesto es idéntica.",
            "Lleva un registro estructurado de criterios para que la presión a corto plazo no anule tus innegociables."
          ]
        },
        {
          id: "matrix",
          type: "quiz",
          tab: "Matriz: Seguir, Pivotar o Salir",
          kicker: "04.2 / DIAGNÓSTICO ESTRATÉGICO DE CARRERA",
          heading: "¿Seguir y Optimizar, Pivotar Internamente o Salir al Mercado?",
          intro: "Evalúa los 4 motores estructurales de impulso profesional para tomar una decisión clara y sin sesgo emocional.",
          questions: [
            {
              q: "1. ¿Qué tan pronunciada es tu curva de aprendizaje y desarrollo de capacidades hoy?",
              options: [
                { label: "Plana desde hace más de 12 meses — repitiendo los mismos problemas sin nuevo alcance", score: 2 },
                { label: "Moderada — aprendo en áreas puntuales, pero el crecimiento central se ha frenado", score: 1 },
                { label: "Fuerte — desarrollo activamente habilidades de alto valor y alcance directivo", score: 0 }
              ]
            },
            {
              q: "2. ¿Qué nivel de alineación tienes en valores y estilo de trabajo con la alta dirección?",
              options: [
                { label: "Fricción fundamental en ética, confianza o cultura operativa", score: 2 },
                { label: "Mixta — el equipo cercano es sólido, pero la dirección general es difusa", score: 1 },
                { label: "Alineada — confianza mutua y patrocinio ejecutivo constructivo", score: 0 }
              ]
            },
            {
              q: "3. ¿Existe una vía realista para ampliar alcance o compensación internamente en 6 meses?",
              options: [
                { label: "No — techo estructural o congelación de promociones bloquean el avance", score: 2 },
                { label: "Posible — requiere proponer un nuevo mandato transversal", score: 1 },
                { label: "Sí — el siguiente paso ya está definido o en conversación activa", score: 0 }
              ]
            },
            {
              q: "4. ¿Cómo afecta tu rol actual a tu energía sostenida y salud?",
              options: [
                { label: "Agotamiento crónico que ni los fines de semana ni las vacaciones reparan", score: 2 },
                { label: "Picos periódicos de estrés, manejables con mejores límites", score: 1 },
                { label: "Intensidad sostenible con fuerte motivación intrínseca", score: 0 }
              ]
            }
          ],
          verdicts: [
            {
              maxScore: 2,
              title: "Veredicto: SEGUIR Y MULTIPLICAR — Maximiza tu Plataforma Actual",
              summary: "Tu posición actual aún ofrece aprendizaje, confianza y recorrido. Céntrate en ganar visibilidad y negociar proyectos de mayor impacto.",
              steps: [
                "Paso 1: Identifica una iniciativa transversal de alta visibilidad para liderar este trimestre.",
                "Paso 2: Documenta logros cuantificados cada mes para reforzar tu posición en revisiones.",
                "Paso 3: Mantén activas tus relaciones externas sin precipitar un cambio innecesario."
              ],
              safety: [
                "No abandones un entorno de alta confianza por una mejora salarial marginal a corto plazo.",
                "Protege tus límites para que el alto desempeño no se convierta en sobrecarga silenciosa."
              ]
            },
            {
              maxScore: 5,
              title: "Veredicto: NEGOCIAR UN PIVOTE INTERNO — Rediseña tu Alcance Antes de Salir",
              summary: "Tienes capital organizativo que merece aprovecharse. Antes de empezar de cero fuera, propón un mandato rediseñado o movimiento lateral.",
              steps: [
                "Paso 1: Redacta un caso de negocio de 1 página para rediseñar tu rol o liderar un proyecto clave.",
                "Paso 2: Testa el interés con tu patrocinador mientras realizas 3 sondeos discretos de mercado.",
                "Paso 3: Fija un punto de control a 90 días: si el alcance interno no avanza, activa la búsqueda externa."
              ],
              safety: [
                "Ancla tu propuesta en el ROI para la empresa, nunca en el aburrimiento personal.",
                "Evita lanzar ultimátums antes de tener claridad real sobre tus opciones externas."
              ]
            },
            {
              maxScore: 8,
              title: "Veredicto: SALIDA EXTERNA PLANIFICADA — Construye Colchón y Ejecuta Transición",
              summary: "El techo estructural, el desajuste cultural o el desgaste crónico indican que es momento de diseñar una salida ordenada desde una posición de fortaleza.",
              steps: [
                "Paso 1: Asegura tus 3 criterios innegociables y tu colchón financiero antes de iniciar entrevistas.",
                "Paso 2: Reenfoca tu CV y LinkedIn en resultados transferibles de P&L y operaciones.",
                "Paso 3: Activa canales de pares de alta confianza (incluido HoLI) para presentaciones cálidas."
              ],
              safety: [
                "Nunca dimitas impulsivamente sin un plan salvo riesgo inmediato para tu salud.",
                "Evalúa con rigor a futuros empleadores precisamente en los puntos de fricción que dejas atrás."
              ]
            }
          ]
        },
        {
          id: "offer",
          type: "checklist",
          tab: "Evaluador de Oferta",
          kicker: "04.3 / NEGOCIACIÓN Y DUE DILIGENCE",
          heading: "Checklist de Due Diligence de Oferta Ejecutiva y Mandato",
          intro: "Antes de firmar una oferta sénior, verifica que la autoridad real, los recursos y las métricas de éxito coincidan con el título sobre el papel.",
          checks: [
            "Clarificada la autoridad real de decisión (contratación, aprobación de presupuesto, proveedores, palancas de P&L).",
            "Confirmado el patrocinio ejecutivo y la alineación con pares clave (Finanzas, Ventas, Operaciones, Producto).",
            "Definidos por escrito los KPIs explícitos de éxito a 6 y 12 meses con el líder contratante.",
            "Auditada la madurez del equipo, vacantes críticas y deuda técnica u operativa heredada.",
            "Evaluada la estructura completa de compensación (fijo, realismo del variable, incentivos a largo plazo, cláusulas de salida)."
          ],
          steps: [
            "Paso 1: Pregunta al responsable: '¿Qué debe ser realidad dentro de 6 meses para considerar esta incorporación un éxito rotundo?'",
            "Paso 2: Habla con al menos 2 futuros pares para detectar fricciones ocultas antes de firmar.",
            "Paso 3: Negocia alcance, recursos y compensación como un único paquete integrado."
          ],
          safety: [
            "Nunca aceptes un cargo de transformación sin el mandato y el presupuesto necesarios para ejecutarla.",
            "Trata promesas vagas de bonus o el 'ya veremos los recursos más adelante' como señales de alerta críticas."
          ]
        }
      ]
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
    pillars: {
      auto: [
        {
          id: "hybrid",
          type: "checklist",
          tab: "IA vs. Excel/VBA Hybride",
          kicker: "01.1 / AUTOMATISATION & FLUX HYBRIDES",
          heading: "Checklist de Préparation : IA vs. Excel/VBA Hybride",
          intro: "Avant d'investir dans des licences IA, une infrastructure GPU ou des macros sur mesure, validez où s'arrête la logique déterministe et où commence la synthèse générative.",
          checks: [
            "Quantifié les heures manuelles hebdomadaires consacrées au reporting récurrent, à la mise en forme ou au nettoyage de données.",
            "Séparé les tâches déterministes (50 000+ lignes, calculs financiers stricts, gabarits PPT/Word exacts) de la synthèse cognitive.",
            "Calculé le TCO réel : crédits API/licences externes ou matériel/refroidissement/énergie interne face aux heures économisées vérifiées.",
            "Standardisé les schémas d'entrée afin qu'Excel/Power Query/VBA traitent les données sans correction manuelle.",
            "Défini des points de validation humaine obligatoires (human-in-the-loop) avant toute diffusion de rapport exécutif.",
            "Vérifié les règles de confidentialité et de conformité pour les données opérationnelles ou financières sensibles."
          ],
          steps: [
            "Étape 1 — Le Processus d'Abord : Supprimez les colonnes redondantes, validations inutiles et indicateurs morts avant d'automatiser.",
            "Étape 2 — Noyau Déterministe : Construisez des pipelines Excel/Power Query/VBA pour les calculs tabulaires lourds et formats stricts.",
            "Étape 3 — Couche IA : Connectez des agents IA pour résumer les écarts, rédiger les commentaires et signaler les anomalies.",
            "Étape 4 — Audit & Passage à l'Échelle : Mesurez le temps gagné (d'heures en minutes) et verrouillez le contrôle de version."
          ],
          safety: [
            "N'automatisez jamais un processus défaillant : vous ne ferez que produire des erreurs plus rapidement.",
            "Ne vous fiez jamais uniquement à l'IA probabiliste pour des réconciliations financières de 50 000+ lignes ou des modèles stricts.",
            "Ne téléversez jamais de données propriétaires, clients ou personnelles (PII) vers des outils IA publics non approuvés."
          ]
        },
        {
          id: "agentic",
          type: "quiz",
          tab: "Gen AI vs. Agentic AI",
          kicker: "01.2 / DIAGNOSTIC D'ARCHITECTURE",
          heading: "IA Générative vs. IA Agentique — De Quoi Avez-Vous Vraiment Besoin ?",
          intro: "Répondez à 5 questions opérationnelles pour déterminer si votre flux nécessite des règles déterministes, un copilote IA Générative ou un système IA Agentique multi-étapes.",
          questions: [
            {
              q: "1. Quel est le degré de prévisibilité des règles et étapes de ce flux ?",
              options: [
                { label: "100 % formules fixes, tableaux ou règles strictes de mise en forme", score: 0 },
                { label: "Entrées structurées, mais la sortie exige rédaction, synthèse ou résumé", score: 1 },
                { label: "Routage dynamique multi-étapes selon un contexte changeant et des exceptions", score: 2 }
              ]
            },
            {
              q: "2. Le système doit-il déclencher des actions dans des outils externes (ERP, CRM, Email, API) ?",
              options: [
                { label: "Non — tout reste dans des feuilles de calcul ou documents locaux", score: 0 },
                { label: "Non — un humain copie ou relit le texte ou l'analyse générée", score: 1 },
                { label: "Oui — il doit interroger des outils, mettre à jour des dossiers et enchaîner des actions", score: 2 }
              ]
            },
            {
              q: "3. Quelle est votre tolérance à la variation probabiliste dans le résultat final ?",
              options: [
                { label: "Zéro — les chiffres financiers ou réglementaires doivent être 100 % déterministes", score: 0 },
                { label: "Modérée — une relecture humaine corrige les nuances avant publication", score: 1 },
                { label: "Encadrée par des garde-fous — autonomie bornée avec vérification automatisée", score: 2 }
              ]
            },
            {
              q: "4. Combien de systèmes ou sources de données doivent être réconciliés par tâche ?",
              options: [
                { label: "1 à 2 exports CSV/Excel standardisés", score: 0 },
                { label: "2 à 3 documents, e-mails ou bases documentaires", score: 1 },
                { label: "4 systèmes ou plus nécessitant des recherches itératives et embranchements", score: 2 }
              ]
            },
            {
              q: "5. Quelle capacité de gouvernance votre équipe possède-t-elle actuellement ?",
              options: [
                { label: "Gestion basique des tableurs, aucun suivi d'API", score: 0 },
                { label: "Standards de prompts et validation humaine avant diffusion externe", score: 1 },
                { label: "Journaux d'audit, règles de repli, limites de débit et tests en sandbox", score: 2 }
              ]
            }
          ],
          verdicts: [
            {
              maxScore: 3,
              title: "Verdict : Automatisation Déterministe d'Abord (Excel / Power Query / VBA / Python)",
              summary: "Vous n'avez PAS besoin d'IA Agentique. Votre goulot d'étranglement réside dans le traitement structuré et la répétabilité : des scripts déterministes offrent 100 % de précision à coût marginal quasi nul.",
              steps: [
                "Étape 1 : Standardisez les colonnes d'entrée et supprimez les copier-coller manuels.",
                "Étape 2 : Automatisez calculs et mises en page via Power Query, VBA ou des scripts déterministes.",
                "Étape 3 : Ajoutez un prompt léger d'IA Générative uniquement sur des chiffres déjà vérifiés."
              ],
              safety: [
                "Évitez de payer des agents IA autonomes pour des calculs qu'Excel ou SQL résout en 2 secondes.",
                "Verrouillez les schémas de modèles afin qu'un changement de colonne ne casse pas silencieusement vos macros."
              ]
            },
            {
              maxScore: 7,
              title: "Verdict : Noyau Hybride + Copilote IA Générative (Human-in-the-Loop)",
              summary: "Vous avez besoin d'IA Générative couplée à des données structurées — PAS d'agents totalement autonomes. Gardez le déterminisme pour les chiffres et l'IA pour la synthèse.",
              steps: [
                "Étape 1 : Conservez tous les calculs de KPI dans des tableaux déterministes ou vues BI.",
                "Étape 2 : Injectez des métriques propres dans des prompts structurés pour les commentaires exécutifs.",
                "Étape 3 : Maintenez une validation humaine obligatoire avant toute diffusion externe."
              ],
              safety: [
                "Ne laissez jamais l'IA Générative inventer ou recalculer des totaux financiers bruts.",
                "Supprimez les données personnelles (PII) et identifiants confidentiels avant tout envoi vers des modèles externes."
              ]
            },
            {
              maxScore: 10,
              title: "Verdict : IA Agentique Bornée (Orchestration Multi-Étapes + Garde-Fous)",
              summary: "Votre flux justifie l'IA Agentique : il couvre plusieurs outils, des décisions dynamiques et des recherches itératives, sous réserve de portes d'approbation strictes.",
              steps: [
                "Étape 1 : Définissez des permissions explicites par outil (lecture seule d'abord ; écriture soumise à validation).",
                "Étape 2 : Intégrez des contrôles déterministes entre les étapes pour stopper les hallucinations en chaîne.",
                "Étape 3 : Déployez sur un flux unique pendant 30 jours en mesurant les exceptions et le TCO API/tokens."
              ],
              safety: [
                "N'accordez jamais de droits illimités d'écriture, suppression ou envoi sans seuil d'approbation humaine.",
                "Fixez des plafonds stricts de budget tokens/API et de boucles pour éviter tout blocage ou dérive."
              ]
            }
          ]
        },
        {
          id: "tco",
          type: "quiz",
          tab: "Audit TCO & ROI",
          kicker: "01.3 / AUDIT FINANCIER & INFRASTRUCTURE",
          heading: "Vérification Réelle TCO & ROI IA — Lancer, Piloter ou Stopper ?",
          intro: "Évaluez si une initiative IA génère une valeur opérationnelle nette réelle une fois intégrés licences, maintenance et risques.",
          questions: [
            {
              q: "1. Combien d'heures hebdomadaires vérifiées cette automatisation fera-t-elle gagner à l'équipe ?",
              options: [
                { label: "Moins de 3 heures/semaine (confort ponctuel)", score: 0 },
                { label: "De 3 à 12 heures/semaine de travail opérationnel récurrent", score: 1 },
                { label: "15+ heures/semaine ou suppression d'un goulot critique de revenus/SLA", score: 2 }
              ]
            },
            {
              q: "2. Quelle est l'empreinte complète d'infrastructure et de licences ?",
              options: [
                { label: "Licences entreprise coûteuses par utilisateur ou matériel GPU/refroidissement local dédié", score: 0 },
                { label: "API à l'usage ou licences existantes avec faible surcoût", score: 1 },
                { label: "Coût marginal quasi nul via serverless/edge workers ou stack existante", score: 2 }
              ]
            },
            {
              q: "3. Quel est le niveau de propreté et d'accessibilité des données aujourd'hui ?",
              options: [
                { label: "Dispersées dans des PDF, scans non indexés et fichiers contradictoires", score: 0 },
                { label: "Globalement structurées, nécessitant un nettoyage modéré avant intégration", score: 1 },
                { label: "Propres, structurées et accessibles via exports standards ou API", score: 2 }
              ]
            },
            {
              q: "4. Qui assure la maintenance lorsque prompts, schémas ou règles métier évoluent ?",
              options: [
                { label: "Aucun propriétaire désigné — repose sur le temps libre d'un passionné", score: 0 },
                { label: "Responsabilité partagée de l'équipe avec procédures (SOP) documentées", score: 1 },
                { label: "Propriétaire opérationnel clair + contrôle de version + procédure de repli", score: 2 }
              ]
            }
          ],
          verdicts: [
            {
              maxScore: 3,
              title: "Verdict : STOPPER & SIMPLIFIER — Corrigez Processus et Qualité des Données d'Abord",
              summary: "À ce stade, le TCO et la maintenance dépassent les gains attendus. Nettoyez les schémas de données et supprimez les étapes redondantes avant d'acheter des outils IA.",
              steps: [
                "Étape 1 : Cartographiez le flux actuel et supprimez 30 % des étapes de reporting sans valeur ajoutée.",
                "Étape 2 : Consolidez les sources d'entrée dans une référence unique et propre.",
                "Étape 3 : Réévaluez le ROI dans 60 jours après vérification des heures de référence et des données."
              ],
              safety: [
                "N'achetez pas de licences annuelles par poste avant d'avoir prouvé l'adoption en formule gratuite ou à l'usage.",
                "Méfiez-vous des coûts cachés de matériel, refroidissement et maintenance sur les déploiements locaux."
              ]
            },
            {
              maxScore: 5,
              title: "Verdict : PILOTE CONTRÔLÉ DE 30 JOURS — Prouvez le Gain Net d'Heures",
              summary: "Cas d'usage prometteur avec friction modérée. Lancez un pilote cadré de 30 jours avec des KPI de référence avant un déploiement généralisé.",
              steps: [
                "Étape 1 : Mesurez le temps de référence exact et le taux d'erreur durant la Semaine 1.",
                "Étape 2 : Testez le flux assisté par IA avec 2 à 3 utilisateurs clés en Semaines 2–3.",
                "Étape 3 : Déployez uniquement si le gain net dépasse d'au moins 3x le temps de mise en place et de relecture."
              ],
              safety: [
                "Mesurez honnêtement le temps de correction : si corriger l'IA prend autant de temps que le travail manuel, pivotez.",
                "Documentez les SOP durant le pilote afin que le flux survive aux mouvements d'équipe."
              ]
            },
            {
              maxScore: 8,
              title: "Verdict : FEU VERT EXÉCUTION — Architecture à Haut ROI",
              summary: "Équation économique solide, données propres et gouvernance claire. Déployez immédiatement et verrouillez les indicateurs de suivi.",
              steps: [
                "Étape 1 : Mettez en production avec validation stricte des entrées et alertes d'erreur.",
                "Étape 2 : Formez l'équipe à l'aide d'un guide d'une page et de prompts standardisés.",
                "Étape 3 : Révisez le TCO chaque trimestre et réallouez les heures gagnées vers des missions à plus forte marge."
              ],
              safety: [
                "Conservez une procédure manuelle de secours documentée en cas d'indisponibilité d'une API externe.",
                "Auditez mensuellement la précision des sorties pour éviter toute dérive silencieuse."
              ]
            }
          ]
        }
      ],
      holi: [
        {
          id: "sprint",
          type: "checklist",
          tab: "Sprint Visibilité & Réseau",
          kicker: "02.1 / ÉCOSYSTÈME HUMANS OF LINKED IN (HoLI)",
          heading: "Sprint Visibilité, Réseau & Opportunités",
          intro: "Développez une visibilité de confiance au sein de l'écosystème Humans of Linked In afin que les opportunités vous trouvent avant d'arriver sur les portails saturés.",
          checks: [
            "Reformulé votre titre et résumé autour de résultats business mesurables plutôt que d'intitulés internes.",
            "Abonné à la newsletter Humans of Linked In (HoLI) pour maîtriser les cadres pratiques de transition.",
            "Rejoint HoLI Networking et présenté votre domaine d'expertise ainsi que votre proposition de valeur.",
            "Activé les alertes dans HoLI Jobs et partagé votre périmètre cible dans HoLI Candidates (si en transition).",
            "Envoyé 3 notes de connexion personnalisées sans argumentaire commercial à des pairs ou dirigeants cette semaine.",
            "Publié un commentaire réfléchi sur le post d'un pair plutôt que de faire défiler passivement."
          ],
          steps: [
            "Étape 1 — Clarifier le Signal : Énoncez clairement quels problèmes vous résolvez et sur quels marchés.",
            "Étape 2 — Rejoindre les Espaces : Intégrez HoLI Networking, HoLI Jobs et HoLI Candidates pour échanger avec des pairs actifs.",
            "Étape 3 — Donner Avant de Demander : Partagez d'abord des signaux de marché, mises en relation ou retours constructifs.",
            "Étape 4 — Convertir en Dialogue : Transformez les échanges pertinents en courtes discussions de 15 minutes entre pairs."
          ],
          safety: [
            "N'attendez pas une rupture professionnelle urgente pour bâtir votre réseau de confiance.",
            "Évitez les messages génériques copiés-collés ou l'envoi d'un CV dès le premier message.",
            "Protégez votre crédibilité : ne recommandez que des professionnels dont vous connaissez réellement la valeur."
          ]
        },
        {
          id: "signal",
          type: "checklist",
          tab: "Audit Signal du Profil",
          kicker: "02.2 / POSITIONNEMENT EXÉCUTIF",
          heading: "Audit de Profil LinkedIn : Signal vs. Bruit",
          intro: "Les décideurs parcourent un profil en moins de 10 secondes. Vérifiez si votre profil projette un impact commercial/opérationnel clair ou du bruit interne.",
          checks: [
            "Le titre précise votre domaine, votre échelle et votre valeur métier — sans mots creux comme 'passionné' ou 'visionnaire'.",
            "La section Infos s'ouvre sur une thèse exécutive de 3 lignes appuyée par 3 à 4 résultats chiffrés.",
            "Les points d'expérience mettent en avant les résultats (revenus, économies, rapidité, échelle) plutôt que les tâches.",
            "La sélection présente des preuves tangibles : articles, cadres méthodologiques, interventions ou études de cas.",
            "Les compétences et recommandations correspondent à votre prochain rôle cible plutôt qu'à des tâches d'il y a 10 ans."
          ],
          steps: [
            "Étape 1 : Supprimez les acronymes internes d'entreprise incompréhensibles pour des recruteurs externes.",
            "Étape 2 : Quantifiez le périmètre (budget, effectifs, pays, chiffre d'affaires, gains SLA) sur chaque poste clé.",
            "Étape 3 : Demandez à 2 pairs de confiance de lire votre titre et de résumer votre valeur en une phrase."
          ],
          safety: [
            "Ne divulguez jamais de données financières confidentielles, noms de clients ou KPI propriétaires.",
            "Évitez la posture d'urgence sur 'Open to Work' : ancrez votre discours dans vos capacités et votre disponibilité."
          ]
        },
        {
          id: "outreach",
          type: "quiz",
          tab: "Sélecteur Canal HoLI",
          kicker: "02.3 / STRATÉGIE DE RÉSEAU",
          heading: "Quel Canal HoLI et Quelle Cadence d'Approche Correspondent à Votre Objectif ?",
          intro: "Identifiez la combinaison la plus efficace entre les espaces Humans of Linked In et vos actions hebdomadaires selon votre objectif actuel.",
          questions: [
            {
              q: "1. Quel est votre objectif prioritaire sur les 60 prochains jours ?",
              options: [
                { label: "Élargir mon réseau de pairs et ma veille marché tout en restant en poste", score: 0 },
                { label: "Explorer du conseil stratégique, des partenariats B2B ou des opportunités ciblées", score: 1 },
                { label: "Transition professionnelle active — décrocher rapidement le bon poste", score: 2 }
              ]
            },
            {
              q: "2. Quel temps hebdomadaire pouvez-vous consacrer à un réseau de confiance ?",
              options: [
                { label: "30 à 45 minutes/semaine (points de contact réguliers)", score: 0 },
                { label: "1,5 à 2 heures/semaine (approche ciblée + interactions de qualité)", score: 1 },
                { label: "4+ heures/semaine (sprint quotidien structuré sur les canaux de pairs)", score: 2 }
              ]
            },
            {
              q: "3. Quel est votre principal atout pour engager une conversation entre pairs ?",
              options: [
                { label: "Partager des observations terrain concrètes et des tendances marché", score: 0 },
                { label: "Mettre des personnes en relation et apporter un regard opérationnel/commercial franc", score: 1 },
                { label: "Un bilan chiffré clair, prêt pour une prise de poste immédiate", score: 2 }
              ]
            }
          ],
          verdicts: [
            {
              maxScore: 2,
              title: "Stratégie : Visibilité Cumulative (HoLI Newsletter + HoLI Networking)",
              summary: "Restez visible sans épuisement : misez sur le partage régulier de valeur et des échanges authentiques bien avant d'avoir besoin d'aide.",
              steps: [
                "Étape 1 : Abonnez-vous à la Newsletter HoLI et publiez 2 commentaires de fond par semaine.",
                "Étape 2 : Partagez une analyse opérationnelle concise toutes les 2 semaines dans HoLI Networking.",
                "Étape 3 : Organisez 2 échanges informels de 15 minutes par mois avec des pairs du secteur."
              ],
              safety: [
                "La régularité bat l'intensité : ne disparaissez pas 6 mois pour revenir uniquement en recherche d'emploi.",
                "Notez les points clés de chaque discussion pour personnaliser vos suivis."
              ]
            },
            {
              maxScore: 4,
              title: "Stratégie : Dialogue Ciblé avec les Décideurs (HoLI Networking + Introductions Qualifiées)",
              summary: "Privilégiez des échanges de haut niveau avec des dirigeants confrontés à des défis que vous avez déjà résolus.",
              steps: [
                "Étape 1 : Identifiez 15 organisations ou dirigeants faisant face à des enjeux de croissance ou transformation.",
                "Étape 2 : Réagissez d'abord à leurs idées, puis envoyez un message court de 3 phrases avec contexte.",
                "Étape 3 : Utilisez HoLI Networking pour solliciter des mises en relation chaleureuses plutôt que des candidatures froides."
              ],
              safety: [
                "Ne vendez jamais vos services et ne joignez pas de CV dans la demande de connexion.",
                "Commencez toujours par une observation précise sur leur marché ou leur enjeu opérationnel."
              ]
            },
            {
              maxScore: 6,
              title: "Stratégie : Sprint Global de Transition (HoLI Candidates + HoLI Jobs + Networking)",
              summary: "Activez simultanément les trois espaces HoLI pour que recruteurs, décideurs et pairs identifient rapidement votre profil.",
              steps: [
                "Étape 1 : Publiez une présentation claire et orientée résultats dans HoLI Candidates.",
                "Étape 2 : Consultez HoLI Jobs chaque jour et écrivez directement à l'auteur avec 3 preuves d'impact.",
                "Étape 3 : Menez 5 échanges hebdomadaires via HoLI Networking pour accéder au marché caché."
              ],
              safety: [
                "Évitez l'envoi massif sur les portails : 80 % de votre énergie doit aller vers les canaux humains directs.",
                "Adaptez vos 3 preuves d'impact aux enjeux spécifiques de P&L ou d'opérations de chaque interlocuteur."
              ]
            }
          ]
        }
      ],
      ment: [
        {
          id: "scope",
          type: "checklist",
          tab: "Leadership & Exécution",
          kicker: "03.1 / MENTORAT STRATÉGIQUE & OPÉRATIONNEL",
          heading: "Playbook d'Envergure Managériale et d'Accélération d'Exécution",
          intro: "Préparez des sessions de mentorat à fort impact axées sur le passage à l'échelle des équipes, la maîtrise du P&L et la complexité multi-pays.",
          checks: [
            "Défini un objectif concret de leadership ou d'opérations à atteindre sous 90 jours.",
            "Cartographié les parties prenantes clés (Finance, Ventes, Opérations, RH) et leurs leviers principaux.",
            "Identifié le principal goulot d'étranglement ralentissant l'exécution ou l'atteinte des objectifs.",
            "Rassemblé les KPI de référence (conversion, délais, coût unitaire, attrition) avant de solliciter un avis.",
            "Planifié un rythme de revue régulier pour tester les recommandations et mesurer l'impact réel."
          ],
          steps: [
            "Étape 1 — Diagnostiquer par les Faits : Apportez des données et métriques de base, pas seulement des symptômes.",
            "Étape 2 — Adapter les Modèles : Ajustez les rituels opérationnels éprouvés à la maturité de votre équipe.",
            "Étape 3 — Exécuter Vite : Lancez un pilote de 30 jours sur une équipe ou région avant de généraliser.",
            "Étape 4 — Calibrer : Analysez les résultats, affinez les KPI et documentez le processus reproductible."
          ],
          safety: [
            "Un mentor partage son expérience et sa lecture des schémas : ne sous-traitez jamais votre propre jugement.",
            "Évitez de copier des cadres sans les adapter à la culture locale et à la maturité de l'organisation.",
            "Ne surchargez pas l'équipe avec 15 nouveaux KPI : concentrez-vous sur les 3 à 4 leviers décisifs."
          ]
        },
        {
          id: "delegation",
          type: "quiz",
          tab: "Délégation vs. Goulot",
          kicker: "03.2 / DIAGNOSTIC DE PASSAGE À L'ÉCHELLE",
          heading: "Développez-Vous l'Autonomie ou Êtes-Vous le Goulot d'Étranglement ?",
          intro: "Évaluez comment les décisions, escalades et responsabilités circulent actuellement au sein de votre équipe.",
          questions: [
            {
              q: "1. Que se passe-t-il lorsqu'une exception opérationnelle courante survient en votre absence ?",
              options: [
                { label: "L'équipe attend ma validation ou escalade immédiatement le sujet", score: 0 },
                { label: "Les relais seniors résolvent 60 à 70 % des cas et escaladent les cas limites", score: 1 },
                { label: "Des règles claires permettent aux responsables de résoudre 90 %+ en autonomie", score: 2 }
              ]
            },
            {
              q: "2. Comment pilotez-vous la performance lors des points opérationnels hebdomadaires ?",
              options: [
                { label: "Nous passons en revue ligne par ligne chaque tâche et activité", score: 0 },
                { label: "Nous analysons les tableaux de bord, mais j'interviens souvent dans l'exécution", score: 1 },
                { label: "Nous analysons les écarts sur 3 à 5 KPI de résultat et levons les blocages", score: 2 }
              ]
            },
            {
              q: "3. Lorsque vous déléguez un nouveau projet, que transmettez-vous exactement ?",
              options: [
                { label: "Une liste détaillée étape par étape de la manière dont je le ferais", score: 0 },
                { label: "L'objectif visé assorti de points de contrôle intermédiaires fréquents", score: 1 },
                { label: "Un KPI de résultat clair, des limites budget/risque et la pleine responsabilité", score: 2 }
              ]
            },
            {
              q: "4. Quelle part de votre semaine est consacrée à la stratégie face à la gestion d'urgences ?",
              options: [
                { label: "Plus de 70 % d'urgences et d'approbations quotidiennes", score: 0 },
                { label: "Environ 50/50 entre gestion des urgences et anticipation", score: 1 },
                { label: "60 %+ dédiés à la stratégie, aux talents et à l'alignement transverse", score: 2 }
              ]
            }
          ],
          verdicts: [
            {
              maxScore: 3,
              title: "Verdict : Goulot d'Étranglement Critique — Passez d'Opérateur à Architecte",
              summary: "Votre équipe dépend de vous comme point de passage obligé. Continuer à croître vous épuisera tant que vous n'aurez pas codifié les seuils de décision.",
              steps: [
                "Étape 1 : Listez les 10 validations récurrentes sur votre bureau et déléguez-en 7 avec des seuils clairs.",
                "Étape 2 : Remplacez les réunions de suivi par un tableau d'écarts KPI d'une page chaque semaine.",
                "Étape 3 : Demandez à vos relais d'apporter 2 solutions proposées — jamais un problème brut — en 1:1."
              ],
              safety: [
                "Acceptez une phase d'apprentissage temporaire sans reprendre les dossiers prématurément.",
                "Distinguez les vrais risques financiers ou de conformité des simples préférences de style."
              ]
            },
            {
              maxScore: 6,
              title: "Verdict : Leader en Transition — Renforcez les Garde-Fous et la Cadence",
              summary: "Vos bases de délégation sont solides, mais les escalades complexes vous ramènent encore trop souvent dans l'opérationnel quotidien.",
              steps: [
                "Étape 1 : Formalisez des critères précis d'escalade (seuils de coût, SLA, impact client).",
                "Étape 2 : Connectez vos responsables entre fonctions pour résoudre les frictions horizontalement.",
                "Étape 3 : Protégez deux créneaux hebdomadaires de 90 minutes pour la réflexion stratégique."
              ],
              safety: [
                "Évitez d'empiler des couches de reporting : simplifiez les indicateurs pour préserver la clarté.",
                "Auditez les escalades récurrentes chaque mois : toute répétition révèle une procédure manquante."
              ]
            },
            {
              maxScore: 8,
              title: "Verdict : Leader Opérationnel Scalable — Prêt pour un Périmètre Multi-Équipes",
              summary: "Votre rythme opérationnel favorise l'exécution autonome tout en gardant les risques et écarts de performance sous contrôle.",
              steps: [
                "Étape 1 : Codifiez votre cadence managériale dans un guide reproductible pour les nouveaux managers.",
                "Étape 2 : Concentrez votre mentorat sur la montée en puissance de votre ligne managériale.",
                "Étape 3 : Déployez des initiatives transverses multi-pays ou multi-P&L."
              ],
              safety: [
                "Restez suffisamment proche du terrain et des clients pour que les tableaux de bord ne masquent pas la réalité.",
                "Testez régulièrement vos hypothèses lors de l'ouverture de nouveaux marchés."
              ]
            }
          ]
        },
        {
          id: "days90",
          type: "checklist",
          tab: "Playbook 90 Jours",
          kicker: "03.3 / PRISE DE POSTE & REDRESSEMENT",
          heading: "Checklist de Prise de Poste Exécutive sur 90 Jours",
          intro: "Structurez vos 90 premiers jours dans un nouveau rôle ou périmètre élargi pour bâtir la confiance, diagnostiquer le réel et livrer des gains rapides.",
          checks: [
            "Jours 1–15 : Réalisé des entretiens individuels d'écoute avec vos équipes, pairs, Finance et clients clés.",
            "Jours 15–30 : Audité les vrais moteurs du P&L, la santé du pipeline et les blocages face aux présentations.",
            "Jours 30–45 : Validé avec votre sponsor/DG les 3 priorités mesurables pour les Jours 45–90.",
            "Jours 45–60 : Lancé 1 à 2 victoires rapides visibles levant des frictions concrètes sur le terrain.",
            "Jours 60–90 : Instauré un rythme opérationnel hebdomadaire/mensuel durable et verrouillé les KPI d'équipe."
          ],
          steps: [
            "Étape 1 (Jours 1–30) : Écoutez, cartographiez les jeux d'acteurs et vérifiez les chiffres avant de réorganiser.",
            "Étape 2 (Jours 31–60) : Éliminez un goulot visible pour asseoir votre crédibilité auprès du terrain et de la direction.",
            "Étape 3 (Jours 61–90) : Présentez une feuille de route à 6 mois étayée par des résultats pilotes et les besoins associés."
          ],
          safety: [
            "Ne critiquez jamais les décisions passées ni vos prédécesseurs : diagnostiquez les systèmes et regardez devant.",
            "Évitez toute réorganisation brutale dès le Mois 1 avant d'avoir compris les dépendances cachées."
          ]
        }
      ],
      coach: [
        {
          id: "shift",
          type: "checklist",
          tab: "Pivot & Safety Net",
          kicker: "04.1 / COACHING DE CARRIÈRE & PERFORMANCE",
          heading: "Checklist de Transition de Carrière & Safety Net Décisionnel",
          intro: "Que vous soyez contributeur individuel ou dirigeant confirmé, utilisez ce diagnostic avant toute décision de carrière irréversible.",
          checks: [
            "Distingué une fatigue passagère liée à la charge de travail d'un désalignement structurel avec votre poste.",
            "Listé vos 5 compétences transférables majeures appuyées par des preuves chiffrées (revenus, économies, rapidité, échelle).",
            "Validé vos hypothèses sur le secteur ou rôle visé via au moins 3 échanges exploratoires avec des pairs.",
            "Calculé votre autonomie financière et votre horizon temps pour une transition réfléchie sans précipitation.",
            "Défini 3 critères non négociables (périmètre, autonomie, culture, rémunération) pour votre prochaine étape."
          ],
          steps: [
            "Étape 1 — Pause & Diagnostic : Évaluez votre énergie et les causes profondes de friction avant de refaire votre CV.",
            "Étape 2 — Traduire votre Maîtrise : Supprimez le jargon interne et exprimez votre valeur en langage business universel.",
            "Étape 3 — Tester le Marché : Menez des échanges exploratoires sans enjeu avant de vous fixer sur une seule piste.",
            "Étape 4 — Agir avec Précision : Concentrez votre énergie sur les canaux de confiance plutôt que sur les candidatures de masse."
          ],
          safety: [
            "Ne prenez jamais de décision définitive de départ au pic d'un épuisement aigu : récupérez d'abord du recul.",
            "Ne confondez pas changer d'employeur et résoudre un désalignement fonctionnel si le poste reste identique.",
            "Tenez un journal de décision structuré afin que la pression immédiate ne sacrifie pas vos critères essentiels."
          ]
        },
        {
          id: "matrix",
          type: "quiz",
          tab: "Matrice : Rester, Pivoter ou Partir",
          kicker: "04.2 / DIAGNOSTIC STRATÉGIQUE DE CARRIÈRE",
          heading: "Rester et Optimiser, Pivoter en Interne ou Partir vers l'Externe ?",
          intro: "Évaluez les 4 moteurs structurels de votre dynamique professionnelle pour poser un choix lucide et dépassionné.",
          questions: [
            {
              q: "1. Quelle est l'inclinaison de votre courbe d'apprentissage et de montée en compétences ?",
              options: [
                { label: "Plate depuis 12+ mois — répétition des mêmes sujets sans nouveau périmètre", score: 2 },
                { label: "Modérée — apprentissage ponctuel, mais progression globale ralentie", score: 1 },
                { label: "Forte — acquisition active de compétences clés et d'envergure managériale", score: 0 }
              ]
            },
            {
              q: "2. Quel est votre alignement en valeurs et mode de fonctionnement avec la direction ?",
              options: [
                { label: "Friction profonde sur l'éthique, la confiance ou la culture opérationnelle", score: 2 },
                { label: "Mitigé — l'équipe proche est solide, mais le cap global manque de clarté", score: 1 },
                { label: "Aligné — confiance mutuelle et soutien exécutif constructif", score: 0 }
              ]
            },
            {
              q: "3. Existe-t-il une perspective réaliste d'évolution de périmètre ou rémunération sous 6 mois ?",
              options: [
                { label: "Non — plafond structurel ou gel des promotions bloquant toute évolution", score: 2 },
                { label: "Possible — nécessite de porter un nouveau mandat transverse", score: 1 },
                { label: "Oui — prochaine étape déjà identifiée ou en discussion active", score: 0 }
              ]
            },
            {
              q: "4. Quel est l'impact de votre poste actuel sur votre énergie durable et votre santé ?",
              options: [
                { label: "Épuisement chronique que les week-ends et congés ne suffisent plus à réparer", score: 2 },
                { label: "Pics ponctuels de tension, gérables avec de meilleures limites", score: 1 },
                { label: "Intensité soutenable portée par une forte motivation intrinsèque", score: 0 }
              ]
            }
          ],
          verdicts: [
            {
              maxScore: 2,
              title: "Verdict : RESTER & CAPITALISER — Maximisez Votre Tremplin Actuel",
              summary: "Votre poste actuel offre encore apprentissage, confiance et potentiel. Renforcez votre visibilité et négociez des projets à plus fort levier.",
              steps: [
                "Étape 1 : Identifiez une initiative transverse à forte visibilité à piloter ce trimestre.",
                "Étape 2 : Documentez chaque mois vos résultats chiffrés pour appuyer vos revues annuelles.",
                "Étape 3 : Entretenez votre réseau externe sans précipiter un départ inutile."
              ],
              safety: [
                "Ne quittez pas un environnement de haute confiance pour un gain salarial mineur à court terme.",
                "Préservez vos limites afin que la haute performance ne dérive pas en surcharge silencieuse."
              ]
            },
            {
              maxScore: 5,
              title: "Verdict : NÉGOCIER UN PIVOT INTERNE — Redessinez Votre Rôle Avant de Partir",
              summary: "Vous disposez d'un capital interne précieux. Avant de repartir de zéro à l'extérieur, proposez une évolution de mandat ou une mobilité latérale.",
              steps: [
                "Étape 1 : Rédigez une note d'une page justifiant le ROI d'un repositionnement ou projet transverse.",
                "Étape 2 : Testez l'ouverture de votre sponsor tout en menant 3 échanges discrets sur le marché.",
                "Étape 3 : Fixez un jalon à 90 jours : sans avancée interne, activez la recherche externe."
              ],
              safety: [
                "Fondez votre proposition sur le ROI pour l'entreprise, jamais sur la lassitude personnelle.",
                "Évitez tout ultimatum avant d'avoir une vision claire de vos options externes."
              ]
            },
            {
              maxScore: 8,
              title: "Verdict : DÉPART EXTERNE PLANIFIÉ — Sécurisez Vos Ressources et Transitionnez",
              summary: "Plafond structurel, désalignement culturel ou usure chronique indiquent qu'il est temps d'orchestrer un départ préparé depuis une position solide.",
              steps: [
                "Étape 1 : Verrouillez vos 3 critères non négociables et votre matelas financier avant les entretiens.",
                "Étape 2 : Recadrez votre CV et profil LinkedIn autour de résultats transférables de P&L et d'opérations.",
                "Étape 3 : Activez les canaux de pairs de confiance (dont HoLI) pour des mises en relation ciblées."
              ],
              safety: [
                "Ne démissionnez jamais sur un coup de tête sans plan, sauf danger immédiat pour votre santé.",
                "Évaluez rigoureusement vos futurs employeurs sur les points de friction précis que vous quittez."
              ]
            }
          ]
        },
        {
          id: "offer",
          type: "checklist",
          tab: "Évaluateur d'Offre",
          kicker: "04.3 / NÉGOCIATION & DUE DILIGENCE",
          heading: "Checklist de Due Diligence d'Offre Exécutive et de Mandat",
          intro: "Avant de signer une offre de direction, vérifiez que l'autorité réelle, les moyens et les critères de succès correspondent au titre annoncé.",
          checks: [
            "Clarifié le périmètre exact de décision (recrutement, validation budgétaire, fournisseurs, leviers P&L).",
            "Confirmé le soutien exécutif et l'alignement avec les pairs clés (Finance, Ventes, Opérations, Produit).",
            "Défini par écrit les KPI explicites de réussite à 6 et 12 mois avec le dirigeant recruteur.",
            "Audité la maturité de l'équipe, les postes vacants et la dette technique ou opérationnelle héritée.",
            "Évalué la rémunération globale (fixe, réalisme du variable, intéressement long terme, clauses de sortie)."
          ],
          steps: [
            "Étape 1 : Demandez au recruteur : « Qu'est-ce qui devra être vrai dans 6 mois pour que ce recrutement soit un succès total ? »",
            "Étape 2 : Échangez avec au moins 2 futurs pairs pour repérer les frictions cachées avant de signer.",
            "Étape 3 : Négociez périmètre, moyens et rémunération comme un ensemble cohérent."
          ],
          safety: [
            "N'acceptez jamais un poste de redressement sans le mandat ni le budget nécessaires pour agir.",
            "Considérez les promesses vagues de bonus ou le « on verra les moyens plus tard » comme des signaux d'alerte majeurs."
          ]
        }
      ]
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
    pillars: {
      auto: [
        {
          id: "hybrid",
          type: "checklist",
          tab: "IA vs. Excel/VBA Ibrido",
          kicker: "01.1 / AUTOMAZIONE E FLUSSI IBRIDI",
          heading: "Checklist di Prontezza: IA vs. Excel/VBA Ibrido",
          intro: "Prima di investire in licenze IA, infrastruttura GPU o macro personalizzate, verifica dove finisce la logica deterministica e dove inizia la sintesi generativa.",
          checks: [
            "Quantificate le ore manuali settimanali dedicate a reportistica ricorrente, formattazione o pulizia dati.",
            "Separate le attività deterministiche (oltre 50.000 righe, calcoli finanziari rigorosi, layout PPT/Word esatti) dalla sintesi cognitiva.",
            "Calcolato il TCO reale: crediti API/licenze esterne o hardware/raffreddamento/energia interna rispetto alle ore risparmiate verificate.",
            "Standardizzati gli schemi di input affinché Excel/Power Query/VBA elaborino i dati senza correzioni manuali.",
            "Definiti punti di verifica umana obbligatori (human-in-the-loop) prima di distribuire qualsiasi report direzionale.",
            "Verificati i confini di privacy e conformità per dati operativi o finanziari riservati."
          ],
          steps: [
            "Passo 1 — Prima il Processo: Elimina colonne ridondanti, approvazioni superflue e metriche inutili prima di automatizzare.",
            "Passo 2 — Nucleo Deterministico: Costruisci pipeline Excel/Power Query/VBA per calcoli tabellari pesanti e layout rigorosi.",
            "Passo 3 — Livello IA: Collega agenti IA per sintetizzare scostamenti, redigere commenti e segnalare anomalie operative.",
            "Passo 4 — Audit e Scala: Misura il tempo risparmiato (da ore a minuti) e blocca il controllo di versione."
          ],
          safety: [
            "Non automatizzare mai un processo difettoso: genererai solo errori a velocità maggiore.",
            "Non affidarti mai solo all'IA probabilistica per riconciliazioni finanziarie da oltre 50.000 righe o template aziendali rigidi.",
            "Non caricare mai dati proprietari, di clienti o personali (PII) su endpoint pubblici di IA non approvati."
          ]
        },
        {
          id: "agentic",
          type: "quiz",
          tab: "Gen AI vs. Agentic AI",
          kicker: "01.2 / DIAGNOSTICA DI ARCHITETTURA",
          heading: "IA Generativa vs. IA Agentica — Di Cosa Hai Davvero Bisogno?",
          intro: "Rispondi a 5 domande operative per capire se il tuo flusso richiede regole deterministiche, un copilota di IA Generativa o un sistema di IA Agentica multi-step.",
          questions: [
            {
              q: "1. Quanto sono prevedibili le regole e i passaggi di questo flusso di lavoro?",
              options: [
                { label: "100% formule fisse, tabelle o regole rigide di formattazione", score: 0 },
                { label: "Input strutturati, ma l'output richiede stesura, sintesi o riepilogo", score: 1 },
                { label: "Instradamento dinamico multi-step in base a contesto variabile ed eccezioni", score: 2 }
              ]
            },
            {
              q: "2. Il sistema deve attivare azioni su strumenti esterni (ERP, CRM, Email, API)?",
              options: [
                { label: "No — tutto resta all'interno di fogli di calcolo o documenti locali", score: 0 },
                { label: "No — una persona copia o rivede il testo o l'analisi generata", score: 1 },
                { label: "Sì — deve interrogare sistemi, aggiornare record e concatenare azioni automaticamente", score: 2 }
              ]
            },
            {
              q: "3. Qual è la tua tolleranza alla variazione probabilistica nell'output finale?",
              options: [
                { label: "Zero — i numeri finanziari o normativi devono essere 100% deterministici", score: 0 },
                { label: "Moderata — la revisione umana corregge le sfumature prima della pubblicazione", score: 1 },
                { label: "Gestita con guardrail — autonomia delimitata con verifica automatizzata", score: 2 }
              ]
            },
            {
              q: "4. Quanti sistemi o fonti dati devono essere riconciliati per ogni attività?",
              options: [
                { label: "1–2 esportazioni CSV/Excel standardizzate", score: 0 },
                { label: "2–3 documenti, email o fonti documentali", score: 1 },
                { label: "4 o più sistemi attivi che richiedono ricerche iterative e diramazioni decisionali", score: 2 }
              ]
            },
            {
              q: "5. Quale capacità di governance ha attualmente il tuo team?",
              options: [
                { label: "Gestione base dei fogli di calcolo, nessun monitoraggio API", score: 0 },
                { label: "Standard di prompt e revisione umana prima dell'uso esterno", score: 1 },
                { label: "Log di audit, regole di fallback, limiti di frequenza e test in sandbox", score: 2 }
              ]
            }
          ],
          verdicts: [
            {
              maxScore: 3,
              title: "Verdetto: Prima Automazione Deterministica (Excel / Power Query / VBA / Python)",
              summary: "NON hai bisogno di IA Agentica. Il tuo collo di bottiglia è l'elaborazione strutturata e la ripetibilità: gli script deterministici garantiscono precisione al 100% a costo marginale quasi zero.",
              steps: [
                "Passo 1: Standardizza le colonne di input ed elimina i passaggi manuali di copia-incolla.",
                "Passo 2: Automatizza calcoli e formattazione tramite Power Query, VBA o script deterministici.",
                "Passo 3: Aggiungi un prompt leggero di IA Generativa solo sopra numeri già verificati."
              ],
              safety: [
                "Evita di pagare agenti IA autonomi per calcoli che Excel o SQL risolvono in 2 secondi.",
                "Blocca gli schemi dei template affinché modifiche alle colonne non interrompano silenziosamente le macro."
              ]
            },
            {
              maxScore: 7,
              title: "Verdetto: Nucleo Ibrido + Copilota di IA Generativa (Human-in-the-Loop)",
              summary: "Hai bisogno di IA Generativa abbinata a dati strutturati, NON di agenti completamente autonomi. Usa strumenti deterministici per i numeri e IA per sintesi e commenti.",
              steps: [
                "Passo 1: Mantieni tutti i calcoli KPI in tabelle deterministiche o viste BI.",
                "Passo 2: Inserisci metriche pulite in prompt strutturati di IA per il commento direzionale.",
                "Passo 3: Mantieni un'approvazione umana obbligatoria prima della distribuzione esterna."
              ],
              safety: [
                "Non lasciare mai che l'IA Generativa inventi o ricalcoli totali finanziari grezzi.",
                "Rimuovi dati personali (PII) e identificativi riservati prima di inviare prompt a modelli esterni."
              ]
            },
            {
              maxScore: 10,
              title: "Verdetto: IA Agentica Delimitata (Orchestrazione Multi-Step + Guardrail)",
              summary: "Il tuo flusso giustifica l'IA Agentica: attraversa più strumenti, decisioni dinamiche e ricerche iterative, purché imponga soglie di approvazione e log di audit.",
              steps: [
                "Passo 1: Definisci permessi espliciti per strumento (prima sola lettura; scrittura solo con approvazione).",
                "Passo 2: Inserisci verifiche deterministiche tra gli step dell'agente per bloccare allucinazioni a cascata.",
                "Passo 3: Avvia su un singolo flusso delimitato per 30 giorni misurando eccezioni e TCO token/API."
              ],
              safety: [
                "Non concedere mai permessi illimitati di scrittura, cancellazione o invio senza soglie di approvazione umana.",
                "Imposta budget rigorosi di token/API e limiti di ciclo per evitare blocchi o extra-costi."
              ]
            }
          ]
        },
        {
          id: "tco",
          type: "quiz",
          tab: "Verifica TCO e ROI",
          kicker: "01.3 / AUDIT FINANZIARIO E INFRASTRUTTURALE",
          heading: "Verifica Reale TCO e ROI dell'IA — Avviare, Pilotare o Fermare?",
          intro: "Valuta se un'iniziativa IA crea reale valore operativo netto una volta inclusi licenze, manutenzione e rischi.",
          questions: [
            {
              q: "1. Quante ore settimanali verificate farà risparmiare questa automazione al team?",
              options: [
                { label: "Meno di 3 ore/settimana (comodità occasionale)", score: 0 },
                { label: "Da 3 a 12 ore/settimana di lavoro operativo ricorrente", score: 1 },
                { label: "Oltre 15 ore/settimana o rimozione di un collo di bottiglia critico su ricavi/SLA", score: 2 }
              ]
            },
            {
              q: "2. Qual è l'impatto complessivo di infrastruttura e licenze?",
              options: [
                { label: "Licenze enterprise costose per utente o hardware GPU/raffreddamento locale dedicato", score: 0 },
                { label: "API a consumo o licenze già esistenti con costi aggiuntivi contenuti", score: 1 },
                { label: "Costo marginale quasi zero tramite serverless/edge worker o stack attuale", score: 2 }
              ]
            },
            {
              q: "3. Quanto sono puliti e accessibili oggi i dati sottostanti?",
              options: [
                { label: "Dispersi in PDF, scansioni non indicizzate e fogli incoerenti", score: 0 },
                { label: "Prevalentemente strutturati, richiedono una pulizia moderata prima dell'integrazione", score: 1 },
                { label: "Puliti, strutturati e accessibili tramite esportazioni standard o API", score: 2 }
              ]
            },
            {
              q: "4. Chi gestisce la manutenzione quando cambiano prompt, schemi o regole di business?",
              options: [
                { label: "Nessun responsabile dedicato — dipende dal tempo libero di un appassionato", score: 0 },
                { label: "Responsabilità condivisa del team con procedure (SOP) documentate", score: 1 },
                { label: "Responsabile operativo chiaro + controllo versioni + procedura di fallback", score: 2 }
              ]
            }
          ],
          verdicts: [
            {
              maxScore: 3,
              title: "Verdetto: FERMA E SEMPLIFICA — Sistema Prima Processi e Igiene dei Dati",
              summary: "Al momento TCO e oneri di manutenzione superano i benefici attesi. Pulisci gli schemi dati ed elimina passaggi ridondanti prima di acquistare strumenti IA.",
              steps: [
                "Passo 1: Mappa il flusso attuale ed elimina il 30% dei passaggi di reportistica privi di valore.",
                "Passo 2: Consolida gli input dati in un'unica fonte affidabile e pulita.",
                "Passo 3: Rivaluta il ROI tra 60 giorni dopo aver verificato ore base e qualità dei dati."
              ],
              safety: [
                "Non acquistare licenze annuali per utente prima di dimostrare l'adozione su piani gratuiti o a consumo.",
                "Attenzione ai costi nascosti di hardware, raffreddamento e manutenzione nei deployment locali."
              ]
            },
            {
              maxScore: 5,
              title: "Verdetto: PILOTA CONTROLLATO DI 30 GIORNI — Dimostra il Risparmio Netto",
              summary: "Caso d'uso promettente con attrito moderato. Esegui un pilota delimitato di 30 giorni con KPI di base chiari prima del rilascio completo.",
              steps: [
                "Passo 1: Misura tempo base esatto e tasso di errore durante la Settimana 1.",
                "Passo 2: Testa il flusso assistito da IA con 2–3 utenti chiave nelle Settimane 2–3.",
                "Passo 3: Scala solo se il risparmio netto supera di almeno 3 volte il tempo di setup e revisione."
              ],
              safety: [
                "Misura onestamente il tempo di correzione: se sistemare l'output IA richiede quanto il lavoro manuale, cambia approccio.",
                "Documenta le SOP durante il pilota affinché il flusso sopravviva ai cambi di personale."
              ]
            },
            {
              maxScore: 8,
              title: "Verdetto: VIA LIBERA ALL'ESECUZIONE — Architettura ad Alto ROI",
              summary: "Economia solida, dati puliti e governance chiara. Avvia subito e fissa metriche di controllo per mantenere il ritorno nel tempo.",
              steps: [
                "Passo 1: Rilascia in produzione con validazione rigorosa degli input e avvisi di errore.",
                "Passo 2: Forma il team con una guida di 1 pagina e prompt standardizzati.",
                "Passo 3: Rivedi trimestralmente il TCO e rialloca le ore risparmiate su attività commerciali a maggior margine."
              ],
              safety: [
                "Mantieni documentata una procedura manuale di emergenza in caso di fermo di un'API esterna.",
                "Verifica mensilmente l'accuratezza degli output per prevenire derive silenziose."
              ]
            }
          ]
        }
      ],
      holi: [
        {
          id: "sprint",
          type: "checklist",
          tab: "Sprint Visibilità e Rete",
          kicker: "02.1 / ECOSISTEMA HUMANS OF LINKED IN (HoLI)",
          heading: "Sprint di Visibilità, Networking e Opportunità",
          intro: "Costruisci visibilità ad alta fiducia nell'ecosistema Humans of Linked In affinché le opportunità ti trovino prima di finire sui portali affollati.",
          checks: [
            "Riformulato headline e riepilogo intorno a risultati di business misurabili anziché titoli interni.",
            "Iscritto alla newsletter Humans of Linked In (HoLI) per restare aggiornato sui framework di transizione.",
            "Entrato in HoLI Networking presentando il tuo ambito di competenza e la tua proposta di valore.",
            "Attivati gli avvisi in HoLI Jobs e condiviso il tuo profilo target in HoLI Candidates (se in transizione).",
            "Inviate 3 note di connessione personalizzate senza vendita diretta a pari o leader questa settimana.",
            "Lasciato un commento di valore sul post di un collega anziché limitarsi a scorrere passivamente."
          ],
          steps: [
            "Passo 1 — Chiarisci il Segnale: Esprimi con chiarezza quali problemi risolvi e in quali mercati o funzioni.",
            "Passo 2 — Entra nelle Stanze: Unisciti a HoLI Networking, HoLI Jobs e HoLI Candidates per connetterti con pari attivi.",
            "Passo 3 — Dai Prima di Chiedere: Condividi prima segnali di mercato, contatti o feedback costruttivi.",
            "Passo 4 — Trasforma in Dialogo: Porta le discussioni più rilevanti in brevi confronti da 15 minuti tra pari."
          ],
          safety: [
            "Non aspettare un'urgenza professionale per costruire relazioni di fiducia.",
            "Evita messaggi generici copia-incolla o l'invio del CV già nel primo contatto.",
            "Proteggi la tua credibilità: segnala solo professionisti di cui conosci e stimi realmente il lavoro."
          ]
        },
        {
          id: "signal",
          type: "checklist",
          tab: "Audit Segnale Profilo",
          kicker: "02.2 / POSIZIONAMENTO EXECUTIVE",
          heading: "Audit Profilo LinkedIn: Segnale vs. Rumore",
          intro: "I decisori scansionano un profilo in meno di 10 secondi. Verifica se il tuo profilo trasmette impatto commerciale/operativo chiaro o rumore aziendale interno.",
          checks: [
            "La headline indica competenza, scala e valore di business — senza frasi fatte come 'appassionato' o 'visionario'.",
            "La sezione Informazioni si apre con una tesi executive di 3 righe supportata da 3–4 risultati quantificati.",
            "I punti dell'esperienza partono dai risultati (ricavi, risparmi, velocità, scala) e non dalle mansioni.",
            "La sezione In primo piano mostra prove concrete: articoli, framework, interventi o casi studio.",
            "Competenze e conferme sono allineate al tuo prossimo ruolo target e non ad attività di 10 anni fa."
          ],
          steps: [
            "Passo 1: Elimina acronimi aziendali interni incomprensibili ai decisori esterni.",
            "Passo 2: Quantifica il perimetro (budget, team, Paesi, ricavi, miglioramenti SLA) in ogni ruolo senior.",
            "Passo 3: Chiedi a 2 pari di fiducia di leggere la tua headline e riassumere in una frase cosa fai."
          ],
          safety: [
            "Non divulgare mai dati finanziari riservati, nomi di clienti o KPI proprietari.",
            "Evita l'effetto urgenza su 'Open to Work': fonda la tua narrazione su competenza e prontezza."
          ]
        },
        {
          id: "outreach",
          type: "quiz",
          tab: "Selettore Canale HoLI",
          kicker: "02.3 / STRATEGIA DI NETWORKING",
          heading: "Quale Canale HoLI e Cadenza di Contatto si Adattano al Tuo Obiettivo?",
          intro: "Individua la combinazione più efficace tra gli spazi Humans of Linked In e le azioni settimanali in base al tuo attuale obiettivo professionale.",
          questions: [
            {
              q: "1. Qual è il tuo obiettivo principale nei prossimi 60 giorni?",
              options: [
                { label: "Ampliare rete di pari e intelligence di mercato restando stabile nel ruolo attuale", score: 0 },
                { label: "Esplorare advisory strategica, partnership B2B o mosse executive selettive", score: 1 },
                { label: "Transizione professionale attiva — ottenere rapidamente il ruolo giusto", score: 2 }
              ]
            },
            {
              q: "2. Quanto tempo settimanale puoi dedicare a un networking ad alta fiducia?",
              options: [
                { label: "30–45 minuti/settimana (punti di contatto settimanali mirati)", score: 0 },
                { label: "1,5–2 ore/settimana (contatti mirati + interazioni di valore)", score: 1 },
                { label: "4+ ore/settimana (sprint quotidiano strutturato sui canali tra pari)", score: 2 }
              ]
            },
            {
              q: "3. Qual è il tuo punto di forza principale quando avvii una conversazione tra pari?",
              options: [
                { label: "Condividere osservazioni pratiche sul campo e trend di mercato", score: 0 },
                { label: "Mettere in contatto persone e offrire feedback operativo o commerciale schietto", score: 1 },
                { label: "Track record chiaro e quantificato pronto per un impatto immediato", score: 2 }
              ]
            }
          ],
          verdicts: [
            {
              maxScore: 2,
              title: "Strategia: Visibilità Cumulativa (HoLI Newsletter + HoLI Networking)",
              summary: "Resta visibile senza stress: punta sulla condivisione settimanale di valore e su conversazioni autentiche prima di avere bisogno di un favore.",
              steps: [
                "Passo 1: Iscriviti alla Newsletter HoLI e lascia 2 commenti di sostanza a settimana sui post dei pari.",
                "Passo 2: Pubblica un breve spunto operativo ogni 2 settimane in HoLI Networking.",
                "Passo 3: Organizza 2 chiacchierate informali da 15 minuti al mese con colleghi del settore."
              ],
              safety: [
                "La costanza batte l'intensità: non sparire per 6 mesi per riapparire solo quando cerchi lavoro.",
                "Annota gli spunti chiave di ogni dialogo per rendere i follow-up genuinamente personali."
              ]
            },
            {
              maxScore: 4,
              title: "Strategia: Dialogo Mirato con i Decisori (HoLI Networking + Presentazioni Calde)",
              summary: "Concentrati su confronti di alto livello con leader che stanno affrontando sfide che hai già risolto.",
              steps: [
                "Passo 1: Mappa 15 aziende o leader alle prese con sfide di crescita o trasformazione.",
                "Passo 2: Interagisci prima con le loro idee, poi invia una nota concisa di 3 frasi con contesto.",
                "Passo 3: Usa HoLI Networking per chiedere presentazioni calde anziché candidature a freddo."
              ],
              safety: [
                "Non proporre mai servizi né allegare il CV nella richiesta di connessione.",
                "Apri sempre con un'osservazione specifica sul loro mercato o sfida operativa."
              ]
            },
            {
              maxScore: 6,
              title: "Strategia: Sprint Completo di Transizione (HoLI Candidates + HoLI Jobs + Networking)",
              summary: "Attiva contemporaneamente tutte e tre le stanze HoLI affinché recruiter, hiring manager e pari intercettino rapidamente il tuo profilo.",
              steps: [
                "Passo 1: Pubblica una presentazione chiara e orientata ai risultati dentro HoLI Candidates.",
                "Passo 2: Monitora HoLI Jobs ogni giorno e scrivi direttamente a chi pubblica con 3 prove di impatto.",
                "Passo 3: Conduci 5 dialoghi settimanali tramite HoLI Networking per accedere a ruoli non pubblicati."
              ],
              safety: [
                "Evita l'invio massivo sui portali: l'80% delle energie deve andare ai canali umani diretti.",
                "Adatta le tue 3 prove di impatto allo specifico problema di P&L o operazioni di ogni interlocutore."
              ]
            }
          ]
        }
      ],
      ment: [
        {
          id: "scope",
          type: "checklist",
          tab: "Leadership ed Esecuzione",
          kicker: "03.1 / MENTORING STRATEGICO E OPERATIVO",
          heading: "Playbook di Ampiezza di Leadership e Accelerazione Esecutiva",
          intro: "Preparati a sessioni di mentoring ad alto impatto focalizzate su scalabilità dei team, leve di P&L e complessità multi-Paese.",
          checks: [
            "Definito un obiettivo concreto di leadership o operativo da raggiungere entro 90 giorni.",
            "Mappati gli stakeholder chiave (Finance, Vendite, Operations, HR) e i rispettivi incentivi.",
            "Individuato il principale collo di bottiglia che rallenta l'esecuzione o il raggiungimento delle quote.",
            "Raccolti i KPI di partenza (conversione, tempi di risposta, costo unitario, turnover) prima di chiedere consigli.",
            "Fissata una cadenza periodica di verifica per testare le soluzioni e misurare l'impatto reale."
          ],
          steps: [
            "Passo 1 — Diagnosi sui Dati: Porta fatti e metriche di base, non solo sintomi, nella sessione di mentoring.",
            "Passo 2 — Adattamento dei Modelli: Calibra ritmi operativi collaudati sulla maturità effettiva del tuo team.",
            "Passo 3 — Esecuzione Rapida: Avvia un pilota di 30 giorni su un team o area prima di estenderlo.",
            "Passo 4 — Calibrazione: Verifica i risultati, affina i KPI e documenta il processo replicabile."
          ],
          safety: [
            "Un mentor condivide esperienza e lettura dei pattern: non delegare mai il tuo giudizio manageriale.",
            "Evita di copiare framework senza adattarli alla cultura locale e alla prontezza organizzativa.",
            "Non sovraccaricare il team con 15 nuovi KPI insieme; concentrati sulle 3–4 leve davvero decisive."
          ]
        },
        {
          id: "delegation",
          type: "quiz",
          tab: "Delega vs. Collo di Bottiglia",
          kicker: "03.2 / DIAGNOSTICA DI SCALABILITÀ",
          heading: "Stai Scalando l'Autonomia o Sei il Collo di Bottiglia del Team?",
          intro: "Analizza come fluiscono oggi decisioni, escalation e responsabilità all'interno del tuo team.",
          questions: [
            {
              q: "1. Cosa accade quando si verifica un'eccezione operativa di routine mentre sei offline?",
              options: [
                { label: "Il team attende la mia approvazione o effettua subito un'escalation", score: 0 },
                { label: "I referenti senior risolvono il 60–70% dei casi ed escalano i casi limite", score: 1 },
                { label: "Regole chiare permettono ai responsabili di risolvere oltre il 90% in autonomia", score: 2 }
              ]
            },
            {
              q: "2. Come analizzi le performance nelle riunioni operative settimanali?",
              options: [
                { label: "Scorriamo riga per riga ogni singola attività e task", score: 0 },
                { label: "Guardiamo le dashboard, ma intervengo spesso nei dettagli operativi", score: 1 },
                { label: "Analizziamo gli scostamenti su 3–5 KPI di risultato e rimuoviamo le cause radice", score: 2 }
              ]
            },
            {
              q: "3. Quando deleghi una nuova iniziativa, cosa trasferisci esattamente?",
              options: [
                { label: "Una lista passo-passo di come la farei io stesso", score: 0 },
                { label: "L'obiettivo desiderato più frequenti controlli intermedi", score: 1 },
                { label: "KPI di risultato chiaro, limiti di budget/rischio e piena titolarità esecutiva", score: 2 }
              ]
            },
            {
              q: "4. Quanta parte della tua settimana è dedicata alla crescita strategica rispetto alle emergenze?",
              options: [
                { label: "Oltre il 70% a spegnere incendi e approvare attività quotidiane", score: 0 },
                { label: "Circa 50/50 tra emergenze e pianificazione futura", score: 1 },
                { label: "60%+ focalizzato su strategia, talenti e allineamento interfunzionale", score: 2 }
              ]
            }
          ],
          verdicts: [
            {
              maxScore: 3,
              title: "Verdetto: Collo di Bottiglia ad Alto Attrito — Passa da Esecutore ad Architetto",
              summary: "Il tuo team dipende da te come snodo centrale. Crescere ulteriormente ti porterà all'esaurimento se non codifichi soglie decisionali e titolarità sui risultati.",
              steps: [
                "Passo 1: Elenca le 10 approvazioni ricorrenti sulla tua scrivania e delega 7 con soglie chiare.",
                "Passo 2: Sostituisci i meeting di aggiornamento con una scheda settimanale di scostamenti KPI in 1 pagina.",
                "Passo 3: Abitua i responsabili a portare 2 soluzioni proposte — non problemi grezzi — in ogni 1:1."
              ],
              safety: [
                "Accetta una breve fase di assestamento mentre i leader sviluppano autonomia senza riprenderti i compiti.",
                "Distingui i veri rischi finanziari o di conformità dalle semplici preferenze di stile."
              ]
            },
            {
              maxScore: 6,
              title: "Verdetto: Scaler in Transizione — Rafforza Guardrail e Ritmo Operativo",
              summary: "Hai buone basi di delega, ma le escalation sui casi limite ti trascinano ancora nell'operatività quotidiana.",
              steps: [
                "Passo 1: Documenta criteri espliciti di escalation (soglie di costo, SLA, impatto sul cliente).",
                "Passo 2: Collega i leader emergenti tra funzioni diverse per risolvere gli attriti orizzontalmente.",
                "Passo 3: Proteggi due blocchi settimanali da 90 minuti per la pianificazione strategica."
              ],
              safety: [
                "Evita di aggiungere livelli di reporting: semplifica le metriche per mantenere chiara la responsabilità.",
                "Analizza ogni mese le escalation ricorrenti: ogni ripetizione segnala una SOP mancante."
              ]
            },
            {
              maxScore: 8,
              title: "Verdetto: Leader Operativo Scalabile — Pronto per Perimetri Multi-Team",
              summary: "Il tuo ritmo operativo favorisce l'esecuzione autonoma mantenendo visibili rischi e scostamenti dei KPI.",
              steps: [
                "Passo 1: Codifica la tua cadenza operativa in un playbook replicabile per i nuovi manager.",
                "Passo 2: Dedica energia di mentoring alla crescita della tua prossima linea di leader.",
                "Passo 3: Espandi iniziative strategiche multi-Paese o trasversali su più P&L."
              ],
              safety: [
                "Resta abbastanza vicino ai segnali dei clienti e della prima linea affinché le dashboard non nascondano la realtà.",
                "Metti periodicamente alla prova le ipotesi quando entri in nuovi mercati."
              ]
            }
          ]
        },
        {
          id: "days90",
          type: "checklist",
          tab: "Playbook 90 Giorni",
          kicker: "03.3 / INSERIMENTO E TURNAROUND",
          heading: "Checklist di Inserimento Executive nei Primi 90 Giorni",
          intro: "Struttura i tuoi primi 90 giorni in un nuovo ruolo o mandato ampliato per costruire fiducia, diagnosticare la realtà e ottenere risultati rapidi.",
          checks: [
            "Giorni 1–15: Svolte sessioni 1:1 di ascolto con riporti diretti, pari, Finance e clienti chiave.",
            "Giorni 15–30: Verificati i reali driver del P&L, la salute della pipeline e i colli di bottiglia rispetto alle slide.",
            "Giorni 30–45: Allineate con sponsor/CEO le 3 priorità misurabili principali per i Giorni 45–90.",
            "Giorni 45–60: Avviati 1–2 quick win ad alta visibilità che rimuovono attriti per la prima linea.",
            "Giorni 60–90: Stabilito un ritmo operativo settimanale/mensile replicabile e fissati i KPI del team."
          ],
          steps: [
            "Passo 1 (Giorni 1–30): Ascolta, mappa gli incentivi informali e verifica i numeri base prima di riorganizzare.",
            "Passo 2 (Giorni 31–60): Risolvi un collo di bottiglia visibile per guadagnare credibilità verso team e vertice.",
            "Passo 3 (Giorni 61–90): Presenta una roadmap chiara a 6 mesi supportata da dati pilota e fabbisogni."
          ],
          safety: [
            "Non criticare mai le decisioni passate o i predecessori: diagnostica i sistemi con oggettività e guarda avanti.",
            "Evita ristrutturazioni drastiche nel Mese 1 prima di aver compreso le dipendenze nascoste."
          ]
        }
      ],
      coach: [
        {
          id: "shift",
          type: "checklist",
          tab: "Svolta e Safety Net",
          kicker: "04.1 / COACHING DI CARRIERA E PERFORMANCE",
          heading: "Checklist di Svolta Professionale e Safety Net Decisionale",
          intro: "Che tu sia un contributor individuale o un dirigente senior, utilizza questa diagnostica prima di compiere una mossa irreversibile.",
          checks: [
            "Distinta la stanchezza temporanea da carico di lavoro da un reale disallineamento strutturale con il ruolo.",
            "Elencate le 5 principali competenze trasferibili supportate da metriche concrete (ricavi, risparmi, velocità, scala).",
            "Validate le ipotesi sul settore o ruolo target attraverso almeno 3 conversazioni esplorative tra pari.",
            "Calcolato il margine finanziario e l'orizzonte temporale per una transizione ponderata e senza fretta.",
            "Definiti 3 criteri non negoziabili (perimetro, autonomia, cultura, compenso) per il prossimo capitolo."
          ],
          steps: [
            "Passo 1 — Pausa e Diagnosi: Valuta livelli di energia e cause profonde di attrito prima di aggiornare il CV.",
            "Passo 2 — Traduci il Valore: Elimina il gergo aziendale ed esprimi le tue capacità in linguaggio di business universale.",
            "Passo 3 — Testa il Mercato: Avvia dialoghi esplorativi senza pressioni prima di vincolarti a un'unica strada.",
            "Passo 4 — Esegui con Metodo: Concentra le energie quotidiane su canali ad alta fiducia anziché invii massivi."
          ],
          safety: [
            "Non decidere mai un'uscita definitiva al culmine di un burnout acuto: recupera prima lucidità.",
            "Non confondere il cambio di azienda con la soluzione a un disallineamento di ruolo se la meccanica resta identica.",
            "Tieni un registro strutturato delle decisioni affinché la pressione immediata non comprometta i tuoi punti fermi."
          ]
        },
        {
          id: "matrix",
          type: "quiz",
          tab: "Matrice: Restare, Cambiare o Uscire",
          kicker: "04.2 / DIAGNOSTICA STRATEGICA DI CARRIERA",
          heading: "Restare e Ottimizzare, Cambiare Internamente o Uscire sul Mercato?",
          intro: "Valuta i 4 driver strutturali dello slancio professionale per compiere una scelta lucida e razionale.",
          questions: [
            {
              q: "1. Quanto è ripida oggi la tua curva di apprendimento e sviluppo di competenze?",
              options: [
                { label: "Piatta da oltre 12 mesi — ripeto gli stessi problemi senza nuovo perimetro", score: 2 },
                { label: "Moderata — imparo su aspetti puntuali, ma la crescita centrale ha rallentato", score: 1 },
                { label: "Forte — sviluppo attivamente competenze di alto valore e responsabilità", score: 0 }
              ]
            },
            {
              q: "2. Quanto sono allineati i tuoi valori e il tuo stile di lavoro con il vertice aziendale?",
              options: [
                { label: "Attrito profondo su etica, fiducia o cultura operativa", score: 2 },
                { label: "Misto — il team vicino è solido, ma la direzione generale è poco chiara", score: 1 },
                { label: "Allineato — fiducia reciproca e sponsorship executive costruttiva", score: 0 }
              ]
            },
            {
              q: "3. Esiste un percorso realistico di crescita di ruolo o compenso internamente entro 6 mesi?",
              options: [
                { label: "No — tetto strutturale o blocco delle promozioni impediscono l'avanzamento", score: 2 },
                { label: "Possibile — richiede di proporre un nuovo mandato interfunzionale", score: 1 },
                { label: "Sì — passo successivo già definito o in discussione concreta", score: 0 }
              ]
            },
            {
              q: "4. Come incide il ruolo attuale sulla tua energia sostenuta e sulla tua salute?",
              options: [
                { label: "Esaurimento cronico che né i fine settimana né le ferie riescono più a rigenerare", score: 2 },
                { label: "Picchi periodici di stress, gestibili con confini più chiari", score: 1 },
                { label: "Intensità sostenibile accompagnata da forte motivazione intrinseca", score: 0 }
              ]
            }
          ],
          verdicts: [
            {
              maxScore: 2,
              title: "Verdetto: RESTA E MOLTIPLICA — Massimizza la Tua Piattaforma Attuale",
              summary: "La tua posizione attuale offre ancora apprendimento, fiducia e potenziale. Punta ad aumentare la visibilità e negoziare progetti ad alta leva.",
              steps: [
                "Passo 1: Individua un'iniziativa interfunzionale ad alta visibilità da guidare questo trimestre.",
                "Passo 2: Documenta ogni mese i risultati quantificati per rafforzare le review annuali.",
                "Passo 3: Mantieni attive le relazioni esterne senza affrettare un cambiamento non necessario."
              ],
              safety: [
                "Non lasciare un contesto ad alta fiducia solo per un lieve aumento retributivo di breve periodo.",
                "Proteggi i tuoi confini affinché le alte prestazioni non si trasformino in sovraccarico silenzioso."
              ]
            },
            {
              maxScore: 5,
              title: "Verdetto: NEGOZIA UN PIVOT INTERNO — Ridisegna il Perimetro Prima di Uscire",
              summary: "Hai un capitale organizzativo che vale la pena valorizzare. Prima di ripartire da zero fuori, proponi un mandato ridisegnato o uno spostamento laterale.",
              steps: [
                "Passo 1: Scrivi un business case di 1 pagina per ridisegnare il ruolo o guidare un progetto trasversale.",
                "Passo 2: Verifica l'apertura del tuo sponsor mentre svolgi 3 benchmark discreti sul mercato.",
                "Passo 3: Fissa una verifica a 90 giorni: se il perimetro interno non si muove, attiva la ricerca esterna."
              ],
              safety: [
                "Ancora la tua proposta al ROI per l'azienda, mai alla noia personale.",
                "Evita ultimatum prima di avere chiarezza concreta sulle alternative esterne."
              ]
            },
            {
              maxScore: 8,
              title: "Verdetto: USCITA ESTERNA PIANIFICATA — Costruisci Margine ed Esegui la Transizione",
              summary: "Tetto strutturale, disallineamento culturale o usura cronica indicano che è il momento di progettare un'uscita ordinata da una posizione di forza.",
              steps: [
                "Passo 1: Fissa i tuoi 3 criteri non negoziabili e il margine finanziario prima dei colloqui.",
                "Passo 2: Riformula CV e LinkedIn attorno a risultati trasferibili di P&L e operations.",
                "Passo 3: Attiva canali tra pari ad alta fiducia (incluso HoLI) per presentazioni mirate."
              ],
              safety: [
                "Non dimetterti mai impulsivamente senza un piano, salvo rischio immediato per la salute.",
                "Valuta con attenzione i futuri datori di lavoro proprio sui punti di attrito che stai lasciando."
              ]
            }
          ]
        },
        {
          id: "offer",
          type: "checklist",
          tab: "Valutatore Offerta",
          kicker: "04.3 / NEGOZIAZIONE E DUE DILIGENCE",
          heading: "Checklist di Due Diligence su Offerta Executive e Mandato",
          intro: "Prima di firmare un'offerta senior, verifica che autorità reale, risorse e metriche di successo corrispondano al titolo sulla carta.",
          checks: [
            "Chiarita l'esatta autorità decisionale (assunzioni, approvazione budget, fornitori, leve di pricing/P&L).",
            "Confermata la sponsorship executive e l'allineamento tra pari chiave (Finance, Vendite, Operations, Prodotto).",
            "Definiti per iscritto KPI espliciti di successo a 6 e 12 mesi con il leader che assume.",
            "Verificata la maturità del team, le lacune di organico e il debito tecnico o operativo ereditato.",
            "Valutata l'intera struttura retributiva (fisso, realismo del variabile, incentivi a lungo termine, clausole di uscita)."
          ],
          steps: [
            "Passo 1: Chiedi all'hiring manager: «Cosa deve essere vero tra 6 mesi perché questa assunzione sia un pieno successo?»",
            "Passo 2: Parla con almeno 2 futuri pari per individuare attriti organizzativi nascosti prima di firmare.",
            "Passo 3: Negozia perimetro, risorse e retribuzione come un unico pacchetto integrato."
          ],
          safety: [
            "Non accettare mai un ruolo di turnaround senza il mandato e il budget necessari per realizzarlo.",
            "Considera promesse vaghe sui bonus o «vedremo poi le risorse» come importanti campanelli d'allarme."
          ]
        }
      ]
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
    pillars: {
      auto: [
        {
          id: "hybrid",
          type: "checklist",
          tab: "IA vs. Excel/VBA Híbrido",
          kicker: "01.1 / AUTOMAÇÃO E FLUXOS HÍBRIDOS",
          heading: "Checklist de Preparação: IA vs. Excel/VBA Híbrido",
          intro: "Antes de investir em licenças de IA, infraestrutura GPU ou macros personalizadas, valide onde termina a lógica determinística e onde começa a síntese generativa.",
          checks: [
            "Quantificadas as horas manuais semanais gastas em relatórios recorrentes, formatação ou limpeza de dados.",
            "Separadas as tarefas determinísticas (mais de 50.000 linhas, cálculo financeiro rigoroso, layouts PPT/Word exatos) da síntese cognitiva.",
            "Calculado o TCO real: créditos API/licenças externas ou hardware/refrigeração/energia interna vs. horas poupadas verificadas.",
            "Padronizados os esquemas de entrada para que Excel/Power Query/VBA processem registos sem correções manuais.",
            "Definidos pontos de revisão humana obrigatórios (human-in-the-loop) antes da distribuição de qualquer relatório executivo.",
            "Verificados os limites de privacidade e conformidade para registos operacionais ou financeiros confidenciais."
          ],
          steps: [
            "Passo 1 — Processo Primeiro: Elimine colunas redundantes, aprovações desnecessárias e métricas mortas antes de automatizar.",
            "Passo 2 — Núcleo Determinístico: Construa fluxos em Excel/Power Query/VBA para cálculos tabulares pesados e layouts exatos.",
            "Passo 3 — Camada de IA: Ligue agentes de IA para resumir desvios, redigir comentários e sinalizar anomalias operacionais.",
            "Passo 4 — Auditoria e Escala: Meça o tempo poupado (de horas para minutos) e bloqueie o controlo de versões."
          ],
          safety: [
            "Nunca automatize um processo defeituoso — apenas irá gerar erros a maior velocidade.",
            "Nunca dependa apenas de IA probabilística para reconciliações financeiras de mais de 50.000 linhas ou modelos rigorosos.",
            "Nunca carregue dados proprietários, de clientes ou pessoais (PII) em endpoints públicos de IA não aprovados."
          ]
        },
        {
          id: "agentic",
          type: "quiz",
          tab: "Gen AI vs. Agentic AI",
          kicker: "01.2 / DIAGNÓSTICO DE ARQUITETURA",
          heading: "IA Generativa vs. IA Agêntica — Do Que Precisa Realmente?",
          intro: "Responda a 5 perguntas operacionais para determinar se o seu fluxo precisa de regras determinísticas, um copiloto de IA Generativa ou um sistema de IA Agêntica multipasso.",
          questions: [
            {
              q: "1. Quão previsíveis são as regras e etapas deste fluxo de trabalho?",
              options: [
                { label: "100% fórmulas fixas, tabelas ou regras estritas de formatação", score: 0 },
                { label: "Entradas estruturadas, mas a saída exige redação, resumo ou síntese", score: 1 },
                { label: "Encaminhamento dinâmico multipasso conforme contexto variável e exceções", score: 2 }
              ]
            },
            {
              q: "2. O sistema precisa de acionar ações em ferramentas externas (ERP, CRM, Email, APIs)?",
              options: [
                { label: "Não — tudo permanece dentro de folhas de cálculo ou documentos locais", score: 0 },
                { label: "Não — uma pessoa copia ou revê o texto ou análise gerada", score: 1 },
                { label: "Sim — deve consultar sistemas, atualizar registos e encadear ações automaticamente", score: 2 }
              ]
            },
            {
              q: "3. Qual é a sua tolerância à variação probabilística no resultado final?",
              options: [
                { label: "Zero — números financeiros ou regulatórios têm de ser 100% determinísticos", score: 0 },
                { label: "Moderada — a revisão humana deteta nuances antes da publicação", score: 1 },
                { label: "Gerida com salvaguardas — autonomia delimitada com verificação automatizada", score: 2 }
              ]
            },
            {
              q: "4. Quantos sistemas ou fontes de dados devem ser reconciliados por tarefa?",
              options: [
                { label: "1–2 exportações CSV/Excel padronizadas", score: 0 },
                { label: "2–3 documentos, emails ou bases de conhecimento", score: 1 },
                { label: "4 ou mais sistemas ativos que exigem consultas iterativas e ramificação", score: 2 }
              ]
            },
            {
              q: "5. Que capacidade de governação tem a sua equipa neste momento?",
              options: [
                { label: "Gestão básica de folhas de cálculo, sem monitorização de APIs", score: 0 },
                { label: "Padrões de prompts e revisão humana antes de uso externo", score: 1 },
                { label: "Registos de auditoria, regras de contingência, limites de taxa e testes em sandbox", score: 2 }
              ]
            }
          ],
          verdicts: [
            {
              maxScore: 3,
              title: "Veredicto: Automação Determinística Primeiro (Excel / Power Query / VBA / Python)",
              summary: "NÃO precisa de IA Agêntica. O seu gargalo está no processamento estruturado e na repetibilidade — scripts determinísticos garantem 100% de precisão a custo marginal quase zero.",
              steps: [
                "Passo 1: Padronize colunas de entrada e elimine passos manuais de copiar e colar.",
                "Passo 2: Automatize cálculos e formatação via Power Query, VBA ou scripts determinísticos.",
                "Passo 3: Adicione um prompt leve de IA Generativa apenas sobre números já verificados."
              ],
              safety: [
                "Evite pagar por agentes autónomos para fazer cálculos que o Excel ou SQL resolvem em 2 segundos.",
                "Bloqueie esquemas de modelos para que alterações externas de colunas não quebrem macros silenciosamente."
              ]
            },
            {
              maxScore: 7,
              title: "Veredicto: Núcleo Híbrido + Copiloto de IA Generativa (Human-in-the-Loop)",
              summary: "Precisa de IA Generativa combinada com dados estruturados — NÃO de agentes totalmente autónomos. Use ferramentas determinísticas para os números e IA para síntese.",
              steps: [
                "Passo 1: Mantenha todos os cálculos de KPI em tabelas determinísticas ou vistas de BI.",
                "Passo 2: Alimente métricas limpas em prompts estruturados de IA para comentários executivos.",
                "Passo 3: Mantenha validação humana obrigatória antes de distribuir análises externamente."
              ],
              safety: [
                "Nunca deixe a IA Generativa inventar ou recalcular totais financeiros brutos.",
                "Remova dados pessoais (PII) e identificadores confidenciais antes de enviar prompts para modelos externos."
              ]
            },
            {
              maxScore: 10,
              title: "Veredicto: IA Agêntica Delimitada (Orquestração Multipasso + Salvaguardas)",
              summary: "O seu fluxo justifica IA Agêntica: abrange múltiplas ferramentas, decisões dinâmicas e consultas iterativas, desde que imponha portas de aprovação e auditoria.",
              steps: [
                "Passo 1: Defina permissões explícitas por ferramenta (apenas leitura primeiro; escrita só com aprovação).",
                "Passo 2: Crie validações determinísticas entre passos do agente para travar alucinações em cascata.",
                "Passo 3: Implemente num único fluxo delimitado durante 30 dias medindo exceções e TCO de tokens/API."
              ],
              safety: [
                "Nunca conceda permissões ilimitadas de escrita, eliminação ou envio sem limiares de aprovação humana.",
                "Defina orçamentos rigorosos de tokens/API e limites de ciclo para evitar bloqueios ou derrapagens."
              ]
            }
          ]
        },
        {
          id: "tco",
          type: "quiz",
          tab: "Auditoria TCO e ROI",
          kicker: "01.3 / AUDITORIA FINANCEIRA E DE INFRAESTRUTURA",
          heading: "Verificação Real de TCO e ROI em IA — Avançar, Pilotar ou Parar?",
          intro: "Avalie se uma iniciativa de IA cria valor operacional líquido real depois de contabilizar licenças, manutenção e risco.",
          questions: [
            {
              q: "1. Quantas horas semanais verificadas esta automação vai poupar na equipa?",
              options: [
                { label: "Menos de 3 horas/semana (conveniência pontual)", score: 0 },
                { label: "3 a 12 horas/semana de trabalho operacional recorrente", score: 1 },
                { label: "15+ horas/semana ou remoção de um gargalo crítico de receitas/SLA", score: 2 }
              ]
            },
            {
              q: "2. Qual é o impacto total de infraestrutura e licenciamento?",
              options: [
                { label: "Licenças empresariais dispendiosas por utilizador ou hardware GPU/refrigeração local dedicada", score: 0 },
                { label: "API paga conforme o uso ou licenças existentes com baixo custo adicional", score: 1 },
                { label: "Custo marginal quase zero usando serverless/edge workers ou stack atual", score: 2 }
              ]
            },
            {
              q: "3. Quão limpos e acessíveis estão os dados subjacentes hoje?",
              options: [
                { label: "Dispersos em PDFs, digitalizações não indexadas e folhas contraditórias", score: 0 },
                { label: "Maioritariamente estruturados, precisam de limpeza moderada antes da integração", score: 1 },
                { label: "Limpos, estruturados e acessíveis via exportações padrão ou APIs", score: 2 }
              ]
            },
            {
              q: "4. Quem detém a manutenção quando prompts, esquemas ou regras de negócio mudam?",
              options: [
                { label: "Sem responsável dedicado — depende do tempo livre de um entusiasta", score: 0 },
                { label: "Responsabilidade partilhada da equipa com procedimentos (SOP) documentados", score: 1 },
                { label: "Responsável operacional claro + controlo de versões + procedimento de contingência", score: 2 }
              ]
            }
          ],
          verdicts: [
            {
              maxScore: 3,
              title: "Veredicto: PARAR E SIMPLIFICAR — Corrija Processo e Higiene de Dados Primeiro",
              summary: "Neste momento, o TCO e o atrito de manutenção superam os ganhos esperados. Limpe o esquema de dados e elimine passos redundantes antes de comprar ferramentas de IA.",
              steps: [
                "Passo 1: Mapeie o fluxo atual e corte 30% dos passos de reporte sem valor acrescentado.",
                "Passo 2: Consolide as entradas de dados numa única fonte limpa de verdade.",
                "Passo 3: Reavalie o ROI em 60 dias após verificar horas base e qualidade dos dados."
              ],
              safety: [
                "Não compre licenças anuais por utilizador antes de provar adoção num plano gratuito ou pago conforme o uso.",
                "Atenção aos custos ocultos de hardware, refrigeração e manutenção técnica em implementações locais."
              ]
            },
            {
              maxScore: 5,
              title: "Veredicto: PILOTO CONTROLADO DE 30 DIAS — Prove Poupança Líquida",
              summary: "Caso de uso promissor com atrito moderado. Execute um piloto limitado a 30 dias com KPIs de base claros antes de avançar para implementação total.",
              steps: [
                "Passo 1: Meça o tempo base exato e a taxa de erro durante a Semana 1.",
                "Passo 2: Execute o fluxo assistido por IA com 2–3 utilizadores-chave nas Semanas 2–3.",
                "Passo 3: Escale apenas se a poupança líquida superar pelo menos 3x o custo de configuração e revisão."
              ],
              safety: [
                "Meça honestamente o tempo de revisão: se corrigir o resultado da IA demorar tanto como o trabalho manual, mude de rumo.",
                "Documente os SOP durante o piloto para que o fluxo sobreviva a mudanças na equipa."
              ]
            },
            {
              maxScore: 8,
              title: "Veredicto: LUZ VERDE PARA EXECUÇÃO — Arquitetura de Alto ROI",
              summary: "Economia sólida, dados limpos e responsabilidade clara. Execute de imediato e fixe métricas de governação para sustentar o retorno.",
              steps: [
                "Passo 1: Implemente em produção com validação rigorosa de entradas e alertas de erro.",
                "Passo 2: Forme a equipa com um guia de 1 página e prompts padronizados.",
                "Passo 3: Reveja o TCO trimestralmente e realoque as horas poupadas para trabalho comercial de maior margem."
              ],
              safety: [
                "Mantenha um procedimento manual de contingência documentado caso uma API externa falhe.",
                "Audite mensalmente a precisão dos resultados para evitar desvios silenciosos."
              ]
            }
          ]
        }
      ],
      holi: [
        {
          id: "sprint",
          type: "checklist",
          tab: "Sprint Visibilidade e Rede",
          kicker: "02.1 / ECOSSISTEMA HUMANS OF LINKED IN (HoLI)",
          heading: "Sprint de Visibilidade, Networking e Oportunidades",
          intro: "Construa visibilidade de elevada confiança no ecossistema Humans of Linked In para que as oportunidades o encontrem antes de chegarem aos portais saturados.",
          checks: [
            "Reformulou título e resumo em torno de resultados de negócio mensuráveis em vez de cargos internos.",
            "Subscreveu a newsletter Humans of Linked In (HoLI) para dominar frameworks práticos de transição.",
            "Entrou no HoLI Networking e apresentou o seu domínio de atuação e proposta de valor.",
            "Ativou alertas no HoLI Jobs e partilhou o seu perfil alvo no HoLI Candidates (se estiver em transição).",
            "Enviou 3 notas personalizadas de ligação sem abordagem comercial a pares ou líderes esta semana.",
            "Contribuiu com um comentário relevante na publicação de um par em vez de apenas fazer scroll passivo."
          ],
          steps: [
            "Passo 1 — Clarificar o Sinal: Indique claramente que problemas resolve e em que mercados ou funções.",
            "Passo 2 — Entrar nas Salas: Junte-se ao HoLI Networking, HoLI Jobs e HoLI Candidates para ligar-se a pares ativos.",
            "Passo 3 — Dar Antes de Pedir: Partilhe primeiro sinais de mercado, contactos ou feedback construtivo.",
            "Passo 4 — Converter em Diálogo: Transforme trocas relevantes em conversas curtas de 15 minutos entre pares."
          ],
          safety: [
            "Não espere por uma disrupção urgente de carreira para construir relações de confiança.",
            "Evite mensagens genéricas copiadas ou anexar o CV logo no primeiro contacto.",
            "Proteja a sua credibilidade: recomende apenas profissionais cujo trabalho conhece e confia genuinamente."
          ]
        },
        {
          id: "signal",
          type: "checklist",
          tab: "Auditoria Sinal do Perfil",
          kicker: "02.2 / POSICIONAMENTO EXECUTIVO",
          heading: "Auditoria de Perfil LinkedIn: Sinal vs. Ruído",
          intro: "Os decisores analisam um perfil em menos de 10 segundos. Avalie se o seu perfil projeta impacto comercial/operacional claro ou ruído corporativo interno.",
          checks: [
            "O título indica especialidade, escala e valor de negócio — sem clichés como 'apaixonado' ou 'visionário'.",
            "A secção Sobre abre com uma tese executiva de 3 linhas apoiada por 3–4 conquistas quantificadas.",
            "Os pontos de experiência começam com resultados (receitas, poupanças, rapidez, escala) em vez de tarefas.",
            "A secção Em destaque apresenta provas concretas: artigos, frameworks, palestras ou estudos de caso.",
            "Competências e recomendações estão alinhadas com o próximo cargo alvo e não com tarefas de há 10 anos."
          ],
          steps: [
            "Passo 1: Remova siglas internas da empresa que nada dizem a decisores externos.",
            "Passo 2: Quantifique o âmbito (orçamento, equipa, países, receitas, ganhos de SLA) em cada função sénior.",
            "Passo 3: Peça a 2 pares de confiança para lerem o seu título e resumirem numa frase o que faz."
          ],
          safety: [
            "Nunca divulgue dados financeiros confidenciais, nomes de clientes ou KPIs proprietários.",
            "Evite postura de urgência no 'Open to Work': ancore a sua narrativa em capacidade e prontidão."
          ]
        },
        {
          id: "outreach",
          type: "quiz",
          tab: "Seletor Canal HoLI",
          kicker: "02.3 / ESTRATÉGIA DE NETWORKING",
          heading: "Que Canal HoLI e Cadência de Contacto se Ajustam ao Seu Objetivo?",
          intro: "Identifique a combinação de maior alavancagem entre as salas Humans of Linked In e ações semanais conforme o seu objetivo atual.",
          questions: [
            {
              q: "1. Qual é o seu objetivo principal nos próximos 60 dias?",
              options: [
                { label: "Expandir rede de pares e inteligência de mercado estando estável no cargo atual", score: 0 },
                { label: "Explorar consultoria estratégica, parcerias B2B ou movimentos executivos seletivos", score: 1 },
                { label: "Transição profissional ativa — conquistar rapidamente a função certa", score: 2 }
              ]
            },
            {
              q: "2. Quanto tempo semanal pode dedicar a networking de elevada confiança?",
              options: [
                { label: "30–45 minutos/semana (pontos de contacto semanais focados)", score: 0 },
                { label: "1,5–2 horas/semana (abordagem direcionada + interação relevante)", score: 1 },
                { label: "4+ horas/semana (sprint diário estruturado em canais de pares)", score: 2 }
              ]
            },
            {
              q: "3. Qual é o seu maior trunfo ao iniciar uma conversa entre pares?",
              options: [
                { label: "Partilhar observações práticas de terreno e tendências de mercado", score: 0 },
                { label: "Ligar pessoas e oferecer feedback operacional ou comercial franco", score: 1 },
                { label: "Histórico claro e quantificado pronto para liderança imediata", score: 2 }
              ]
            }
          ],
          verdicts: [
            {
              maxScore: 2,
              title: "Estratégia: Visibilidade Cumulativa (HoLI Newsletter + HoLI Networking)",
              summary: "Mantenha-se visível sem desgaste: foque-se na partilha semanal de valor e conversas autênticas antes de precisar de um favor.",
              steps: [
                "Passo 1: Subscreva a Newsletter HoLI e deixe 2 comentários relevantes por semana em posts de pares.",
                "Passo 2: Publique uma reflexão operacional concisa a cada 2 semanas no HoLI Networking.",
                "Passo 3: Realize 2 conversas informais de 15 minutos por mês com colegas do setor."
              ],
              safety: [
                "A consistência supera a intensidade: não desapareça 6 meses para voltar apenas quando procura emprego.",
                "Registe notas sobre cada conversa para que os acompanhamentos sejam genuinamente pessoais."
              ]
            },
            {
              maxScore: 4,
              title: "Estratégia: Diálogo Direcionado com Decisores (HoLI Networking + Apresentações Quentes)",
              summary: "Concentre-se em conversas de alto nível com líderes que enfrentam desafios que já dominou.",
              steps: [
                "Passo 1: Mapeie 15 organizações ou líderes com desafios de escala ou transformação.",
                "Passo 2: Interaja primeiro com as suas ideias e envie depois uma nota curta de 3 frases com contexto.",
                "Passo 3: Use o HoLI Networking para pedir apresentações quentes em vez de candidaturas frias."
              ],
              safety: [
                "Nunca venda serviços nem anexe currículo no pedido de ligação.",
                "Comece sempre com uma observação específica sobre o mercado ou desafio operacional do interlocutor."
              ]
            },
            {
              maxScore: 6,
              title: "Estratégia: Sprint Completo de Transição (HoLI Candidates + HoLI Jobs + Networking)",
              summary: "Ative simultaneamente as três salas HoLI para que recrutadores, líderes e pares identifiquem rapidamente o seu perfil.",
              steps: [
                "Passo 1: Publique uma apresentação clara e orientada para resultados dentro do HoLI Candidates.",
                "Passo 2: Acompanhe o HoLI Jobs diariamente e envie mensagem direta ao autor com 3 provas de impacto.",
                "Passo 3: Conduza 5 diálogos semanais via HoLI Networking para aceder a vagas não publicadas."
              ],
              safety: [
                "Evite candidaturas em massa nos portais: 80% da energia deve ir para canais humanos diretos.",
                "Adapte as suas 3 provas de impacto ao problema específico de P&L ou operações de cada líder."
              ]
            }
          ]
        }
      ],
      ment: [
        {
          id: "scope",
          type: "checklist",
          tab: "Liderança e Execução",
          kicker: "03.1 / MENTORIA ESTRATÉGICA E OPERACIONAL",
          heading: "Playbook de Âmbito de Liderança e Aceleração de Execução",
          intro: "Prepare-se para sessões de mentoria de alto impacto focadas em escalar equipas, dominar mecânicas de P&L e gerir complexidade multipaís.",
          checks: [
            "Definiu um resultado concreto de liderança ou operacional a alcançar em 90 dias.",
            "Mapeou os principais stakeholders (Finanças, Vendas, Operações, RH) e os seus incentivos.",
            "Identificou o principal gargalo que atrasa a execução da equipa ou o cumprimento de quotas.",
            "Reuniu KPIs de referência (conversão, latência, custo unitário, rotação) antes de procurar aconselhamento.",
            "Agendou uma cadência periódica de revisão para testar recomendações e medir impacto real."
          ],
          steps: [
            "Passo 1 — Diagnosticar com Dados: Traga factos e métricas de base, não apenas sintomas, para a mentoria.",
            "Passo 2 — Ajustar Padrões: Adapte ritmos operacionais comprovados à maturidade real da sua equipa.",
            "Passo 3 — Executar Rápido: Lance um piloto de 30 dias numa equipa ou região antes de expandir.",
            "Passo 4 — Calibrar: Reveja resultados, refine KPIs e documente o playbook repetível."
          ],
          safety: [
            "Um mentor partilha experiência e reconhecimento de padrões — nunca delegue o seu próprio julgamento.",
            "Evite copiar frameworks sem adaptação à cultura local e prontidão organizacional.",
            "Não sobrecarregue a equipa com 15 novos KPIs; foque-se nas 3–4 alavancas que movem resultados."
          ]
        },
        {
          id: "delegation",
          type: "quiz",
          tab: "Delegação vs. Gargalo",
          kicker: "03.2 / DIAGNÓSTICO DE ESCALA DE LIDERANÇA",
          heading: "Está a Escalar Autonomia ou a Tornar-se o Gargalo da Equipa?",
          intro: "Diagnostique como decisões, escalações e responsabilização fluem atualmente na sua equipa.",
          questions: [
            {
              q: "1. O que acontece quando ocorre uma exceção operacional de rotina enquanto está offline?",
              options: [
                { label: "A equipa aguarda a minha aprovação ou escala imediatamente", score: 0 },
                { label: "Líderes seniores resolvem 60–70% dos casos e escalam casos limite", score: 1 },
                { label: "Regras claras permitem que os responsáveis resolvam mais de 90% com autonomia", score: 2 }
              ]
            },
            {
              q: "2. Como revê o desempenho da equipa nas reuniões operacionais semanais?",
              options: [
                { label: "Percorremos linha a linha cada tarefa e atividade", score: 0 },
                { label: "Revemos dashboards, mas intervenho frequentemente nos detalhes de execução", score: 1 },
                { label: "Analisamos desvios em 3–5 KPIs de resultado e desbloqueamos causas-raiz", score: 2 }
              ]
            },
            {
              q: "3. Ao delegar uma nova iniciativa, o que entrega exatamente?",
              options: [
                { label: "Uma lista passo a passo de como eu próprio faria", score: 0 },
                { label: "O objetivo pretendido mais pontos de controlo intermédios frequentes", score: 1 },
                { label: "KPI de resultado claro, limites de orçamento/risco e total propriedade executiva", score: 2 }
              ]
            },
            {
              q: "4. Que parte da sua semana vai para crescimento estratégico vs. apagar fogos?",
              options: [
                { label: "Mais de 70% a apagar fogos e aprovar assuntos do dia a dia", score: 0 },
                { label: "Divisão aproximada 50/50 entre urgências e planeamento futuro", score: 1 },
                { label: "60%+ focado em estratégia, talento e alinhamento interfuncional", score: 2 }
              ]
            }
          ],
          verdicts: [
            {
              maxScore: 3,
              title: "Veredicto: Gargalo de Elevado Atrito — Passe de Executor a Arquiteto",
              summary: "A sua equipa depende de si como ponto central. Escalar mais irá esgotá-lo a menos que codifique limiares de decisão e delegue propriedade sobre resultados.",
              steps: [
                "Passo 1: Liste as 10 aprovações recorrentes na sua secretária e delegue 7 com limiares claros.",
                "Passo 2: Substitua reuniões de ponto de situação por um scorecard semanal de desvios de KPI em 1 página.",
                "Passo 3: Oriente os líderes a trazerem 2 soluções propostas — não problemas brutos — para cada 1:1."
              ],
              safety: [
                "Aceite algum desconforto inicial enquanto os líderes ganham músculo decisório sem retomar tarefas.",
                "Separe riscos reais de conformidade/finanças de meras preferências de estilo."
              ]
            },
            {
              maxScore: 6,
              title: "Veredicto: Escalador em Transição — Aperte Salvaguardas e Ritmo Operacional",
              summary: "Tem boas bases de delegação, mas escalações de casos limite ainda o puxam para o quotidiano operacional.",
              steps: [
                "Passo 1: Documente critérios explícitos de escalation (limiares de custo, SLA, impacto no cliente).",
                "Passo 2: Ligue líderes emergentes entre áreas para resolverem atritos horizontalmente.",
                "Passo 3: Proteja dois blocos semanais de 90 minutos para planeamento estratégico."
              ],
              safety: [
                "Evite adicionar camadas extra de reporte — simplifique métricas para manter a propriedade clara.",
                "Audite escalações recorrentes todos os meses: cada repetição sinaliza um SOP em falta."
              ]
            },
            {
              maxScore: 8,
              title: "Veredicto: Líder Operacional Escalável — Pronto para Âmbito Multi-Equipa",
              summary: "O seu ritmo operacional potencia execução autónoma mantendo visíveis riscos e desvios de KPI.",
              steps: [
                "Passo 1: Codifique a sua cadência operacional num playbook repetível para novos gestores.",
                "Passo 2: Foque a mentoria no desenvolvimento da próxima linha de líderes.",
                "Passo 3: Expanda iniciativas estratégicas multipaís ou entre diferentes P&Ls."
              ],
              safety: [
                "Mantenha-se suficientemente próximo de clientes e primeira linha para que os dashboards nunca mascarem a realidade.",
                "Teste periodicamente as premissas ao entrar em novos mercados."
              ]
            }
          ]
        },
        {
          id: "days90",
          type: "checklist",
          tab: "Playbook 90 Dias",
          kicker: "03.3 / INTEGRAÇÃO E TURNAROUND",
          heading: "Checklist de Integração Executiva nos Primeiros 90 Dias",
          intro: "Estruture os seus primeiros 90 dias numa nova função ou mandato alargado para construir confiança, diagnosticar a realidade e entregar vitórias rápidas.",
          checks: [
            "Dias 1–15: Realizou sessões 1:1 de escuta com reportes diretos, pares, Finanças e clientes-chave.",
            "Dias 15–30: Auditou os motores reais do P&L, saúde do pipeline e gargalos vs. apresentações.",
            "Dias 30–45: Alinhou com o sponsor/CEO as 3 prioridades mensuráveis para os Dias 45–90.",
            "Dias 45–60: Lançou 1–2 vitórias rápidas de alta visibilidade que removem atrito na primeira linha.",
            "Dias 60–90: Estabeleceu um ritmo operacional semanal/mensal repetível e fixou os KPIs da equipa."
          ],
          steps: [
            "Passo 1 (Dias 1–30): Escute, mapeie incentivos informais e verifique números base antes de reorganizar.",
            "Passo 2 (Dias 31–60): Resolva um gargalo visível para ganhar credibilidade junto da equipa e liderança.",
            "Passo 3 (Dias 61–90): Apresente um roteiro claro a 6 meses apoiado por dados piloto e necessidades de recursos."
          ],
          safety: [
            "Nunca critique decisões anteriores ou predecessores — diagnostique sistemas com objetividade e olhe em frente.",
            "Evite reestruturações bruscas no Mês 1 antes de compreender dependências ocultas."
          ]
        }
      ],
      coach: [
        {
          id: "shift",
          type: "checklist",
          tab: "Mudança e Safety Net",
          kicker: "04.1 / COACHING DE CARREIRA E PERFORMANCE",
          heading: "Checklist de Mudança de Carreira e Safety Net de Decisão",
          intro: "Quer seja especialista ou líder sénior, utilize este diagnóstico antes de tomar uma decisão irreversível de carreira.",
          checks: [
            "Separou cansaço temporário por carga de trabalho de desalinhamento estrutural genuíno com a função.",
            "Listou as 5 principais competências transferíveis apoiadas por métricas (receitas, poupanças, rapidez, escala).",
            "Validou hipóteses sobre o setor ou função alvo através de pelo menos 3 conversas exploratórias entre pares.",
            "Calculou margem financeira e horizonte temporal para uma transição deliberada e sem pressa.",
            "Definiu 3 critérios inegociáveis (âmbito, autonomia, cultura, compensação) para o próximo capítulo."
          ],
          steps: [
            "Passo 1 — Pausa e Auditoria: Avalie níveis de energia e causas-raiz de atrito antes de atualizar o CV.",
            "Passo 2 — Traduza o Domínio: Elimine jargão interno e expresse o seu valor em linguagem universal de negócio.",
            "Passo 3 — Teste o Mercado: Tenha diálogos exploratórios sem atrito antes de se comprometer com um único caminho.",
            "Passo 4 — Execute com Foco: Concentre energia diária em canais de elevada confiança em vez de candidaturas em massa."
          ],
          safety: [
            "Nunca tome decisões permanentes de saída no pico de burnout agudo — recupere primeiro clareza.",
            "Não confunda mudar de empregador com resolver desalinhamento funcional se a mecânica do cargo for idêntica.",
            "Mantenha um registo estruturado de decisão para que a pressão imediata não anule os seus inegociáveis."
          ]
        },
        {
          id: "matrix",
          type: "quiz",
          tab: "Matriz: Ficar, Pivotar ou Sair",
          kicker: "04.2 / DIAGNÓSTICO ESTRATÉGICO DE CARREIRA",
          heading: "Ficar e Otimizar, Pivotar Internamente ou Sair para o Mercado?",
          intro: "Avalie os 4 motores estruturais de impulso profissional para tomar uma decisão clara e racional.",
          questions: [
            {
              q: "1. Quão acentuada é a sua curva de aprendizagem e desenvolvimento hoje?",
              options: [
                { label: "Plana há 12+ meses — repetindo os mesmos problemas sem novo âmbito", score: 2 },
                { label: "Moderada — aprendo em áreas pontuais, mas o crescimento central abrandou", score: 1 },
                { label: "Forte — construindo ativamente competências de alto valor e liderança", score: 0 }
              ]
            },
            {
              q: "2. Quão alinhados estão os seus valores e estilo de trabalho com a liderança sénior?",
              options: [
                { label: "Atrito fundamental em ética, confiança ou cultura operacional", score: 2 },
                { label: "Misto — a equipa próxima é sólida, mas a direção global é pouco clara", score: 1 },
                { label: "Alinhado — confiança mútua e patrocínio executivo construtivo", score: 0 }
              ]
            },
            {
              q: "3. Existe um caminho realista para ampliar âmbito ou compensação internamente em 6 meses?",
              options: [
                { label: "Não — teto estrutural ou congelamento de promoções bloqueiam a progressão", score: 2 },
                { label: "Possível — exige propor um novo mandato interfuncional", score: 1 },
                { label: "Sim — próximo passo já em discussão concreta", score: 0 }
              ]
            },
            {
              q: "4. Como afeta a função atual a sua energia sustentada e saúde?",
              options: [
                { label: "Exaustão crónica que fins de semana e férias já não restauram", score: 2 },
                { label: "Picos periódicos de stress, geríveis com melhores limites", score: 1 },
                { label: "Intensidade sustentável com forte motivação intrínseca", score: 0 }
              ]
            }
          ],
          verdicts: [
            {
              maxScore: 2,
              title: "Veredicto: FICAR E MULTIPLICAR — Maximize a Sua Plataforma Atual",
              summary: "A sua posição atual ainda oferece aprendizagem, confiança e potencial. Foque-se em aumentar visibilidade e negociar projetos de maior alavancagem.",
              steps: [
                "Passo 1: Identifique uma iniciativa interfuncional de alta visibilidade para liderar este trimestre.",
                "Passo 2: Documente vitórias quantificadas todos os meses para reforçar avaliações anuais.",
                "Passo 3: Mantenha relações externas ativas sem apressar uma mudança desnecessária."
              ],
              safety: [
                "Não deixe um ambiente de alta confiança apenas por um pequeno aumento salarial de curto prazo.",
                "Proteja limites para que o alto desempenho não se transforme em sobrecarga silenciosa."
              ]
            },
            {
              maxScore: 5,
              title: "Veredicto: NEGOCIAR UM PIVOT INTERNO — Redesenhe o Âmbito Antes de Sair",
              summary: "Tem capital organizacional que vale a pena alavancar. Antes de começar do zero fora, proponha um mandato redesenhado ou movimento lateral.",
              steps: [
                "Passo 1: Escreva um business case de 1 página para redesenhar a função ou liderar um projeto transversal.",
                "Passo 2: Teste recetividade com o seu sponsor enquanto faz 3 sondagens discretas de mercado.",
                "Passo 3: Defina um ponto de verificação a 90 dias: se o âmbito interno não avançar, ative pesquisa externa."
              ],
              safety: [
                "Ancore a proposta no ROI para a empresa, nunca no tédio pessoal.",
                "Evite ultimatos antes de ter clareza real sobre alternativas externas."
              ]
            },
            {
              maxScore: 8,
              title: "Veredicto: SAÍDA EXTERNA DELIBERADA — Construa Margem e Execute a Transição",
              summary: "Teto estrutural, desalinhamento cultural ou desgaste crónico indicam que é hora de arquitetar uma saída planeada a partir de uma posição de força.",
              steps: [
                "Passo 1: Fixe os seus 3 critérios inegociáveis e margem financeira antes de iniciar entrevistas.",
                "Passo 2: Reformule CV e LinkedIn em torno de resultados transferíveis de P&L e operações.",
                "Passo 3: Ative canais de pares de alta confiança (incluindo HoLI) para apresentações quentes."
              ],
              safety: [
                "Nunca se demita impulsivamente sem um plano, salvo risco imediato para a saúde.",
                "Avalie cuidadosamente futuros empregadores nos pontos exatos de atrito que está a deixar."
              ]
            }
          ]
        },
        {
          id: "offer",
          type: "checklist",
          tab: "Avaliador de Oferta",
          kicker: "04.3 / NEGOCIAÇÃO E DUE DILIGENCE",
          heading: "Checklist de Due Diligence de Oferta Executiva e Mandato",
          intro: "Antes de assinar uma oferta sénior, verifique se a autoridade real, os recursos e as métricas de sucesso correspondem ao título no papel.",
          checks: [
            "Clarificou a autoridade exata de decisão (contratação, aprovação de orçamento, fornecedores, alavancas de P&L).",
            "Confirmou patrocínio executivo e alinhamento entre pares-chave (Finanças, Vendas, Operações, Produto).",
            "Definiu por escrito KPIs explícitos de sucesso a 6 e 12 meses com o líder contratante.",
            "Auditou maturidade da equipa, lacunas de quadro e dívida técnica ou operacional herdada.",
            "Avaliou toda a estrutura de compensação (fixo, realismo do variável, incentivos de longo prazo, cláusulas de saída)."
          ],
          steps: [
            "Passo 1: Pergunte ao hiring manager: «O que tem de ser verdade daqui a 6 meses para considerar esta contratação um sucesso absoluto?»",
            "Passo 2: Fale com pelo menos 2 futuros pares para identificar atritos ocultos antes de assinar.",
            "Passo 3: Negocie âmbito, recursos e compensação como um pacote único integrado."
          ],
          safety: [
            "Nunca aceite um cargo de turnaround sem o mandato e orçamento necessários para executá-lo.",
            "Trate promessas vagas de bónus ou «depois vemos os recursos» como alertas vermelhos."
          ]
        }
      ]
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
    pillars: {
      auto: [
        {
          id: "hybrid",
          type: "checklist",
          tab: "AI vs. Excel/VBA Hibrid",
          kicker: "01.1 / AUTOMATIZARE & FLUXURI HIBRIDE",
          heading: "Checklist de Pregătire: AI vs. Excel/VBA Hibrid",
          intro: "Înainte de a investi în licențe AI, infrastructură GPU sau macro-uri personalizate, validează unde se termină logica deterministă și unde începe sinteza generativă.",
          checks: [
            "Ai cuantificat orele manuale săptămânale consumate pe raportare recurentă, formatare sau curățare de date.",
            "Ai separat sarcinile deterministe (peste 50.000 de rânduri, matematică financiară strictă, layout-uri PPT/Word exacte) de sinteza cognitivă.",
            "Ai calculat TCO-ul real: credite API/licențe externe sau hardware/răcire/energie internă versus orele economisite verificate.",
            "Ai standardizat schemele datelor de intrare astfel încât Excel/Power Query/VBA să proceseze fără corecții manuale.",
            "Ai definit puncte clare de verificare umană (human-in-the-loop) înainte ca orice raport executiv să fie distribuit.",
            "Ai verificat limitele de confidențialitate și conformitate pentru datele operaționale sau financiare sensibile."
          ],
          steps: [
            "Pasul 1 — Întâi Procesul: Elimină coloanele redundante, aprobările inutile și metricii morți înainte de automatizare.",
            "Pasul 2 — Nucleu Determinist: Construiește fluxuri Excel/Power Query/VBA pentru calcule tabulare grele și formate exacte.",
            "Pasul 3 — Stratul AI: Conectează agenți AI pentru a rezuma variațiile, redacta comentarii și semnala anomalii operaționale.",
            "Pasul 4 — Audit & Scalare: Măsoară timpul economisit (de la ore la minute) și blochează controlul versiunilor."
          ],
          safety: [
            "Nu automatiza niciodată un proces defect — vei genera doar erori la o viteză mai mare.",
            "Nu te baza niciodată exclusiv pe AI probabilistic pentru reconcilieri financiare de peste 50.000 de rânduri sau șabloane corporative stricte.",
            "Nu încărca niciodată date confidențiale, ale clienților sau date personale (PII) în platforme AI publice neaprobate."
          ]
        },
        {
          id: "agentic",
          type: "quiz",
          tab: "Gen AI vs. Agentic AI",
          kicker: "01.2 / DIAGNOSTIC DE ARHITECTURĂ",
          heading: "Generative AI vs. Agentic AI — De Ce Ai Nevoie cu Adevărat?",
          intro: "Răspunde la 5 întrebări operaționale pentru a determina dacă fluxul tău cere reguli deterministe, un copilot Generative AI sau un sistem Agentic AI în mai mulți pași.",
          questions: [
            {
              q: "1. Cât de previzibile sunt regulile și pașii acestui flux de lucru?",
              options: [
                { label: "100% formule fixe, tabele sau reguli stricte de formatare", score: 0 },
                { label: "Date de intrare structurate, dar rezultatul cere redactare, rezumare sau sinteză", score: 1 },
                { label: "Rutare dinamică în mai mulți pași în funcție de context schimbător și excepții", score: 2 }
              ]
            },
            {
              q: "2. Trebuie ca sistemul să declanșeze acțiuni în aplicații externe (ERP, CRM, Email, API-uri)?",
              options: [
                { label: "Nu — totul rămâne în fișiere Excel sau documente locale", score: 0 },
                { label: "Nu — un om copiază sau revizuiește textul ori analiza generată", score: 1 },
                { label: "Da — trebuie să interogheze sisteme, să actualizeze date și să înlănțuie acțiuni automat", score: 2 }
              ]
            },
            {
              q: "3. Care este toleranța ta la variația probabilistă în rezultatul final?",
              options: [
                { label: "Zero — cifrele financiare sau de reglementare trebuie să fie 100% deterministe", score: 0 },
                { label: "Moderată — verificarea umană corectează nuanțele înainte de publicare", score: 1 },
                { label: "Controlată prin guardrail-uri — autonomie limitată cu verificare automată", score: 2 }
              ]
            },
            {
              q: "4. Câte sisteme sau surse de date trebuie reconciliate per sarcină?",
              options: [
                { label: "1–2 exporturi CSV/Excel standardizate", score: 0 },
                { label: "2–3 documente, e-mailuri sau baze de cunoștințe", score: 1 },
                { label: "4 sau mai multe sisteme live care cer căutări iterative și ramificare decizională", score: 2 }
              ]
            },
            {
              q: "5. Ce capacitate de guvernanță are echipa ta în acest moment?",
              options: [
                { label: "Administrare de bază a fișierelor Excel, fără monitorizare API", score: 0 },
                { label: "Standarde de prompt-uri și validare umană înainte de utilizarea externă", score: 1 },
                { label: "Jurnale de audit, reguli de fallback, limite de rată și testare în sandbox", score: 2 }
              ]
            }
          ],
          verdicts: [
            {
              maxScore: 3,
              title: "Verdict: Automatizare Deterministă Întâi (Excel / Power Query / VBA / Python)",
              summary: "NU ai nevoie de Agentic AI. Blocajul tău ține de procesarea structurată a datelor și repetabilitate — scripturile deterministe oferă 100% acuratețe la cost marginal aproape zero.",
              steps: [
                "Pasul 1: Standardizează coloanele de intrare și elimină pașii manuali de copy-paste.",
                "Pasul 2: Automatizează calculele și formatarea prin Power Query, VBA sau scripturi deterministe.",
                "Pasul 3: Adaugă un prompt simplu de Generative AI doar peste cifre deja verificate."
              ],
              safety: [
                "Evită să plătești agenți AI autonomi pentru calcule pe care Excel sau SQL le rezolvă determinist în 2 secunde.",
                "Blochează structura șabloanelor astfel încât modificarea unei coloane să nu strice silențios macro-urile."
              ]
            },
            {
              maxScore: 7,
              title: "Verdict: Nucleu Hibrid + Copilot Generative AI (Human-in-the-Loop)",
              summary: "Ai nevoie de Generative AI combinat cu date structurate — NU de agenți complet autonomi. Folosește instrumente deterministe pentru cifre și Gen AI pentru sinteză și explicații.",
              steps: [
                "Pasul 1: Păstrează toate calculele KPI în tabele deterministe sau rapoarte BI.",
                "Pasul 2: Trimite metrici curate în prompt-uri structurate Gen AI pentru comentarii executive.",
                "Pasul 3: Păstrează o aprobare umană obligatorie înainte de distribuirea externă a analizelor."
              ],
              safety: [
                "Nu lăsa niciodată Gen AI să inventeze sau să recalculeze totaluri financiare brute.",
                "Elimină datele personale (PII) și identificatorii confidențiali înainte de a trimite prompt-uri către modele externe."
              ]
            },
            {
              maxScore: 10,
              title: "Verdict: Agentic AI Limitat (Orchestrare Multi-Pas + Guardrail-uri)",
              summary: "Fluxul tău justifică Agentic AI: traversează mai multe sisteme, decizii dinamice și căutări iterative — cu condiția să impui porți stricte de aprobare și audit.",
              steps: [
                "Pasul 1: Definește permisiuni explicite per instrument (întâi doar citire; scriere doar cu aprobare).",
                "Pasul 2: Construiește verificări deterministe între pașii agentului pentru a opri halucinațiile în lanț.",
                "Pasul 3: Lansează pe un singur flux delimitat timp de 30 de zile și măsoară rata excepțiilor și TCO-ul API/token."
              ],
              safety: [
                "Nu acorda niciodată permisiuni nelimitate de scriere, ștergere sau trimitere fără praguri de aprobare umană.",
                "Setează bugete stricte de tokeni/API și limite de buclă pentru ca un agent să nu se blocheze sau să depășească costurile."
              ]
            }
          ]
        },
        {
          id: "tco",
          type: "quiz",
          tab: "Audit TCO & ROI",
          kicker: "01.3 / AUDIT FINANCIAR ȘI DE INFRASTRUCTURĂ",
          heading: "Verificare Reală TCO & ROI în AI — Lansezi, Pilotezi sau Oprești?",
          intro: "Evaluează dacă o inițiativă AI creează valoare operațională netă reală după ce incluzi licențele, mentenanța și riscurile.",
          questions: [
            {
              q: "1. Câte ore săptămânale verificate va economisi această automatizare la nivelul echipei?",
              options: [
                { label: "Sub 3 ore/săptămână (comoditate ocazională)", score: 0 },
                { label: "Între 3 și 12 ore/săptămână de muncă operațională recurentă", score: 1 },
                { label: "Peste 15 ore/săptămână sau elimină un blocaj critic de venituri/SLA", score: 2 }
              ]
            },
            {
              q: "2. Care este amprenta completă de infrastructură și licențiere?",
              options: [
                { label: "Licențe enterprise scumpe per utilizator sau hardware GPU/răcire locală dedicată", score: 0 },
                { label: "API cu plată per utilizare sau licențe existente cu cost adițional redus", score: 1 },
                { label: "Cost marginal aproape zero folosind serverless/edge workers sau infrastructura actuală", score: 2 }
              ]
            },
            {
              q: "3. Cât de curate și accesibile sunt datele de bază astăzi?",
              options: [
                { label: "Împrăștiate în PDF-uri, scanări neindexate și fișiere contradictorii", score: 0 },
                { label: "În mare parte structurate, necesită curățare moderată înainte de integrare", score: 1 },
                { label: "Curate, structurate și accesibile prin exporturi standard sau API-uri", score: 2 }
              ]
            },
            {
              q: "4. Cine deține mentenanța atunci când se schimbă prompt-urile, schemele sau regulile de business?",
              options: [
                { label: "Niciun responsabil desemnat — depinde de timpul liber al unui pasionat", score: 0 },
                { label: "Responsabilitate comună a echipei cu proceduri (SOP) documentate", score: 1 },
                { label: "Proprietar operațional clar + control versiuni + procedură de rezervă", score: 2 }
              ]
            }
          ],
          verdicts: [
            {
              maxScore: 3,
              title: "Verdict: OPREȘTE & SIMPLIFICĂ — Rezolvă Întâi Procesul și Igiena Datelor",
              summary: "În acest moment, TCO-ul și efortul de mentenanță depășesc câștigurile estimate. Curăță structura datelor și elimină pașii redundanți înainte de a cumpăra instrumente AI.",
              steps: [
                "Pasul 1: Cartografiază fluxul actual și taie 30% din pașii de raportare fără valoare adăugată.",
                "Pasul 2: Consolidează datele de intrare într-o singură sursă curată de adevăr.",
                "Pasul 3: Re-evaluează ROI-ul peste 60 de zile după verificarea orelor de bază și a calității datelor."
              ],
              safety: [
                "Nu cumpăra licențe anuale per utilizator înainte de a demonstra adopția pe un plan gratuit sau pay-as-you-go.",
                "Atenție la costurile ascunse de hardware, răcire și mentenanță tehnică în implementările locale."
              ]
            },
            {
              maxScore: 5,
              title: "Verdict: PILOT CONTROLAT DE 30 DE ZILE — Demonstrează Economia Netă",
              summary: "Caz de utilizare promițător cu fricțiune moderată. Rulează un pilot limitat la 30 de zile cu KPI de bază clari înainte de extinderea completă.",
              steps: [
                "Pasul 1: Măsoară timpul de bază exact și rata de eroare în Săptămâna 1.",
                "Pasul 2: Rulează fluxul asistat de AI cu 2–3 utilizatori cheie în Săptămânile 2–3.",
                "Pasul 3: Scalează doar dacă economia netă depășește de cel puțin 3 ori timpul de configurare și verificare."
              ],
              safety: [
                "Măsoară onest timpul de corectare: dacă repararea rezultatului AI durează cât munca manuală, schimbă abordarea.",
                "Documentează procedurile (SOP) în timpul pilotului astfel încât fluxul să supraviețuiască schimbărilor de personal."
              ]
            },
            {
              maxScore: 8,
              title: "Verdict: UNDĂ VERDE PENTRU EXECUȚIE — Arhitectură cu ROI Ridicat",
              summary: "Economie solidă, date curate și responsabilitate clară. Implementează imediat și blochează indicatorii de guvernanță pentru a susține randamentul.",
              steps: [
                "Pasul 1: Lansează în producție cu validare strictă a datelor de intrare și alerte de eroare.",
                "Pasul 2: Instruiește echipa folosind un ghid de 1 pagină și prompt-uri standardizate.",
                "Pasul 3: Revizuiește trimestrial TCO-ul și realocă orele economisite către activități comerciale cu marjă mare."
              ],
              safety: [
                "Păstrează documentată o procedură manuală de rezervă în cazul în care un API extern are întreruperi.",
                "Auditează lunar acuratețea rezultatelor pentru a preveni devierile silențioase."
              ]
            }
          ]
        }
      ],
      holi: [
        {
          id: "sprint",
          type: "checklist",
          tab: "Sprint Vizibilitate & Rețea",
          kicker: "02.1 / ECOSISTEMUL HUMANS OF LINKED IN (HoLI)",
          heading: "Sprint de Vizibilitate, Networking și Oportunități",
          intro: "Construiește vizibilitate bazată pe încredere în ecosistemul Humans of Linked In astfel încât oportunitățile să te găsească înainte de a ajunge pe portalurile aglomerate.",
          checks: [
            "Ai reformulat headline-ul și rezumatul în jurul rezultatelor de business măsurabile, nu al titlurilor interne.",
            "Te-ai abonat la newsletter-ul Humans of Linked In (HoLI) pentru a rămâne conectat la cadre practice de tranziție.",
            "Ai intrat în HoLI Networking și ți-ai prezentat aria de expertiză și propunerea de valoare.",
            "Ai activat alertele în HoLI Jobs și ți-ai prezentat profilul țintă în HoLI Candidates (dacă ești în tranziție).",
            "Ai trimis săptămâna aceasta 3 mesaje personalizate de conectare fără pitch comercial către colegi sau lideri.",
            "Ai lăsat un comentariu valoros la postarea unui coleg în loc să derulezi pasiv."
          ],
          steps: [
            "Pasul 1 — Clarifică Semnalul: Spune limpede ce probleme rezolvi și în ce piețe sau funcțiuni.",
            "Pasul 2 — Intră în Comunități: Alătură-te grupurilor HoLI Networking, HoLI Jobs și HoLI Candidates pentru dialog cu profesioniști activi.",
            "Pasul 3 — Oferă Înainte să Ceri: Împărtășește mai întâi semnale din piață, recomandări sau feedback constructiv.",
            "Pasul 4 — Transformă în Dialog: Mută discuțiile relevante din comentarii în conversații scurte de 15 minute între egali."
          ],
          safety: [
            "Nu aștepta o urgență profesională pentru a construi relații de încredere.",
            "Evită mesajele generice copy-paste sau atașarea CV-ului chiar din primul mesaj.",
            "Protejează-ți credibilitatea — recomandă doar profesioniști în munca cărora ai încredere reală."
          ]
        },
        {
          id: "signal",
          type: "checklist",
          tab: "Audit Semnal Profil",
          kicker: "02.2 / POZIȚIONARE EXECUTIVĂ",
          heading: "Audit Profil LinkedIn: Semnal vs. Zgomot",
          intro: "Decidenții scanează un profil în sub 10 secunde. Verifică dacă profilul tău transmite impact comercial/operațional clar sau zgomot corporativ intern.",
          checks: [
            "Headline-ul indică expertiza, anvergura și valoarea în business — fără clișee precum 'pasionat' sau 'vizionar'.",
            "Secțiunea Despre începe cu o teză executivă de 3 rânduri susținută de 3–4 realizări cuantificate.",
            "Punctele din experiență încep cu rezultate (venituri, economii, viteză, scalare), nu cu fișa postului.",
            "Secțiunea Recomandate (Featured) arată dovezi concrete: articole, metodologii, prezentări sau studii de caz.",
            "Competențele și validările sunt aliniate cu următorul rol țintă, nu cu sarcini de acum 10 ani."
          ],
          steps: [
            "Pasul 1: Elimină acronimele interne de companie care nu înseamnă nimic pentru decidenții externi.",
            "Pasul 2: Cuantifică anvergura (buget, echipă, țări, venituri, îmbunătățiri SLA) în fiecare rol senior.",
            "Pasul 3: Roagă 2 colegi de încredere să îți citească headline-ul și să rezume într-o propoziție ce faci."
          ],
          safety: [
            "Nu divulga niciodată date financiare confidențiale, nume de clienți sau KPI proprietari.",
            "Evită postura de urgență pe 'Open to Work' — ancorează-ți discursul în capabilități și disponibilitate."
          ]
        },
        {
          id: "outreach",
          type: "quiz",
          tab: "Selector Canal HoLI",
          kicker: "02.3 / STRATEGIE DE NETWORKING",
          heading: "Ce Canal HoLI și Cadență de Abordare se Potrivesc Obiectivului Tău?",
          intro: "Identifică combinația cu cel mai mare impact dintre grupurile Humans of Linked In și acțiunile săptămânale în funcție de obiectivul tău actual.",
          questions: [
            {
              q: "1. Care este obiectivul tău principal în următoarele 60 de zile?",
              options: [
                { label: "Extinderea rețelei de profesioniști și a informațiilor din piață fiind stabil în rolul actual", score: 0 },
                { label: "Explorarea de advisory strategic, parteneriate B2B sau mutări executive selective", score: 1 },
                { label: "Tranziție profesională activă — obținerea rapidă a rolului potrivit", score: 2 }
              ]
            },
            {
              q: "2. Cât timp săptămânal poți aloca pentru networking de încredere?",
              options: [
                { label: "30–45 minute/săptămână (interacțiuni săptămânale focusate)", score: 0 },
                { label: "1,5–2 ore/săptămână (abordare țintită + interacțiune de calitate)", score: 1 },
                { label: "4+ ore/săptămână (sprint zilnic structurat pe canale directe)", score: 2 }
              ]
            },
            {
              q: "3. Care este cel mai puternic atu al tău când pornești o conversație între egali?",
              options: [
                { label: "Împărtășirea de observații practice din teren și tendințe din piață", score: 0 },
                { label: "Conectarea oamenilor și oferirea de feedback operațional sau comercial sincer", score: 1 },
                { label: "Istoric clar și cuantificat, pregătit pentru impact imediat în leadership", score: 2 }
              ]
            }
          ],
          verdicts: [
            {
              maxScore: 2,
              title: "Strategie: Vizibilitate Cumulativă (HoLI Newsletter + HoLI Networking)",
              summary: "Rămâi vizibil fără epuizare: concentrează-te pe împărtășirea săptămânală de valoare și conversații autentice înainte de a avea nevoie de un ajutor.",
              steps: [
                "Pasul 1: Abonează-te la Newsletter-ul HoLI și lasă 2 comentarii de substanță pe săptămână la postările colegilor.",
                "Pasul 2: Publică o observație operațională concisă la fiecare 2 săptămâni în HoLI Networking.",
                "Pasul 3: Poartă 2 discuții informale de 15 minute pe lună cu profesioniști din domeniu."
              ],
              safety: [
                "Consecvența bate intensitatea — nu dispărea 6 luni pentru a reveni doar când cauți un job.",
                "Notează ideile cheie din fiecare discuție pentru ca mesajele ulterioare să fie cu adevărat personale."
              ]
            },
            {
              maxScore: 4,
              title: "Strategie: Dialog Țintit cu Decidenți (HoLI Networking + Introduceri Calde)",
              summary: "Concentrează-te pe schimburi de idei la nivel înalt cu lideri care rezolvă provocări pe care tu le-ai stăpânit deja.",
              steps: [
                "Pasul 1: Identifică 15 organizații sau lideri cu provocări de scalare sau transformare.",
                "Pasul 2: Interacționează întâi cu ideile lor, apoi trimite un mesaj scurt de 3 propoziții cu context.",
                "Pasul 3: Folosește HoLI Networking pentru a cere introduceri calde în locul aplicărilor reci."
              ],
              safety: [
                "Nu vinde niciodată servicii și nu atașa CV-ul în cererea de conectare.",
                "Începe întotdeauna cu o observație specifică despre piața sau provocarea lor operațională."
              ]
            },
            {
              maxScore: 6,
              title: "Strategie: Sprint Complet de Tranziție (HoLI Candidates + HoLI Jobs + Networking)",
              summary: "Activează simultan toate cele trei spații HoLI astfel încât recrutorii, managerii și colegii să îți potrivească rapid profilul.",
              steps: [
                "Pasul 1: Publică o prezentare clară, orientată pe rezultate, în HoLI Candidates.",
                "Pasul 2: Urmărește zilnic HoLI Jobs și scrie direct autorului cu 3 dovezi relevante de impact.",
                "Pasul 3: Poartă 5 dialoguri săptămânale prin HoLI Networking pentru a accesa roluri nepublicate."
              ],
              safety: [
                "Evită aplicările în masă pe portaluri — 80% din energie trebuie să meargă către canale umane directe.",
                "Adaptează cele 3 dovezi de impact la problema specifică de P&L sau operațiuni a fiecărui lider."
              ]
            }
          ]
        }
      ],
      ment: [
        {
          id: "scope",
          type: "checklist",
          tab: "Leadership & Execuție",
          kicker: "03.1 / MENTORAT STRATEGIC ȘI OPERAȚIONAL",
          heading: "Playbook de Anvergură în Leadership și Accelerare a Execuției",
          intro: "Pregătește-te pentru sesiuni de mentorat cu impact ridicat axate pe scalarea echipelor, mecanica P&L și gestionarea complexității multi-țară.",
          checks: [
            "Ai definit un obiectiv concret de leadership sau operațional de atins în 90 de zile.",
            "Ai cartografiat stakeholderii cheie (Finanțe, Vânzări, Operațiuni, HR) și stimulentele lor principale.",
            "Ai identificat cel mai mare blocaj care încetinește execuția echipei sau atingerea cotelor.",
            "Ai strâns KPI-ii de bază (conversie, timpi de răspuns, cost unitar, fluctuație) înainte de a cere sfaturi.",
            "Ai stabilit o cadență recurentă de revizuire pentru a testa recomandările și a măsura impactul real."
          ],
          steps: [
            "Pasul 1 — Diagnostic pe Date: Adu fapte și metrici de bază, nu doar simptome, în sesiunea de mentorat.",
            "Pasul 2 — Adaptarea Modelelor: Calibrează ritmurile operaționale validate la maturitatea reală a echipei tale.",
            "Pasul 3 — Execuție Rapidă: Rulează un pilot de 30 de zile pe o echipă sau regiune înainte de extindere.",
            "Pasul 4 — Calibrare: Analizează rezultatele, ajustează KPI-ii și documentează procesul repetabil."
          ],
          safety: [
            "Un mentor împărtășește experiență și recunoașterea tiparelor — nu externaliza niciodată propria judecată de lider.",
            "Evită copierea mecanică a cadrelor fără adaptare la cultura locală și pregătirea organizației.",
            "Nu supraîncărca echipa cu 15 KPI noi simultan; concentrează-te pe cele 3–4 pârghii care mișcă rezultatele."
          ]
        },
        {
          id: "delegation",
          type: "quiz",
          tab: "Delegare vs. Blocaj",
          kicker: "03.2 / DIAGNOSTIC DE SCALARE ÎN LEADERSHIP",
          heading: "Scalezi Asumarea Echipei sau Devii Blocajul Principal?",
          intro: "Diagnostichează modul în care deciziile, escaladările și responsabilitatea circulă acum în echipa ta.",
          questions: [
            {
              q: "1. Ce se întâmplă când apare o excepție operațională de rutină cât timp ești offline?",
              options: [
                { label: "Echipa așteaptă aprobarea mea sau escaladează imediat problema", score: 0 },
                { label: "Liderii seniori rezolvă 60–70% din cazuri și escaladează situațiile limită", score: 1 },
                { label: "Reguli clare permit responsabililor să rezolve peste 90% autonom", score: 2 }
              ]
            },
            {
              q: "2. Cum analizezi performanța în ședințele operaționale săptămânale?",
              options: [
                { label: "Parcurgem linie cu linie fiecare sarcină și activitate", score: 0 },
                { label: "Analizăm dashboard-uri, dar intervin des în detaliile de execuție", score: 1 },
                { label: "Analizăm variațiile pe 3–5 KPI de rezultat și deblocăm cauzele rădăcină", score: 2 }
              ]
            },
            {
              q: "3. Când delegi o inițiativă nouă, ce predai concret?",
              options: [
                { label: "O listă pas cu pas despre cum aș face-o eu însumi", score: 0 },
                { label: "Obiectivul dorit plus verificări intermediare frecvente", score: 1 },
                { label: "KPI de rezultat clar, limite de buget/risc și asumare completă a execuției", score: 2 }
              ]
            },
            {
              q: "4. Cât din săptămâna ta merge către creștere strategică vs. stingerea incendiilor?",
              options: [
                { label: "Peste 70% stingere de incendii și aprobări zilnice", score: 0 },
                { label: "Aproximativ 50/50 între urgențe și planificare", score: 1 },
                { label: "60%+ concentrat pe strategie, oameni și aliniere interfuncțională", score: 2 }
              ]
            }
          ],
          verdicts: [
            {
              maxScore: 3,
              title: "Verdict: Blocaj cu Fricțiune Ridicată — Treci de la Executant la Arhitect",
              summary: "Echipa depinde de tine ca punct central de decizie. Scalarea ulterioară te va epuiza dacă nu codifici praguri de decizie și nu delegi asumarea rezultatelor.",
              steps: [
                "Pasul 1: Listează primele 10 aprobări recurente de pe biroul tău și deleagă 7 cu praguri clare.",
                "Pasul 2: Înlocuiește ședințele de status cu un scorecard săptămânal de 1 pagină pe variații KPI.",
                "Pasul 3: Antrenează liderii să vină cu 2 soluții propuse — nu cu probleme brute — la fiecare 1:1."
              ],
              safety: [
                "Acceptă disconfortul pe termen scurt cât timp liderii își formează reflexul decizional — nu le lua sarcinile înapoi.",
                "Separă riscurile reale de conformitate/finanțe de simplele preferințe de stil."
              ]
            },
            {
              maxScore: 6,
              title: "Verdict: Lider în Tranziție — Strânge Guardrail-urile și Ritmul Operațional",
              summary: "Ai baze solide de delegare, dar escaladările pe cazuri limită încă te trag înapoi în activitatea zilnică.",
              steps: [
                "Pasul 1: Documentează criterii explicite de escaladare (praguri de cost, SLA, impact client).",
                "Pasul 2: Conectează liderii emergenți între departamente pentru a rezolva fricțiunile orizontal.",
                "Pasul 3: Protejează două blocuri săptămânale de 90 de minute pentru planificare strategică."
              ],
              safety: [
                "Evită adăugarea de straturi suplimentare de raportare — simplifică metricii ca asumarea să rămână clară.",
                "Auditează lunar escaladările recurente: fiecare repetare semnalează o procedură (SOP) lipsă."
              ]
            },
            {
              maxScore: 8,
              title: "Verdict: Lider Operațional Scalabil — Pregătit pentru Anvergură Multi-Echipă",
              summary: "Ritmul tău operațional susține execuția autonomă, păstrând totodată vizibile riscurile și variațiile KPI.",
              steps: [
                "Pasul 1: Codifică cadența ta operațională într-un playbook repetabil pentru managerii noi.",
                "Pasul 2: Concentrează energia de mentorat pe dezvoltarea următorului nivel de lideri.",
                "Pasul 3: Extinde inițiativele strategice multi-țară sau pe mai multe linii de P&L."
              ],
              safety: [
                "Rămâi suficient de aproape de semnalele clienților și ale primei linii încât dashboard-urile să nu mascheze realitatea.",
                "Testează periodic ipotezele atunci când intri pe piețe noi."
              ]
            }
          ]
        },
        {
          id: "days90",
          type: "checklist",
          tab: "Playbook 90 Zile",
          kicker: "03.3 / INTEGRARE ȘI REDRESARE",
          heading: "Checklist de Integrare Executivă în Primele 90 de Zile",
          intro: "Structurează-ți primele 90 de zile într-un rol nou sau mandat extins pentru a construi încredere, a diagnostica realitatea și a livra rezultate rapide.",
          checks: [
            "Zilele 1–15: Ai purtat sesiuni 1:1 de ascultare cu subordonații direcți, colegii, Finanțele și clienții cheie.",
            "Zilele 15–30: Ai auditat motoarele reale ale P&L-ului, sănătatea pipeline-ului și blocajele față de prezentări.",
            "Zilele 30–45: Ai aliniat cu sponsorul/CEO-ul primele 3 priorități măsurabile pentru Zilele 45–90.",
            "Zilele 45–60: Ai lansat 1–2 victorii rapide cu vizibilitate mare care elimină fricțiunea din prima linie.",
            "Zilele 60–90: Ai stabilit un ritm operațional săptămânal/lunar repetabil și ai blocat KPI-ii echipei."
          ],
          steps: [
            "Pasul 1 (Zilele 1–30): Ascultă, cartografiază stimulentele informale și verifică cifrele de bază înainte de reorganizare.",
            "Pasul 2 (Zilele 31–60): Rezolvă un blocaj vizibil pentru a câștiga credibilitate atât în fața echipei, cât și a conducerii.",
            "Pasul 3 (Zilele 61–90): Prezintă o foaie de parcurs clară pe 6 luni susținută de date pilot și necesarul de resurse."
          ],
          safety: [
            "Nu critica niciodată deciziile anterioare sau predecesorii — diagnostichează sistemele obiectiv și privește înainte.",
            "Evită restructurările bruște în Luna 1 înainte de a înțelege dependențele ascunse."
          ]
        }
      ],
      coach: [
        {
          id: "shift",
          type: "checklist",
          tab: "Schimbare & Safety Net",
          kicker: "04.1 / COACHING DE CARIERĂ ȘI PERFORMANȚĂ",
          heading: "Checklist de Schimbare Profesională & Safety Net Decizional",
          intro: "Indiferent dacă ești specialist sau lider senior, folosește acest diagnostic înainte de a face o mișcare ireversibilă în carieră.",
          checks: [
            "Ai separat oboseala temporară din volumul de muncă de nealinierea structurală reală cu rolul tău.",
            "Ai listat primele 5 capabilități transferabile susținute de metrici concrete (venituri, economii, viteză, scalare).",
            "Ai validat ipotezele despre industria sau rolul țintă prin cel puțin 3 discuții exploratorii cu profesioniști din domeniu.",
            "Ai calculat rezerva financiară și orizontul de timp pentru o tranziție deliberată, fără grabă.",
            "Ai definit 3 criterii nenegociabile (anvergură, autonomie, cultură, compensație) pentru următorul capitol."
          ],
          steps: [
            "Pasul 1 — Pauză & Audit: Evaluează nivelul de energie și cauzele profunde ale fricțiunii înainte de a-ți actualiza CV-ul.",
            "Pasul 2 — Tradu Valoarea: Elimină jargonul intern și exprimă-ți impactul într-un limbaj universal de business.",
            "Pasul 3 — Testează Piața: Poartă dialoguri exploratorii fără presiune înainte de a te angaja pe o singură direcție.",
            "Pasul 4 — Acționează Focusat: Concentrează energia zilnică pe canale de încredere, nu pe aplicări în masă pe portaluri."
          ],
          safety: [
            "Nu lua niciodată decizii permanente de plecare în vârful unui episod acut de burnout — recuperează întâi claritatea.",
            "Nu confunda schimbarea angajatorului cu rezolvarea unei nepotriviri de rol dacă mecanica postului este identică.",
            "Ține un jurnal structurat de decizie astfel încât emoțiile sau presiunea pe termen scurt să nu îți anuleze criteriile."
          ]
        },
        {
          id: "matrix",
          type: "quiz",
          tab: "Matrice: Rămâi, Pivotezi sau Pleci",
          kicker: "04.2 / DIAGNOSTIC STRATEGIC DE CARIERĂ",
          heading: "Rămâi și Optimizezi, Pivotezi Intern sau Pleci către Exterior?",
          intro: "Evaluează cei 4 factori structurali ai evoluției profesionale pentru a lua o decizie clară și lipsită de impuls emoțional.",
          questions: [
            {
              q: "1. Cât de abruptă este curba ta de învățare și dezvoltare de capabilități în prezent?",
              options: [
                { label: "Plată de peste 12 luni — repet aceleași probleme fără anvergură nouă", score: 2 },
                { label: "Moderată — învăț punctual, dar creșterea de fond a încetinit", score: 1 },
                { label: "Puternică — dezvolt activ competențe valoroase și anvergură de leadership", score: 0 }
              ]
            },
            {
              q: "2. Cât de aliniate sunt valorile și stilul tău de lucru cu conducerea superioară?",
              options: [
                { label: "Fricțiune fundamentală pe etică, încredere sau cultură operațională", score: 2 },
                { label: "Mixtă — echipa locală este solidă, dar direcția generală este neclară", score: 1 },
                { label: "Aliniată — încredere reciprocă și susținere executivă constructivă", score: 0 }
              ]
            },
            {
              q: "3. Există o cale realistă de extindere a rolului sau compensației intern în următoarele 6 luni?",
              options: [
                { label: "Nu — plafon structural sau înghețarea promovărilor blochează evoluția", score: 2 },
                { label: "Posibil — necesită propunerea unui nou mandat interfuncțional", score: 1 },
                { label: "Da — următorul pas este deja în discuție concretă", score: 0 }
              ]
            },
            {
              q: "4. Cum îți afectează rolul actual energia susținută și sănătatea?",
              options: [
                { label: "Epuizare cronică pe care weekendurile și concediile nu o mai refac", score: 2 },
                { label: "Vârfuri periodice de stres, gestionabile prin limite mai clare", score: 1 },
                { label: "Intensitate sustenabilă însoțită de motivație intrinsecă puternică", score: 0 }
              ]
            }
          ],
          verdicts: [
            {
              maxScore: 2,
              title: "Verdict: RĂMÂI & MULTIPLICĂ — Maximizează Platforma Actuală",
              summary: "Poziția ta actuală oferă încă învățare, încredere și potențial. Concentrează-te pe creșterea vizibilității și negocierea proiectelor cu impact mare.",
              steps: [
                "Pasul 1: Identifică o inițiativă interfuncțională cu vizibilitate ridicată pe care să o conduci în acest trimestru.",
                "Pasul 2: Documentează lunar rezultatele cuantificate pentru a-ți consolida poziția la evaluări.",
                "Pasul 3: Păstrează relațiile externe active fără a grăbi o mutare nenecesară."
              ],
              safety: [
                "Nu părăsi un mediu de înaltă încredere doar pentru o creștere salarială minoră pe termen scurt.",
                "Protejează-ți limitele astfel încât performanța ridicată să nu se transforme în supraîncărcare silențioasă."
              ]
            },
            {
              maxScore: 5,
              title: "Verdict: NEGOCIAZĂ UN PIVOT INTERN — Redefinește Mandatul Înainte de a Pleca",
              summary: "Ai capital organizațional care merită valorificat. Înainte de a o lua de la zero în exterior, propune un mandat reconfigurat sau o mutare laterală.",
              steps: [
                "Pasul 1: Scrie un business case de 1 pagină pentru redefinirea rolului sau conducerea unui proiect transversal.",
                "Pasul 2: Testează deschiderea sponsorului tău în paralel cu 3 discuții discrete de calibrare în piață.",
                "Pasul 3: Stabilește un punct de verificare la 90 de zile: dacă rolul intern nu evoluează, activează căutarea externă."
              ],
              safety: [
                "Ancorează propunerea în ROI-ul pentru companie, niciodată în plictiseala personală.",
                "Evită ultimatumurile înainte de a avea claritate reală asupra opțiunilor din piață."
              ]
            },
            {
              maxScore: 8,
              title: "Verdict: PLECARE EXTERNĂ PLANIFICATĂ — Construiește Rezerva și Execută Tranziția",
              summary: "Plafonul structural, nealinierea culturală sau uzura cronică arată că este momentul să construiești o ieșire planificată dintr-o poziție de forță.",
              steps: [
                "Pasul 1: Blochează cele 3 criterii nenegociabile și rezerva financiară înainte de a începe interviurile.",
                "Pasul 2: Reformulează CV-ul și profilul LinkedIn în jurul rezultatelor transferabile de P&L și operațiuni.",
                "Pasul 3: Activează canalele de încredere (inclusiv HoLI) pentru recomandări și introduceri directe."
              ],
              safety: [
                "Nu demisiona niciodată impulsiv fără un plan, decât dacă sănătatea este în pericol imediat.",
                "Evaluează atent viitorii angajatori tocmai pe punctele de fricțiune pe care le lași în urmă."
              ]
            }
          ]
        },
        {
          id: "offer",
          type: "checklist",
          tab: "Evaluator Ofertă",
          kicker: "04.3 / NEGOCIERE & DUE DILIGENCE",
          heading: "Checklist de Due Diligence pentru Oferta Executivă și Mandat",
          intro: "Înainte de a semna o ofertă senior, verifică dacă autoritatea reală, resursele și metricii de succes corespund titlului de pe hârtie.",
          checks: [
            "Ai clarificat autoritatea exactă de decizie (angajări, aprobare buget, selecție furnizori, pârghii de pricing/P&L).",
            "Ai confirmat susținerea executivă și alinierea cu colegii cheie (Finanțe, Vânzări, Operațiuni, Produs).",
            "Ai definit în scris KPI expliciți de succes la 6 și 12 luni împreună cu liderul care recrutează.",
            "Ai auditat maturitatea echipei, golurile de personal și datoria tehnică sau operațională moștenită.",
            "Ai evaluat întreaga structură de compensație (fix, realismul bonusului variabil, stimulente pe termen lung, clauze de ieșire)."
          ],
          steps: [
            "Pasul 1: Întreabă managerul recrutor: «Ce trebuie să fie adevărat peste 6 luni ca să consideri această angajare un succes deplin?»",
            "Pasul 2: Discută cu cel puțin 2 viitori colegi de nivel egal pentru a identifica fricțiunile ascunse înainte de semnare.",
            "Pasul 3: Negociază anvergura, resursele și compensația ca un singur pachet integrat."
          ],
          safety: [
            "Nu accepta niciodată un rol de redresare (turnaround) fără mandatul și bugetul necesare pentru a-l executa.",
            "Tratează promisiunile vagi de bonus sau «vedem noi resursele mai târziu» drept semnale majore de alarmă."
          ]
        }
      ]
    }
  }
};