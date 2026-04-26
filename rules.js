// ATU Local 279 — Full Knowledge Base & Rule Engine

const KB = [

  // ── SPARE BOARD ──────────────────────────────────────────────────────────

  {
    tags: ['spare board', 'extra board', 'spare list', 'what is spare', 'spare operator'],
    title: 'Spare Board — Overview',
    answer: `The **Spare Board** (also called the Extra Board) is a list of operators who are not assigned to a fixed run. They are available to cover:

- Absent operators
- Missed or uncovered runs
- Charters and specials
- Extra service added by OC Transpo

**Types of spare boards at OC Transpo:**
- **AM Spare** — covers early morning and day work
- **PM Spare** — covers afternoon and evening work
- **Swing/All-day Spare** — available across shifts

Operators voluntarily choose spare board during the quarterly **pick** (bid), based on seniority. Spare board typically pays a premium over regular operators.`
  },

  {
    tags: ['call in', 'call-in', 'called in', 'how are spares called', 'spare call order', 'order of call'],
    title: 'Spare Board — Call-In Order',
    answer: `**How spare operators are called in:**

1. **Rotation / Seniority order** — spares are called in order (either strict seniority or rotating list depending on the article)
2. **Availability window** — once called, an operator has a set window (typically **30–60 minutes**) to respond and confirm availability
3. **If unavailable** — the next spare on the list is called
4. **Forced assignment (mandatory)** — if no one volunteers, the **least senior available spare** is forced onto the work

**Key rules:**
- You must keep your contact number current with the garage
- Missing a call when you are on the spare list may be treated as a refusal
- You cannot be forced onto work if you have already worked the maximum daily hours allowed`
  },

  {
    tags: ['spare premium', 'spare pay', 'extra board pay', 'spare differential', 'spare wage'],
    title: 'Spare Board — Pay & Premium',
    answer: `**Spare Board pay provisions:**

- Spare operators typically receive a **spare board premium/differential** on top of their regular hourly rate (compensation for the unpredictability of spare work)
- **Guaranteed minimum** — if called in and reporting to work, you are guaranteed a minimum of **4 hours pay** regardless of actual hours worked
- If an assignment is cancelled after you report, the minimum guarantee still applies
- Overtime rules still apply — time-and-a-half after 8 hours in a day or as specified in the agreement
- Spare operators accumulate hours toward benefits and seniority the same as regular operators`
  },

  {
    tags: ['spare board reporting', 'spare report time', 'when spare reports', 'spare show up'],
    title: 'Spare Board — Reporting',
    answer: `**Reporting requirements for spare operators:**

- **On-call spares** must be reachable at all times during their designated on-call window
- **Stand-by spares** report to the garage at a set time even without a specific assignment
- You must report within the time specified when called (typically **60 minutes** from the time of the call)
- Failure to report without valid reason may result in discipline
- Once you report, you are entitled to the **minimum pay guarantee** even if no work is available`
  },

  {
    tags: ['mandatory', 'forced spare', 'least senior', 'forced assignment', 'mandatory spare'],
    title: 'Spare Board — Mandatory (Forced) Assignments',
    answer: `**Mandatory / Forced assignments:**

When no spare operator volunteers for a piece of work, management may **force** the assignment.

- Forced assignments go to the **least senior available spare** first
- "Available" means the operator has not exceeded maximum daily hours and has had the required minimum rest period
- Operators cannot be forced if they:
  - Have already worked their maximum hours
  - Have not had the minimum rest period between shifts (typically **8 hours**)
  - Have an approved leave or medical restriction
- Repeated forced assignments on the same operator must be tracked — the next forced assignment must go to the next least-senior person`
  },

  {
    tags: ['spare rest', 'time between shifts', 'minimum rest', 'rest period spare', '8 hour'],
    title: 'Spare Board — Minimum Rest Period',
    answer: `**Minimum rest between shifts:**

- Operators (including spares) are entitled to a **minimum rest period between the end of one shift and the start of the next**
- Standard minimum rest: **8 hours** (confirm specific article in your collective agreement)
- You cannot be called in or forced onto work if it would violate your minimum rest entitlement
- If OC Transpo requires you to work with less than the minimum rest, **overtime or premium pay** provisions are triggered
- Always track your shift end times so you know your earliest available start`
  },

  {
    tags: ['spare bid', 'spare pick', 'choose spare', 'spare seniority', 'pick spare board'],
    title: 'Spare Board — Bidding & Seniority',
    answer: `**Choosing spare board during pick:**

- Operators choose their work assignment (run, spare board, garage) during the **quarterly pick** process
- Picks are done strictly **in seniority order** — most senior operators choose first
- You may choose:
  - A specific regular run
  - AM spare, PM spare, or swing spare
  - Other available assignments
- Once you are on the spare board, you remain there until the next pick period
- If you miss the pick, management assigns you to whatever is left`
  },

  // ── WAGES ─────────────────────────────────────────────────────────────────

  {
    tags: ['wage increase', 'raise', 'pay increase', '2025', '2026', '2027', '2028', '2029', 'new contract wage', 'wage rate'],
    title: 'Wages — 2025–2029 Agreement',
    answer: `**Wage increases under the 2025–2029 Collective Agreement:**

| Year | Period | Increase |
|------|--------|----------|
| Year 1 | April 1, 2025 – March 31, 2026 | **+2.0%** |
| Year 2 | April 1, 2026 – March 31, 2027 | **+2.0%** |
| Year 3 | April 1, 2027 – March 31, 2028 | **+2.0%** |
| Year 4 | April 1, 2028 – March 31, 2029 | **+2.25%** |

**Background:**
- The new 4-year agreement was ratified by members on **September 7–8, 2025**
- Ratified by Ottawa City Council on **September 24, 2025**
- The previous contract (2020–2025) saw only an **8% increase** over 5 years while management salaries rose **18%**

For your specific wage rate (hourly), contact ATU Local 279 at **613-738-3177** or check the full agreement at **atu279.com**.`
  },

  {
    tags: ['overtime', 'overtime pay', 'time and a half', 'double time', 'overtime rate', 'ot'],
    title: 'Wages — Overtime',
    answer: `**Overtime rules:**

- **Time-and-a-half (1.5x)** applies after **8 hours in a day** or **40 hours in a week** (whichever triggers first)
- **Double time (2x)** may apply on statutory holidays if required to work
- Overtime must be offered to **qualified operators in seniority order** before it is forced on the least senior

**Overtime assignment process:**
1. Voluntary overtime offered to eligible operators (seniority order)
2. If no volunteers — least senior available operator is forced
3. Forced overtime cannot violate minimum rest period rules

**Overtime bank (if applicable):**
- Some agreements allow you to bank overtime hours as time off in lieu (TOIL) instead of pay — check your agreement article for this option`
  },

  {
    tags: ['statutory holiday', 'stat holiday', 'holiday pay', 'public holiday', 'stat pay'],
    title: 'Wages — Statutory Holidays',
    answer: `**Statutory Holiday entitlements:**

**Ontario statutory holidays (10):**
New Year's Day, Family Day, Good Friday, Victoria Day, Canada Day, Civic Holiday, Labour Day, Thanksgiving, Christmas Day, Boxing Day

**Holiday pay:**
- If you do **not work** the holiday — you receive your regular day's pay
- If you are **required to work** the holiday — you receive holiday pay PLUS a premium rate (typically **1.5x or 2x** regular rate) for hours worked
- Operators scheduled off who are called in on a holiday are entitled to the premium rate for all hours worked

**Eligibility:** You must have worked your scheduled shift before and after the holiday (or have an approved absence) to qualify for holiday pay.`
  },

  {
    tags: ['sick pay', 'sick leave', 'sick days', 'illness pay', 'short term disability', 'std'],
    title: 'Wages — Sick Leave & STD',
    answer: `**Sick Leave / Short-Term Disability (STD):**

- Operators are entitled to **paid sick days** as specified in the collective agreement
- After sick days are exhausted, **Short-Term Disability (STD)** benefits kick in (typically **66.67% of regular wages** for up to 26 weeks)
- A doctor's note may be required for absences over a specified number of consecutive days
- Long-Term Disability (LTD) applies if illness/injury continues beyond the STD period

**Important:**
- Attendance management programs (AMP) track absences — consult your union steward if you are flagged
- You cannot be disciplined for legitimate medical absences but patterns may be reviewed`
  },

  // ── SCHEDULING ────────────────────────────────────────────────────────────

  {
    tags: ['run pick', 'bid', 'picking runs', 'quarterly pick', 'semi-annual pick', 'shift pick', 'how pick works'],
    title: 'Scheduling — Run Pick (Bid)',
    answer: `**How the Run Pick / Bid works:**

- OC Transpo holds **quarterly picks** (4 times per year) where operators choose their work assignments
- Picks are done strictly **in order of seniority** — most senior operators pick first
- **What you can pick:**
  - Regular runs (fixed schedule, same route/times each day)
  - Spare board positions (AM, PM, swing)
  - Garage/training assignments (if eligible)

**Pick process:**
1. A list of available runs and assignments is posted before the pick date
2. On your designated pick day/time, you select your preferred assignment
3. If you miss your pick slot, you are assigned to whatever remains

**Pick periods typically change:** January, April, July, October (verify current schedule with Local 279)`
  },

  {
    tags: ['split run', 'split shift', 'spread time', 'maximum spread', 'split'],
    title: 'Scheduling — Split Runs & Spread Time',
    answer: `**Split Runs and Spread Time:**

- A **split run** means you work two separate pieces of work with unpaid time off in between (e.g., work 6–10am, off 10am–2pm, work 2–6pm)
- **Maximum spread time** — the total time from when you first report until you finish your last piece of work has a cap (typically **12.5 hours**)
- Split runs must include a **minimum break** between pieces
- **Straight runs** (no split) are generally preferred by operators but spares are often assigned split work

**Your rights on splits:**
- The unpaid middle portion does not count toward overtime calculations unless the total paid hours exceed 8
- Spread time premium may apply if spread exceeds a certain threshold — check your agreement`
  },

  {
    tags: ['rest day', 'days off', 'regular days off', 'rdo', 'weekly rest'],
    title: 'Scheduling — Rest Days',
    answer: `**Rest Days / Regular Days Off (RDO):**

- Full-time operators are entitled to **two consecutive rest days per week** where possible
- Rest days are part of the run pick — senior operators can bid for preferred rest days (e.g., weekends off)
- Management cannot routinely require operators to work on their rest days without compensation
- If called in on a rest day:
  - Pay at **overtime rate (1.5x minimum)** applies
  - You cannot be forced on a rest day if it violates minimum hours/rest rules
  - Rest day callouts typically go to volunteers first, then least-senior available`
  },

  {
    tags: ['vacation', 'vacation entitlement', 'vacation days', 'vacation weeks', 'annual leave'],
    title: 'Scheduling — Vacation Entitlement',
    answer: `**Vacation Entitlement (by years of service):**

| Service | Entitlement |
|---------|-------------|
| Less than 1 year | Pro-rated |
| 1–4 years | **2 weeks** (10 days) |
| 5–9 years | **3 weeks** (15 days) |
| 10–19 years | **4 weeks** (20 days) |
| 20+ years | **5 weeks** (25 days) |

**Vacation selection:**
- Vacation periods are selected **in seniority order** during the vacation pick
- Popular periods (summer, Christmas) fill up fast — senior operators get first choice
- Vacation pay is based on a percentage of your annual earnings or equivalent to your normal pay for the period

**Carry-over:** Check your agreement for whether unused vacation can be carried over or must be used in the year earned.`
  },

  {
    tags: ['charter', 'special', 'charter work', 'extra work', 'special assignment'],
    title: 'Scheduling — Charters & Special Assignments',
    answer: `**Charters and Special Assignments:**

- Charter and special work (events, specials) is offered to operators in **seniority order**
- Spare board operators are typically the first group offered charter/extra work
- If insufficient volunteers, work may be assigned to spare board operators on rotation
- **Charter pay** — typically at your regular rate or a charter rate specified in the agreement
- Minimum pay guarantee applies to charters (minimum 4 hours or the full duration, whichever is greater)
- Charters that cause you to exceed 8 hours trigger overtime pay for the excess hours`
  },

  // ── DISCIPLINE & GRIEVANCE ────────────────────────────────────────────────

  {
    tags: ['discipline', 'disciplinary', 'written warning', 'suspension', 'termination', 'fired', 'counselling'],
    title: 'Discipline — Progressive Discipline Process',
    answer: `**Progressive Discipline at OC Transpo / ATU 279:**

Standard progression:
1. **Verbal Counselling** — informal, may not be recorded
2. **Written Warning** — placed in your file, typically remains for 12–18 months
3. **Suspension (1–5 days)** — unpaid time off
4. **Longer suspension (5–20 days)**
5. **Termination** — only after prior steps, or for serious misconduct (immediate in some cases)

**Your rights:**
- You have the right to **union representation** at any disciplinary meeting — request your steward before the meeting begins
- You do not have to attend a disciplinary meeting without your steward present
- Discipline letters must specify the reason and date of incident
- Letters are typically removed from your file after **12–24 months** of clean service (check agreement for exact period)

**Serious misconduct** (theft, violence, harassment, fraud) can result in **immediate termination** bypassing progressive steps.`
  },

  {
    tags: ['grievance', 'file grievance', 'grievance process', 'grievance steps', 'how to grieve', 'grievance procedure'],
    title: 'Discipline — Grievance Procedure',
    answer: `**Grievance Procedure — Step by Step:**

**Time limit to file:** Typically **10–15 working days** from the date you became aware of the issue. Missing the deadline can forfeit your right to grieve.

**Step 1 — Supervisor level:**
- Union steward submits written grievance to immediate supervisor
- Management has ~5–10 working days to respond
- If denied or no response → Step 2

**Step 2 — Manager/Department Head:**
- Grievance escalated with full written details
- Meeting held between union rep and management
- Management responds in writing within ~10 days
- If denied → Step 3

**Step 3 — Senior Management / HR:**
- Union and senior management meet
- Final internal attempt at resolution
- If denied → Arbitration

**Arbitration:**
- An independent neutral arbitrator hears the case
- Decision is **binding on both parties**
- Arbitration can be costly and slow — most grievances resolve before this stage

**Contact your union steward immediately** if you believe a violation has occurred.`
  },

  {
    tags: ['union rep', 'steward', 'union steward', 'shop steward', 'who is my steward', 'contact union'],
    title: 'Union — Stewards & Contact',
    answer: `**ATU Local 279 — Union Stewards & Contact:**

- **Local 279 Office:** 613-738-3177
- **Website:** atu279.com
- **Email:** info@atu279.com
- **Address:** Ottawa, Ontario

**Shop Stewards:**
- Each garage/division has assigned shop stewards
- Check the Shop Stewards List posted on bulletin boards at your workplace or on atu279.com
- Your steward is your first point of contact for any workplace issue

**When to contact your steward:**
- Before attending any disciplinary meeting
- When you believe the agreement has been violated
- If you are unsure of your rights in any situation
- When filing a grievance

You have the right to union representation at all disciplinary meetings — **always invoke this right before the meeting starts.**`
  },

  {
    tags: ['harassment', 'workplace harassment', 'bullying', 'human rights', 'discrimination'],
    title: 'Discipline — Harassment & Human Rights',
    answer: `**Harassment and Discrimination:**

- Both the collective agreement and Ontario law protect workers from harassment, bullying, and discrimination
- **Protected grounds** (Ontario Human Rights Code): race, ancestry, colour, ethnic origin, citizenship, creed, sex, sexual orientation, gender identity, age, disability, marital status, family status
- **Workplace harassment** under the Occupational Health and Safety Act includes a course of vexatious comment or conduct that is known or ought to be known to be unwelcome

**What to do:**
1. Document incidents (dates, times, witnesses, what was said/done)
2. Report to your **union steward immediately**
3. File a formal complaint through OC Transpo's HR process AND consider a union grievance
4. The union can assist you through the process
5. Serious cases may be referred to the **Ontario Human Rights Tribunal**

You cannot be retaliated against for making a harassment complaint.`
  },

  {
    tags: ['investigation', 'being investigated', 'management investigation', 'right to remain silent'],
    title: 'Discipline — Investigations',
    answer: `**If you are being investigated:**

- You have the right to **union representation** before and during any investigative interview
- You do not have to answer questions without your steward present
- Anything you say can be used in discipline proceedings — be careful what you say and when
- Request that all questions and your answers be documented in writing
- Do not sign any statements without reviewing them with your steward first

**Steward's role in investigations:**
- Your steward is there to ensure the process is fair, not to answer questions for you
- The steward can advise you and object to improper questions
- After the meeting, debrief fully with your steward

**Contact Local 279 at 613-738-3177 immediately** if you are notified of an investigation.`
  },

  // ── BENEFITS ──────────────────────────────────────────────────────────────

  {
    tags: ['benefits', 'health benefits', 'dental', 'vision', 'extended health', 'drug plan', 'insurance'],
    title: 'Benefits — Health & Welfare',
    answer: `**Health & Welfare Benefits for ATU Local 279 members:**

**Extended Health Care:**
- Prescription drug coverage
- Paramedical services (physiotherapy, chiropractor, massage, etc.)
- Out-of-province/country emergency medical
- Medical equipment and appliances

**Dental:**
- Basic dental (fillings, extractions, cleanings)
- Major restorative (crowns, dentures — typically at 50% co-pay)
- Orthodontics (may be covered with limits)

**Vision:**
- Prescription eyeglasses/contact lenses (typically every 24 months)
- Eye exams

**Life Insurance:**
- Group life insurance coverage
- Accidental death & dismemberment (AD&D)

**Disability:**
- Short-Term Disability (STD): ~26 weeks at ~66.67% of wages
- Long-Term Disability (LTD): after STD period, continues until recovery or retirement age

**Employee Assistance Program (EAP):**
- Free confidential counselling, mental health support, financial/legal advice

For current benefit details and claim procedures, contact the benefits administrator or Local 279.`
  },

  {
    tags: ['pension', 'retirement', 'omers', 'pension plan', 'retirement plan'],
    title: 'Benefits — Pension (OMERS)',
    answer: `**Pension — OMERS (Ontario Municipal Employees Retirement System):**

- OC Transpo employees are members of **OMERS**, one of Canada's largest pension plans
- Both you and the City of Ottawa (employer) contribute to your pension
- **Defined Benefit plan** — your pension is calculated based on years of service and your best average salary, not investment returns

**Basic formula:**
*1.325% × Best 5-year average salary × Years of credited service*

**NRA 65** (Normal Retirement Age) or reduced early retirement options available

**Contributions:**
- Deducted automatically from each paycheque
- Employer matches contributions

**For full details:** Visit omers.com or contact the OMERS member services line. Local 279 can also assist with pension questions.`
  },

  // ── GENERAL / CONTRACT ────────────────────────────────────────────────────

  {
    tags: ['current agreement', 'new contract', '2025 contract', 'latest agreement', 'contract dates', 'collective agreement'],
    title: 'Contract — Current Collective Agreement',
    answer: `**ATU Local 279 — Current Collective Agreement:**

- **Parties:** ATU Local 279 & City of Ottawa (OC Transpo)
- **Effective:** April 1, 2025 – March 31, 2029
- **Duration:** 4 years
- **Ratified by members:** September 7–8, 2025
- **Ratified by City Council:** September 24, 2025
- **Covers:** 2,200+ employees — bus operators, fleet maintenance, facility maintenance, transit safety & enforcement

**Previous agreement:** June 1, 2020 – March 31, 2025

**Also separate:**
- Alstom & ATU 279 Collective Agreement (LRT/O-Train workers) — dated May 14, 2024

**Get the full agreement:**
- Visit **atu279.com** (documents section)
- Call **613-738-3177**
- Ask your union steward for a copy`
  },

  {
    tags: ['seniority', 'how seniority works', 'seniority list', 'seniority rights', 'senior operator'],
    title: 'General — Seniority',
    answer: `**How Seniority Works at ATU Local 279:**

- Seniority is calculated from your **first date of work** as a permanent (full-time) employee in the bargaining unit
- Seniority governs almost everything: run picks, vacation selection, overtime offers, spare board order, layoff/recall
- A **seniority list** is maintained and posted — you should know your position on this list

**Seniority is used for:**
- Run/bid picks (most senior picks first)
- Vacation selection
- Overtime (offered to most senior first, forced on least senior)
- Spare board call-in (depends on the article — rotation vs. seniority)
- Protection during layoffs (most senior laid off last)
- Recall from layoff (most senior recalled first)

**Loss of seniority:**
- Resignation or voluntary quit
- Discharge (termination) that is upheld
- Failure to return from approved leave without notice

**Check the current seniority list** at the union office or posted at your garage.`
  },

  {
    tags: ['probation', 'probationary period', 'new employee', 'new operator', 'probationary'],
    title: 'General — Probationary Period',
    answer: `**Probationary Period for New Employees:**

- New employees serve a **probationary period** (typically **6 months** or as specified in the agreement)
- During probation, the employer has greater ability to terminate without following the full progressive discipline process
- **Union membership begins on day 1** — you pay dues and are represented by ATU 279 from the start
- However, grievance rights regarding termination during probation are **limited**

**What you have during probation:**
- Union representation if called to a meeting
- Protection from human rights violations (discrimination, harassment)
- Safe working conditions (Health & Safety)
- Statutory holiday pay and other legislated minimums

**After probation:** Full collective agreement rights apply including progressive discipline protection.

If you have concerns during your probationary period, contact your shop steward — it is still important to document any issues.`
  },

  {
    tags: ['leave of absence', 'loa', 'personal leave', 'medical leave', 'maternity', 'parental leave', 'unpaid leave'],
    title: 'General — Leave of Absence',
    answer: `**Leaves of Absence:**

**Maternity/Parental Leave:**
- Ontario Employment Standards Act minimum (up to 18 months parental + 17 weeks pregnancy)
- Collective agreement may provide top-up pay during leave
- Seniority and benefits continue during approved leave

**Medical Leave:**
- Supported by doctor's certificate
- Short-term: sick leave banks → STD benefits
- Long-term: LTD insurance kicks in after STD period
- Your job is protected during medical leave under Ontario law

**Personal / Union Leave:**
- Leaves for personal reasons may be granted at management discretion
- Union leave (for officers, stewards attending union business) must be granted per the agreement

**Bereavement Leave:**
- Paid leave for death of immediate family members (spouse, child, parent, sibling)
- Typically **3–5 days** for immediate family; 1–3 days for extended family (check agreement)

**Jury Duty:**
- Paid leave for jury duty; employer tops up any difference between jury fee and your regular pay

Contact Local 279 for forms and to ensure your leave is properly documented and approved.`
  },

  {
    tags: ['health and safety', 'safe workplace', 'accident', 'injury', 'wsib', 'workers compensation', 'ohsa'],
    title: 'General — Health & Safety',
    answer: `**Workplace Health & Safety:**

**Your rights under the Occupational Health and Safety Act (OHSA):**
1. **Right to know** — about hazards in your workplace
2. **Right to participate** — in health & safety committees and activities
3. **Right to refuse** — unsafe work without fear of reprisal

**If you are injured at work:**
- Report the injury to your supervisor **immediately**
- Seek medical treatment
- File a **WSIB (Workplace Safety and Insurance Board)** claim right away
- Notify your **union steward**
- Document everything: date, time, location, witnesses, nature of injury

**WSIB Benefits:**
- Lost wages (typically 85% of net pre-injury earnings)
- Medical treatment costs covered
- Return-to-work planning and modified duty if needed

**Refusing unsafe work:**
1. Tell your supervisor the work is unsafe and why
2. Supervisor investigates; if you still believe unsafe → worker and supervisor rep reinspect
3. If still unresolved → Ministry of Labour inspector called
4. You cannot be disciplined for a good-faith safety refusal

Contact your steward and Local 279 if you face any pressure regarding safety issues.`
  },

  // ── ALSTOM / LRT ─────────────────────────────────────────────────────────

  {
    tags: ['alstom', 'lrt', 'o-train', 'light rail', 'alstom agreement', 'train operator'],
    title: 'Alstom & ATU 279 — LRT Agreement',
    answer: `**Alstom & ATU Local 279 Collective Agreement (O-Train / LRT):**

- A **separate collective agreement** covers ATU 279 members who work on the O-Train light rail system operated by Alstom
- Agreement dated: **May 14, 2024**
- This is distinct from the City of Ottawa / OC Transpo bus operator agreement

**Who it covers:**
- O-Train (Confederation Line / Trillium Line) operators and maintenance staff employed by Alstom

**Getting the full Alstom agreement:**
- Available at **atu279.com** (documents section)
- [Direct PDF link: atu279.com Alstom collective agreement 2024]
- Contact Local 279 at **613-738-3177**

If you work on the LRT side, your terms differ from the bus side — make sure you are referencing the correct agreement for your questions.`
  },

];

// ── Search engine ─────────────────────────────────────────────────────────────

function searchKB(query) {
  const q = query.toLowerCase().trim();
  const words = q.split(/\s+/);

  let best = null;
  let bestScore = 0;

  for (const entry of KB) {
    let score = 0;

    for (const tag of entry.tags) {
      if (q.includes(tag)) score += 10;
    }

    for (const word of words) {
      if (word.length < 3) continue;
      for (const tag of entry.tags) {
        if (tag.includes(word)) score += 2;
      }
      if (entry.answer.toLowerCase().includes(word)) score += 1;
      if (entry.title.toLowerCase().includes(word)) score += 3;
    }

    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }

  if (bestScore >= 2) return best;
  return null;
}

function getFallback(query) {
  return `I don't have specific information about that in my knowledge base yet. Here's how to get the answer:

**Contact ATU Local 279 directly:**
- Phone: **613-738-3177**
- Website: **atu279.com**
- Ask your **union steward** at your garage

**Useful documents on atu279.com:**
- Current collective agreement (2025–2029)
- Alstom & ATU 279 LRT agreement (2024)
- By-Laws and shop steward list

You can also try rephrasing your question — for example, asking about "spare board", "grievance", "wages", "vacation", "discipline", or "overtime".`;
}

const TOPIC_CONTEXTS = {
  general: {
    title: "General Rules",
    subtitle: "Ask anything about ATU Local 279 collective agreement"
  },
  spare: {
    title: "Spare Rules",
    subtitle: "Spare board, extra board, call-in, and assignment rules"
  },
  wages: {
    title: "Wages & Benefits",
    subtitle: "Wage rates, increases, benefits, and health coverage"
  },
  scheduling: {
    title: "Scheduling",
    subtitle: "Shifts, run picking, overtime, and vacation rules"
  },
  discipline: {
    title: "Discipline",
    subtitle: "Discipline process, grievance procedure, and arbitration"
  }
};
