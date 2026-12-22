import type { Project, ProjectCategory } from "./types";
import { learningMedia } from "./learning-media";

/**
 * PROJECT INVENTORY — all entries verified December 2026.
 *
 * Verification sources:
 *  - GitHub REST API (github.com/evanpryg, 29 public repositories)
 *  - HTTP 200 checks against every `liveUrl` listed here
 *  - Local source trees under F:\02_PROJECT (package.json, README, git remotes)
 *
 * Rules honoured in this file:
 *  - No invented URLs, metrics, dates or outcomes.
 *  - Private repositories are excluded.
 *  - Unfinished work is labelled `Prototype` or `Development`, never `Live`.
 *
 * ADDING A PROJECT: append an object below. The UI (filters, search, counts,
 * featured grid, detail view) derives everything from this array — no component
 * edits are required.
 */
const coreProjects: Project[] = [
  // ───────────────────────────── EdTech Platforms ─────────────────────────────
  {
    id: "examos",
    name: "ExamOS",
    slug: "examos",
    category: "EdTech Platform",
    description:
      "End-to-end school examination management platform — from question banking to scoring, invigilation and teacher honorarium.",
    longDescription:
      "ExamOS is a PWA-based exam management platform for schools. It covers the whole examination lifecycle: master data and role-based access, question banks, a TQA (telaah/quality assurance) review workflow, exam scheduling with invigilator assignment, printable exam booklets and official minutes generated as .docx, OMR plus manual marking, score recapitulation, automatic honorarium calculation, per-period archiving, in-app notifications and JSON backup.",
    problem:
      "School exams are run across scattered spreadsheets and paper forms. Question review, scheduling, invigilation, marking and teacher honorarium are all tracked separately, which makes the process slow and error-prone.",
    contribution:
      "Sole developer and product designer. Wrote the PRD, data model, roles-and-permissions matrix and tech decisions, then built the full Next.js App Router application: Supabase schema with row-level security, the TQA workflow engine, .docx generators for booklets and minutes, the OMR correction flow, and the honorarium pipeline.",
    technologies: [
      "Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui",
      "Supabase", "PostgreSQL", "Row Level Security", "TanStack Query",
      "Zustand", "React Hook Form", "Zod", "docx", "jsPDF", "Lucide",
    ],
    liveUrl: "https://examossmasif.vercel.app",
    githubUrl: "https://github.com/evanpryg/examossmasif",
    thumbnail: null,
    gallery: [],
    status: "Live",
    featured: true,
    year: "2026",
    note: "The public deployment is a build preview: it runs without a connected Supabase instance, so it shows a setup notice instead of real school data. Nothing from a live school is exposed.",
    caseStudy: {
      overview:
        "ExamOS replaces the spreadsheet-and-paper workflow that surrounds a school examination period with one system that every role — admin, curriculum staff, subject teacher, reviewer, invigilator — works inside.",
      problem:
        "Running an exam period means coordinating question submission, quality review, paper layout, scheduling, invigilator rosters, marking, score recap and honorarium. Each of those traditionally lives in its own file, so the same data gets retyped several times and mistakes surface late — usually during marking, when they are most expensive to fix.",
      objectives: [
        "Model the entire exam lifecycle in one database instead of several files.",
        "Enforce who may see and change what at the database level, not only in the UI.",
        "Produce the physical artefacts schools actually need — exam booklets and official minutes — straight from the system.",
        "Let marking accept both OMR sheets and manual entry, then roll both into one recap.",
        "Derive teacher honorarium automatically from the schedule and invigilation data already in the system.",
      ],
      role: "Sole developer, product designer and documentation author.",
      process: [
        { title: "Product definition", detail: "Wrote PRD, MVP scope, data model, roles-and-permissions matrix and tech decisions before any code — all kept in the repository's docs/ folder as the source of truth." },
        { title: "Foundation & RBAC", detail: "Built the Supabase schema with row-level security so isolation is enforced in PostgreSQL, then layered the Master User and RBAC system on top." },
        { title: "Master data & question bank", detail: "Implemented master data, exam masters and question management, followed by the TQA review workflow that moves a question from draft to approved." },
        { title: "Output generation", detail: "Added .docx generators for exam booklets and official minutes, so the system produces the paperwork rather than feeding another tool." },
        { title: "Marking & recap", detail: "Built OMR plus manual correction, score recapitulation, and the automatic honorarium calculation that closes the loop end-to-end." },
        { title: "Operational hardening", detail: "Added per-period archiving, in-app notifications and JSON backup so a finished exam period can be closed out and retrieved later." },
      ],
      keyFeatures: [
        "Role-based access control enforced by PostgreSQL row-level security",
        "Question bank with a multi-stage TQA review workflow",
        "Exam scheduling with invigilator assignment",
        "Exam booklet and official minutes generated as .docx",
        "OMR and manual marking feeding a single score recap",
        "Automatic teacher honorarium calculation",
        "Per-period archive, in-app notifications and JSON backup",
      ],
      outcomes: [
        "Phases 0–3 plus Phase 4a (class groups and assignment) are complete and deployed.",
        "The full chain — master data → question bank → TQA → schedule → marking → recap → honorarium — is implemented end-to-end.",
        "The public deployment intentionally runs without a connected database, so no school data is exposed.",
      ],
      lessons: [
        "Writing the data model and permissions matrix before the UI made the row-level security policies straightforward instead of retrofitted.",
        "Generating .docx from the system removed the step where staff re-typed data into Word, which was where most errors had been entering the process.",
        "Scoping by phase kept a large system shippable: each phase left something schools could actually use.",
      ],
    },
  },
  {
    id: "teachmate",
    name: "TeachMate",
    slug: "teachmate",
    category: "EdTech Platform",
    description:
      "Teacher assistant platform for grading, attendance, class participation, teaching journals and AI-assisted lesson planning.",
    longDescription:
      "TeachMate is the daily administrative companion a classroom teacher actually needs: weighted grade processing across chapters, attendance recap, a points-based class participation tracker, student notes, teaching journal, teaching and school schedules, a school floor plan, plus lesson plan and teaching module generators.",
    problem:
      "A teacher's administrative load — grades, attendance, participation, journals, lesson plans — is spread across workbooks and paper. Producing the end-of-semester report means reconciling all of them by hand.",
    contribution:
      "Sole developer. Designed and built the whole dashboard: the weighted grading engine (chapter / attendance / participation / final exam), the participation point system, attendance and recap views, scheduling, and the lesson plan and teaching module generators.",
    technologies: ["JavaScript", "HTML", "CSS", "Google Apps Script", "GitHub Pages"],
    liveUrl: "https://evanpryg.github.io/myadminsteacher/",
    githubUrl: "https://github.com/evanpryg/myadminsteacher",
    thumbnail: "/assets/projects/myadminsteacher.png",
    gallery: ["/assets/projects/myadminsteacher.png"],
    status: "Live",
    featured: true,
    year: "2026",
    caseStudy: {
      overview:
        "TeachMate collapses a teacher's scattered administrative files into one dashboard, with the report-card calculation built in rather than rebuilt by hand each semester.",
      problem:
        "Teaching administration is repetitive but unforgiving: attendance here, participation there, chapter scores in a third workbook, and a report-card formula that has to be reapplied every semester. The work is not hard, it is just voluminous — and every manual transfer is a chance to introduce an error.",
      objectives: [
        "Put grades, attendance, participation, notes and journals behind one interface.",
        "Make the report-card weighting configurable instead of hard-coded.",
        "Turn class participation into something measurable rather than remembered.",
        "Cut lesson plan and teaching module drafting time with generators.",
      ],
      role: "Sole developer and designer; also the first user, in my own classes.",
      process: [
        { title: "Start from the real workload", detail: "Mapped the administrative tasks actually performed each week rather than designing from a feature list." },
        { title: "Grading engine first", detail: "Built configurable report-card weighting (chapter, attendance, participation, final exam) as the core, since every other module feeds it." },
        { title: "Participation as data", detail: "Designed a points system — asking +1, answering +2, presenting +3, sleeping −1, disruptive −1 — so participation becomes a recap instead of an impression." },
        { title: "Scheduling and journals", detail: "Added teaching schedule with weekly recurrence, school schedule, floor plan and teaching journal." },
        { title: "Generators", detail: "Added lesson plan and teaching module generators to cut drafting time on the documents teachers produce most often." },
      ],
      keyFeatures: [
        "Configurable report-card weighting across chapter, attendance, participation and final exam",
        "Attendance input and per-class recap (present / permitted / sick / absent)",
        "Points-based class participation tracker with daily and date-range recap",
        "Student notes and teaching journal",
        "Teaching schedule with weekly recurrence, school schedule and floor plan",
        "Lesson plan and teaching module generators",
      ],
      outcomes: [
        "Deployed and in use as a working teacher dashboard on GitHub Pages.",
        "The full semester chain — daily input through to final grade recap — is implemented in the live build.",
      ],
      lessons: [
        "Making the weighting configurable rather than fixed was what let the tool survive a change in school grading policy.",
        "Turning participation into a point stream made the semester recap a query instead of a recollection.",
      ],
    },
  },
  {
    id: "codequest",
    name: "CodeQuest",
    slug: "codequest",
    category: "EdTech Platform",
    description:
      "Classroom companion for teaching programming — manages the learning flow, submissions, progress and gamification, not the code editor.",
    longDescription:
      "CodeQuest deliberately is not an online IDE. Students keep writing code in VS Code or IDLE; CodeQuest handles everything around that — chapter structure, assignment submission, progress monitoring, code presentation and gamification with XP, levels and achievements.",
    problem:
      "Browser-based coding platforms pull students away from the real tools they need to learn. But without a system around the lesson, a teacher cannot see who is stuck, who has submitted, or who is ahead.",
    contribution:
      "Sole developer. Authored the PRD, MVP scope, data model and tech decisions, then built the Supabase foundation: full schema, triggers for automatic teacher profiles and chapter templates, the XP-to-level function, row-level security isolating teachers from each other and students from each other, a student-login Edge Function, and pgTAP tests proving the isolation holds.",
    technologies: [
      "React", "Vite", "TypeScript", "Tailwind CSS", "Supabase",
      "PostgreSQL", "Row Level Security", "Edge Functions", "Realtime", "pgTAP", "SheetJS",
    ],
    liveUrl: "https://codequest-smasif.vercel.app",
    githubUrl: "https://github.com/evanpryg/codequest-smasif",
    thumbnail: null,
    gallery: [],
    status: "Development",
    featured: true,
    year: "2026",
    note: "The public deployment is the frontend shell only — it runs without a connected Supabase instance, so sign-in and class data are unavailable there.",
    caseStudy: {
      overview:
        "CodeQuest surrounds a programming lesson with structure — chapters, submissions, progress, gamification — while leaving the actual coding in the professional tools students should be learning.",
      problem:
        "The usual answer to teaching programming is an in-browser editor, which is convenient for the teacher and misleading for the student: they never meet a real toolchain. Remove the browser editor, though, and the teacher loses all visibility into who has submitted, who is stuck and who is ahead.",
      objectives: [
        "Keep students in real editors while giving teachers visibility into progress.",
        "Enforce isolation between teachers, and between students, in the database itself.",
        "Structure a course as chapters with a boss challenge, created automatically.",
        "Add gamification — XP, levels, achievements — that follows from submitted work.",
      ],
      role: "Sole developer, product author and database designer.",
      process: [
        { title: "Decide what not to build", detail: "Ruled out an in-browser IDE and wrote that decision down in TechDecisions.md, so the scope stayed an orchestration layer rather than an editor." },
        { title: "Documents as source of truth", detail: "Wrote PRD, MVP scope and data model first; the repository treats those four documents as authoritative over the code." },
        { title: "Security foundation", detail: "Built the schema, then row-level security policies isolating teacher from teacher and student from student — enforced in PostgreSQL rather than the UI." },
        { title: "Automation via triggers", detail: "Added triggers for automatic teacher profiles, a chapter template of three small tasks plus one boss, and an XP-to-level function." },
        { title: "Prove the isolation", detail: "Wrote pgTAP tests that demonstrate the RLS policies actually hold, instead of assuming them." },
      ],
      keyFeatures: [
        "Students keep using VS Code or IDLE — the platform manages the flow, not the editing",
        "Complete Supabase schema with triggers and chapter templates",
        "Row-level security isolating teachers and students, proven by pgTAP tests",
        "Student authentication via a Supabase Edge Function",
        "XP-to-level progression with nine seeded achievements",
      ],
      outcomes: [
        "Milestone 1 (data and security foundation) is complete: schema, triggers, RLS, seeded achievements, Edge Function auth and passing pgTAP isolation tests.",
        "Feature UI modules — Core, Learning, Classroom, Gamification — are the next milestone and are not yet built.",
      ],
      lessons: [
        "Writing down what the product deliberately will not do kept scope stable better than any feature list.",
        "Testing row-level security with pgTAP turned 'the policy should isolate them' into something demonstrable.",
      ],
    },
  },
  {
    id: "lab-booking",
    name: "School Laboratory Management",
    slug: "lab-booking",
    category: "EdTech Platform",
    description:
      "Laboratory booking and inventory system with capacity limits, overlap checking and Excel import/export.",
    longDescription:
      "A static frontend backed by Supabase for managing school laboratory bookings: passwordless teacher login, admin login, bookings validated against a 30-participant capacity limit and time-overlap checks computed in the database, automatic lab status, equipment and teacher CRUD, Excel/CSV import with downloadable templates, Excel report export and a FullCalendar schedule view.",
    problem:
      "Lab bookings made on a paper sheet or group chat collide — two classes arrive for the same room, or a booking exceeds what the lab can hold — and equipment records drift away from reality.",
    contribution:
      "Sole developer. Built the static frontend and the Supabase backend, including the database-side overlap and capacity validation, the Excel import templates with an instructions sheet, and the Excel report exports.",
    technologies: [
      "JavaScript", "HTML", "Tailwind CSS", "Supabase", "PostgreSQL",
      "Row Level Security", "FullCalendar", "SheetJS", "SweetAlert2", "Lucide", "GitHub Pages",
    ],
    liveUrl: "https://evanpryg.github.io/lab-booking-supabase/",
    githubUrl: "https://github.com/evanpryg/lab-booking-supabase",
    thumbnail: null,
    gallery: [],
    status: "Live",
    featured: false,
    year: "2026",
    caseStudy: null,
  },
  {
    id: "pylab",
    name: "PyLab",
    slug: "pylab",
    category: "EdTech Platform",
    description:
      "Web-based Python compiler and practical-exam runner for the classroom, with rubric-based automatic scoring.",
    longDescription:
      "PyLab gives a class a Python environment without installing anything, and adds a case-study practical exam (Event Budget Planner) with automatic rubric scoring and a PIN-protected admin page. It ships in two forms: an offline build where the teacher's laptop serves the class over the local network, and an online build where Python runs in the student's own browser via Pyodide with results stored in Supabase.",
    problem:
      "Practical programming exams need every student to have a working Python environment and the teacher to collect and mark results — hard to guarantee on school machines, and slow to mark by hand.",
    contribution:
      "Sole developer. Built both deployment modes, the rubric-based automatic scoring, the PIN-protected admin area, and the student roster import tool that builds the class list from a school spreadsheet.",
    technologies: ["Python", "Pyodide", "JavaScript", "HTML", "Supabase", "Vercel"],
    liveUrl: null,
    githubUrl: "https://github.com/evanpryg/coding",
    thumbnail: null,
    gallery: [],
    status: "Development",
    featured: false,
    year: "2026",
    caseStudy: null,
  },
  {
    id: "live-quiz-arena",
    name: "Live Quiz Arena",
    slug: "live-quiz-arena",
    category: "EdTech Platform",
    description:
      "Live quiz system for vertical broadcasts, with an operator panel, a transparent OBS overlay and a backend holding timer, validation and scoring.",
    longDescription:
      "A locally-run live quiz application built for vertical streaming: an admin panel for the operator, a transparent overlay for OBS, and a backend that owns the timer, answer validation and leaderboard. In this version comments and gifts come from a local simulator only — there is no integration with any streaming platform account, and no transactions of any kind.",
    problem:
      "Running an interactive quiz on a live stream means reading comments, timing questions and keeping score at the same time — not something one person can do reliably while presenting.",
    contribution:
      "Sole developer. Built the backend (timer, answer validation, scoring), the operator admin panel, the transparent OBS overlay, and the local comment simulator used in place of any platform integration.",
    technologies: ["Python", "JavaScript", "HTML", "WebSocket", "OBS Studio"],
    liveUrl: null,
    githubUrl: null,
    thumbnail: null,
    gallery: [],
    status: "Development",
    featured: false,
    year: "2026",
    note: "Runs locally on Windows. Comments and gifts come from a local simulator; there is no platform integration and no transactions.",
    caseStudy: null,
  },
  {
    id: "ruang-cerita-bk",
    name: "Ruang Cerita BK",
    slug: "ruang-cerita-bk",
    category: "EdTech Platform",
    description:
      "Offline-first counselling assessment form for schools — runs on the school's own network with no internet dependency.",
    longDescription:
      "A guidance-and-counselling assessment web form built for offline use on a school's local Wi-Fi. It runs entirely on native technology with no CDN or external API, served from a teacher's laptop via XAMPP so students can fill it in from any device on the network.",
    problem:
      "School counselling assessments need to run during class time on school Wi-Fi, where internet access is unreliable and student responses should not leave the building.",
    contribution:
      "Sole developer. Built the form, the submission pipeline and the MySQL schema, and wrote the installation guide that lets a non-technical teacher set it up on XAMPP.",
    technologies: ["PHP", "MySQL", "HTML", "CSS", "XAMPP"],
    liveUrl: null,
    githubUrl: null,
    thumbnail: null,
    gallery: [],
    status: "Prototype",
    featured: false,
    year: "2026",
    note: "Built for offline LAN testing; intentionally has no external dependencies.",
    caseStudy: null,
  },
  {
    id: "smasif-mobile",
    name: "SMASIF Mobile",
    slug: "smasif-mobile",
    category: "EdTech Platform",
    description: "Mobile-first school web app built on Google Apps Script.",
    longDescription:
      "A mobile-oriented school application built on Google Apps Script, using Sheets as the backing store so it fits the tooling schools already have licences for.",
    problem:
      "Schools already run on Google Workspace. Standing up a separate backend for an internal app adds cost and an account to manage.",
    contribution: "Sole developer — app structure, pages, client-side logic and the Apps Script API layer.",
    technologies: ["Google Apps Script", "JavaScript", "HTML", "CSS", "Google Sheets"],
    liveUrl: null,
    githubUrl: null,
    thumbnail: null,
    gallery: [],
    status: "Development",
    featured: false,
    year: "2026",
    caseStudy: null,
  },

  // ───────────────────────────── AI & Automation ─────────────────────────────
  {
    id: "kaih-hub",
    name: "KAIH Smart Analytics & AI Intervention Hub",
    slug: "kaih-smart-analytics",
    category: "AI & Automation",
    description:
      "Analytics dashboard mapping student habit-consistency across seven pillars, with Gemini AI generating targeted interventions.",
    longDescription:
      "Built for Tim BSH at SMA Progresif Bumi Shalawat as part of a Gemini AI × Kemendikdasmen programme, KAIH evaluates the consistency of the 'Tujuh Kebiasaan Anak Indonesia Hebat' (Seven Habits of Great Indonesian Children). It maps 50 students across four survey rounds — 200 responses against 28 indicators — into a pillar-by-pillar breakdown, trend view, per-student drill-down, and a live AI section that proposes precise interventions for the weakest pillars.",
    problem:
      "Character-habit surveys produce a pile of responses that nobody turns into action. Without analysis, a school cannot tell which habit is actually failing or which students need help.",
    contribution:
      "Built the analytics dashboard end-to-end: the data model over 28 indicators, the seven-pillar consistency visualisations, the trend and per-student views, a judging mode with a privacy toggle, and the Gemini AI integration that generates intervention proposals from the measured gaps.",
    technologies: ["HTML", "JavaScript", "CSS", "Chart visualisation", "Gemini AI", "GitHub Pages"],
    liveUrl: "https://evanpryg.github.io/7kaih_bsh/",
    githubUrl: "https://github.com/evanpryg/7kaih_bsh",
    thumbnail: "/assets/projects/7kaih.png",
    gallery: ["/assets/projects/7kaih.png"],
    status: "Live",
    featured: true,
    year: "2026",
    note: "Built with Tim BSH, SMA Progresif Bumi Shalawat, for a Gemini AI × Kemendikdasmen programme.",
    caseStudy: {
      overview:
        "KAIH turns a character-habit survey into a decision tool: it shows which of seven habit pillars is weakest, who is affected, and what to do about it — with Gemini AI drafting the intervention.",
      problem:
        "A school ran a quantitative survey on the Seven Habits of Great Indonesian Children: 50 students, four rounds, 28 indicators, 200 responses. That is more than enough data to act on and far too much to read. Without a layer that converts responses into priorities, the survey ends as a file nobody opens.",
      objectives: [
        "Reduce 200 responses across 28 indicators into a readable per-pillar consistency score.",
        "Identify which pillars are strong and which need intervention first.",
        "Let a reviewer drill from the summary into a single pillar or a single student.",
        "Use AI to propose interventions grounded in the measured gaps rather than generic advice.",
        "Keep student identities protectable during public presentation.",
      ],
      role: "Developer and data-visualisation designer, working with Tim BSH.",
      process: [
        { title: "Model the instrument", detail: "Encoded the survey structure — seven pillars, four indicators each, four collection rounds — so the dashboard computes from the instrument rather than from hard-coded totals." },
        { title: "Full-consistency metric", detail: "Chose 'full consistency' per indicator as the headline measure, which distinguishes a habit that is occasionally present from one that is actually established." },
        { title: "Summary-to-detail navigation", detail: "Built five views — summary, pillar breakdown, response trend, student data, and solutions — so a reviewer can start at the overview and drill into any bar or card." },
        { title: "Privacy and presentation modes", detail: "Added a privacy toggle and a judging mode so the same dashboard can be shown publicly without exposing individual students." },
        { title: "AI intervention layer", detail: "Wired Gemini AI into the solutions view so interventions are generated against the specific pillars the data flagged, with a simulation test to try them before committing." },
      ],
      keyFeatures: [
        "Seven-pillar consistency analysis over 28 indicators and 200 responses",
        "Priority banding — strong (≥80%), stable (57–79.9%), priority (<57%)",
        "Interactive drill-down from chart bars into per-pillar and per-student detail",
        "Response-trend view across the four collection rounds",
        "Live Gemini AI intervention generation with a simulation test",
        "Privacy toggle and judging mode for public presentation",
      ],
      outcomes: [
        "The dashboard reports an average full-consistency of 61.2% across the seven pillars, from 200 valid responses collected 2–13 November 2026.",
        "Strongest pillar measured: Pillar 2 (worship) at 90.0%. Highest-priority pillar: Pillar 3 (exercise) at 51.0%.",
        "Four behavioural gaps — exercise, diet, sleep and morning readiness — were isolated as intervention targets.",
      ],
      lessons: [
        "Measuring full consistency rather than average frequency changed which pillars looked like problems — averages had hidden the gaps.",
        "AI was most useful at the last step, proposing interventions against gaps the analysis had already isolated, rather than being asked to find the gaps itself.",
        "A privacy toggle was a prerequisite for showing real student data outside the room, not an afterthought.",
      ],
    },
  },
  {
    id: "starlight-agent",
    name: "Starlight — Personal AI Agent",
    slug: "starlight-agent",
    category: "AI & Automation",
    description:
      "A 24/7 personal agent on Windows, commanded in plain language through Telegram, with a supervisor, eight workers and read-only market data.",
    longDescription:
      "Starlight is a personal AI agent running continuously on a Windows laptop, controlled through a Telegram bot in everyday language. It manages Telegram chats, reads trading signals from monitored groups, pulls Bybit market data read-only, and tests those signals through paper trading — plus a local web dashboard. Architecturally it is a supervisor process running eight isolated workers with automatic restart, single-instance locking and clean shutdown.",
    problem:
      "Claims that arrive in chat groups are treated as facts. There was no mechanism to capture a claim, log it, and test it against real data over time.",
    contribution:
      "Sole developer. Built the supervisor-and-worker architecture, the Telegram natural-language command interface, the signal pipeline (parse → validate → deduplicate → paper trade), the read-only market data layer and the local dashboard. Wrote the 344-test suite and the Phase 1 audit report.",
    technologies: ["Python", "Telegram Bot API", "pytest", "asyncio", "SQLite", "Web dashboard"],
    liveUrl: null,
    githubUrl: "https://github.com/evanpryg/trading",
    thumbnail: null,
    gallery: [],
    status: "Development",
    featured: true,
    year: "2026",
    note: "Not a trading system. No orders are placed, no exchange API keys are used, and no real money is involved — signals are treated as claims to be tested, never as recommendations.",
    caseStudy: {
      overview:
        "Starlight is an experiment in giving a personal agent a real job: sit on a stream of unverified claims, log them, and simulate the outcome so the claims can be judged on record instead of on memory.",
      problem:
        "Signals posted in chat groups get believed or dismissed on impression. Nobody keeps score. The interesting question — would following these claims actually have worked? — needs an agent that captures every claim as it arrives and simulates it consistently.",
      objectives: [
        "Accept commands in plain language rather than a command syntax.",
        "Run continuously and survive crashes without supervision.",
        "Treat incoming signals as claims to be tested, never as recommendations.",
        "Keep all market access strictly read-only, with no order placement and no exchange keys.",
      ],
      role: "Sole developer and architect.",
      process: [
        { title: "Set the safety boundary first", detail: "Fixed the constraint before building: read-only market data, no exchange API keys, no orders, paper trading only. Everything else was designed inside that boundary." },
        { title: "Supervisor and workers", detail: "Built a supervisor running eight isolated workers, each with its own data, so one failing subsystem cannot take down the rest." },
        { title: "Resilience", detail: "Added automatic worker restart, single-instance locking so a second supervisor is refused, and clean shutdown that leaves no orphaned processes." },
        { title: "Signal pipeline", detail: "Implemented parse → validate → deduplicate → paper trade, so a repeated claim does not count twice." },
        { title: "Verification", detail: "Wrote 344 unit and integration tests, then verified the running system: eight workers up in about 23 seconds, a killed worker back in 18 seconds, clean stop with no residue." },
      ],
      keyFeatures: [
        "Plain-language command interface over a Telegram bot",
        "Supervisor with eight isolated workers and automatic restart",
        "Single-instance locking and clean shutdown",
        "Signal pipeline with parsing, validation, deduplication and paper trading",
        "Read-only market data — no API keys, no orders, no real money",
        "Local web dashboard",
      ],
      outcomes: [
        "344 unit and integration tests pass under pytest.",
        "Verified in operation: supervisor plus eight workers reach running state in roughly 23 seconds; a deliberately killed worker restarts within 18 seconds; a second supervisor instance is correctly refused; clean stop leaves no processes behind.",
        "Signal pipeline verified end-to-end with test messages, without a live Telegram connection.",
      ],
      lessons: [
        "Writing the safety boundary down first — read-only, no keys, no orders — made every later design decision easier, because the tempting shortcuts were already ruled out.",
        "Process-level resilience mattered more than model quality: an agent that silently dies at 3am is worth less than a simpler one that restarts itself.",
        "Treating incoming signals as claims to be logged and tested, rather than instructions to be followed, is the difference between an experiment and a liability.",
      ],
    },
  },

  // ───────────────────────────── Web Products ─────────────────────────────
  {
    id: "pianoku",
    name: "PianoKu",
    slug: "pianoku",
    category: "Web Product",
    description:
      "Learn piano from zero with MIDI input, falling notes, 3D hands showing fingering, and AI that turns audio into practisable notes.",
    longDescription:
      "PianoKu teaches piano from the beginning: 20 lessons across 5 units, falling-note practice with a wait mode that pauses until the right key is pressed, timing-accuracy scoring, and animated 3D hands that show which finger to use. It imports MIDI and audio — Spotify's basic-pitch model converts audio to notes locally in the browser — then opens the result in a piano-roll editor for cleanup before saving it as a practice song.",
    problem:
      "Beginners learning piano alone cannot tell which finger to use, and most practice material is locked to whatever songs an app ships with.",
    contribution:
      "Sole developer. Built the Web MIDI integration, the falling-note engine with wait and real-time modes, the 3D hand visualisation with automatic fingering, the in-browser audio-to-notes pipeline using basic-pitch, and the piano-roll editor used to clean up detected notes.",
    technologies: [
      "React", "TypeScript", "Vite", "Three.js", "React Three Fiber", "Drei",
      "Web MIDI API", "Tone.js MIDI", "Spotify basic-pitch", "Zustand", "Vercel",
    ],
    liveUrl: null,
    githubUrl: "https://github.com/evanpryg/piano",
    thumbnail: "/assets/projects/piano.png",
    gallery: ["/assets/projects/piano.png"],
    status: "Development",
    featured: true,
    year: "2026",
    note: "Deployed to Vercel with deployment protection enabled, so the deployment URL asks for a sign-in and is not listed here as a public demo. The screenshot was captured from a local build.",
    caseStudy: {
      overview:
        "PianoKu is a self-teaching piano app where the two hardest parts of learning alone — knowing which finger to use, and practising the song you actually want — are both solved in the browser.",
      problem:
        "A beginner practising alone hits two walls. First, falling-note apps show which key to press but not which finger, so bad technique sets in early. Second, the practice library is fixed: the song you want to learn is usually not in it, and converting audio to notes normally means uploading a file to someone's server.",
      objectives: [
        "Show fingering, not just which key — visibly, while playing.",
        "Let any MIDI or audio file become practice material.",
        "Keep audio conversion on the user's own machine.",
        "Work without a physical piano, so the laptop keyboard is enough to start.",
        "Structure progression so a beginner knows what to do next.",
      ],
      role: "Sole developer and designer.",
      process: [
        { title: "MIDI foundation", detail: "Built on the Web MIDI API with a monitor for all incoming messages — keys, velocity, pedal, clock, SysEx — so real hardware behaviour was visible during development." },
        { title: "Two practice modes", detail: "Implemented wait mode (the song pauses until the correct key is pressed) and real-time mode with Perfect/Good/Miss scoring, covering both learning and performing." },
        { title: "3D hands", detail: "Added Three.js hands that move to the next note with the required finger lit and numbered 1–5, which is the part a falling-note display cannot convey." },
        { title: "Audio to notes, locally", detail: "Integrated Spotify's basic-pitch so audio becomes notes in the browser with no upload, then auto-inferred hand assignment and fingering." },
        { title: "Cleanup editor", detail: "Built a piano-roll editor — drag, resize, split hands, quantise to grid, drop weak notes, merge fragments, discard octave ghosts — because raw detection is never clean enough to practise against." },
        { title: "Structured progression", detail: "Laid out 20 lessons in 5 units, each with three stages gated on accuracy thresholds, so progression is earned rather than browsed." },
      ],
      keyFeatures: [
        "20 lessons across 5 units, each with three accuracy-gated stages",
        "Falling notes with wait mode and real-time Perfect/Good/Miss scoring",
        "3D hands showing the required finger, numbered 1–5",
        "Falling-note, staff-notation or combined display, synchronised",
        "MIDI and audio import, with audio-to-notes running locally via basic-pitch",
        "Piano-roll editor for cleaning detected notes before saving",
        "Playable with laptop keyboard when no MIDI piano is connected",
      ],
      outcomes: [
        "MVP stages 1–6 are implemented and running; the build is deployed to Vercel behind deployment protection rather than published publicly.",
        "Audio-to-note conversion runs entirely in the browser — no file leaves the user's machine.",
        "Requires Chrome or Edge: Firefox and Safari do not yet support Web MIDI.",
      ],
      lessons: [
        "Running the AI model in the browser removed the upload step and the privacy question at the same time — the constraint improved the product.",
        "Automatic note detection is never clean enough to practise against; the editor was not optional polish, it was what made the feature usable.",
        "The 3D hands turned out to be the differentiator, because fingering is exactly what a flat falling-note display cannot show.",
      ],
    },
  },
  {
    id: "serasi",
    name: "Serasi",
    slug: "serasi",
    category: "Web Product",
    description:
      "Wedding planning platform for Indonesian couples — one shared account for two, with budget, vendors, guests, and a personality and deep-talk layer.",
    longDescription:
      "Serasi is built around one idea: a wedding is planned by two people, so it should be one account shared by both partners, each with their own theme. It covers budget, vendors, payments, checklist, guest list and run-of-show, plus a 16-type personality test and 40 deep-talk questions for couples to understand each other before marrying.",
    problem:
      "Wedding planning tools assume a single user, so couples end up coordinating across two apps and a chat thread — and nothing in them addresses the conversations a couple should actually be having first.",
    contribution:
      "Sole developer. Built the React 19 + Vite frontend and the Supabase backend: the shared two-member account with link/code invitation, the design system, authentication with password reset, onboarding, the dashboard computed from live data, the personality test and deep-talk modules, and the finance calculation layer with tests.",
    technologies: [
      "React", "TypeScript", "Vite", "Tailwind CSS", "React Router", "Motion",
      "Supabase", "PostgreSQL", "Row Level Security", "Supabase Storage", "Zod", "Vitest",
    ],
    liveUrl: "https://serasi-gules.vercel.app",
    githubUrl: "https://github.com/evanpryg/serasi",
    thumbnail: "/assets/projects/serasi.png",
    gallery: ["/assets/projects/serasi.png"],
    status: "Development",
    featured: true,
    year: "2026",
    note: "Sprints 1–2 plus the couple-account module are complete. Budget, planning and guest modules are in progress and currently show 'coming soon' states.",
    caseStudy: {
      overview:
        "Serasi treats a wedding as something two people plan together, and builds the product around a shared account rather than a single user with a guest.",
      problem:
        "Every wedding planning tool assumes one account holder. In practice both partners need to add vendors, check the budget and update the guest list — so couples end up splitting the work across two apps and a chat thread, and the real state of the plan lives nowhere. Separately, the questions that matter most before a wedding are not logistical, and no planning tool touches them.",
      objectives: [
        "Make a single workspace genuinely shared by two partners, each with their own identity in it.",
        "Enforce data isolation between couples at the database level.",
        "Compute the dashboard from real data rather than entered summaries.",
        "Include a relationship layer — personality and structured conversation — alongside the logistics.",
      ],
      role: "Sole developer, product designer and database author.",
      process: [
        { title: "Foundation", detail: "Set up Vite, React 19, TypeScript and Tailwind v4 with a design system, then Supabase auth with email registration, password reset and private routes." },
        { title: "Schema and isolation", detail: "Built the schema with migrations and row-level security, then explicitly tested isolation between users rather than assuming it." },
        { title: "The two-person account", detail: "Implemented shared accounts capped at two members, joined by invitation link or code, with separate themes for each partner — the structural decision the whole product rests on." },
        { title: "Dashboard from live data", detail: "Made onboarding seed real budget categories and checklist items into the database, so the dashboard computes from actual rows instead of placeholder figures." },
        { title: "The relationship layer", detail: "Added a 16-type personality test and 40 deep-talk questions — the part that distinguishes Serasi from a project-management tool with a wedding theme." },
        { title: "Finance groundwork", detail: "Wrote and tested the budget calculation layer ahead of its UI, so the Budget sprint starts from verified logic." },
      ],
      keyFeatures: [
        "One account shared by two partners, each with their own theme",
        "Invitation by link or code, capped at two members",
        "Dashboard computed from live database rows seeded during onboarding",
        "16-type personality test and 40 structured deep-talk questions",
        "Cover photo support with Supabase Storage",
        "Tested finance calculation layer",
      ],
      outcomes: [
        "Sprint 1 (foundation) and Sprint 2 (database and workspace) are complete, plus the couple-account module.",
        "Budget, planning, guest and run-of-show pages are deployed as 'coming soon' states; their underlying data is already created and counted on the dashboard.",
        "Inter-user isolation has been explicitly tested.",
      ],
      lessons: [
        "The shared-account decision had to be made before the schema; retrofitting a second owner onto single-user tables would have meant rewriting most of it.",
        "Shipping honest 'coming soon' states beat hiding unfinished sections — the navigation tells the truth about where the product is.",
        "Writing and testing the finance logic before its UI meant the Budget sprint could focus on interface rather than arithmetic.",
      ],
    },
  },
  {
    id: "to-help",
    name: "To Help",
    slug: "to-help",
    category: "Web Product",
    description:
      "Interactive prototype for a local services marketplace connecting customers and helpers across Sidoarjo and Surabaya.",
    longDescription:
      "To Help is a demonstration prototype for a services marketplace combining the Fiverr and Freelancer models with offline on-demand work, focused on Sidoarjo and Surabaya. It walks through four perspectives — visitor, customer, helper and admin — with a guided presentation flow, escrow-style payment states and arrival codes shown as interface concepts.",
    problem:
      "Finding trustworthy local help — cleaning, deliveries, tutoring, repairs — happens through word of mouth, with no reliable way to judge a stranger or protect either side of the deal.",
    contribution:
      "Sole developer and designer. Built the full Next.js prototype: four role perspectives, the guided presentation flow, the service discovery and open-request flows, and the trust-and-safety concepts, all backed by browser localStorage.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Recharts", "Vercel"],
    liveUrl: "https://to-help.vercel.app",
    githubUrl: "https://github.com/evanpryg/to-help",
    thumbnail: "/assets/projects/to-help.png",
    gallery: ["/assets/projects/to-help.png"],
    status: "Prototype",
    featured: true,
    year: "2026",
    note: "Demonstration prototype, not a production application. No database, authentication, payments or identity verification. All data is fictional and stored in browser localStorage.",
    caseStudy: null,
  },
  {
    id: "klambi",
    name: "Klámbi.id",
    slug: "klambi-id",
    category: "Web Product",
    description:
      "AI platform for garment analysis and care, clothing restoration, and a circular textile recycling marketplace.",
    longDescription:
      "Klámbi.id is an AI-based platform covering garment analysis and care guidance, restoration services, and a circular marketplace for textile recycling — built as a Next.js 15 application with Supabase, mapping via Leaflet and analytics via Recharts.",
    problem:
      "Clothing gets discarded because owners do not know how to care for or restore it, and there is no accessible route from a worn garment into textile recycling.",
    contribution:
      "Collaborator on the web application build — Next.js 15 / React 19 frontend with Supabase, including the motion system documented in the repository.",
    technologies: [
      "Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase",
      "Leaflet", "Recharts", "Heroicons", "Vercel",
    ],
    liveUrl: "https://klambi-id-nine.vercel.app",
    githubUrl: "https://github.com/hafiswardhana-arch/Klambi.id",
    thumbnail: "/assets/projects/klambi.png",
    gallery: [
      "/assets/projects/klambi.png",
      "/assets/projects/klambi-2.png",
      "/assets/projects/klambi-3.png",
    ],
    status: "Live",
    featured: false,
    year: "2026",
    note: "Collaboration — repository owned by hafiswardhana-arch.",
    caseStudy: null,
  },
  {
    id: "polamatika",
    name: "Polamatika Course Landing",
    slug: "polamatika",
    category: "Web Product",
    description:
      "Landing page for a year-long online mathematics course for primary and junior-secondary students.",
    longDescription:
      "A conversion-focused landing page for an online mathematics course delivered via Zoom, built around the Polamatika method and aimed at SD/MI through SMP/MTs students.",
    problem:
      "An online course needs a single page that explains the offer, the schedule and the method clearly enough for a parent to decide.",
    contribution: "Sole developer — page structure, copy layout, responsive styling and SEO metadata.",
    technologies: ["HTML", "CSS", "JavaScript", "Netlify"],
    liveUrl: null,
    githubUrl: null,
    thumbnail: null,
    gallery: [],
    status: "Development",
    featured: false,
    year: "2026",
    caseStudy: null,
  },

  // ───────────────────────────── Tools & Systems ─────────────────────────────
  {
    id: "ljk-scanner-snbt",
    name: "LJK Scanner — OMR for SNBT",
    slug: "ljk-scanner-snbt",
    category: "Tools & Systems",
    description:
      "Offline optical mark recognition that reads scanned answer sheets without corner markers, then scores them with IRT/Rasch.",
    longDescription:
      "An OMR system built from real scanned answer sheets: 160-question SNBT format, skewed, dark and rotated scans included. It corrects orientation, skew and uneven lighting, reconstructs the bubble grid from the image rather than from a hard-coded template, distinguishes blank from double answers, reads identity fields via offline OCR, and scores by percentage, weighted, or IRT/Rasch on the 0–1000 SNBT scale. Everything runs locally; no file is sent anywhere.",
    problem:
      "Standard OMR fails on answer sheets without corner registration markers, and school scans are routinely skewed, dim or upside down. Marking 160 questions per student by hand is not viable.",
    contribution:
      "Sole developer. Designed the marker-free registration approach — using the answer table's own borders as fiducials — the grid reconstruction by clustering detected bubbles, the annulus-based darkness measurement that separates a filled bubble from printed ink, the IRT/Rasch scoring, and both the CLI and the local web interface.",
    technologies: [
      "Python", "OpenCV", "NumPy", "OCR", "IRT / Rasch scoring",
      "PDF processing", "Flask", "Excel export",
    ],
    liveUrl: null,
    githubUrl: null,
    thumbnail: null,
    gallery: [],
    status: "Development",
    featured: true,
    year: "2026",
    note: "Runs entirely offline — no scanned sheet is uploaded anywhere.",
    caseStudy: {
      overview:
        "An OMR pipeline that reads answer sheets which standard OMR cannot — no corner markers, imperfect scans — and takes them all the way to SNBT-scale scores.",
      problem:
        "Optical mark recognition normally depends on black corner markers to register the page. Real school answer sheets often do not have them, and real scans arrive skewed, unevenly lit, or rotated by 90 or 180 degrees. Without registration the whole pipeline fails, and marking 160 questions per student by hand is not an option.",
      objectives: [
        "Register the page without corner markers.",
        "Survive skew, rotation and uneven lighting from ordinary office scanners.",
        "Work across answer-sheet layouts without code changes.",
        "Distinguish a blank answer from a double answer, not just read a choice.",
        "Score on the SNBT 0–1000 scale, not only as a percentage.",
        "Keep every scan on the local machine.",
      ],
      role: "Sole developer and algorithm designer.",
      process: [
        { title: "Find a different fiducial", detail: "Used the answer table's own border as the registration reference: long horizontal and vertical lines extracted by morphology, largest line component taken as the table. The border does what corner markers would have done — fixes position, scale and skew." },
        { title: "Geometric correction", detail: "Used the table's four corners for perspective warping, but only when the polygon is genuinely close to a rectangle — answer tables are often L-shaped because the last block is partial. Otherwise fell back to a rotated bounding box aligned to the top and left edges." },
        { title: "Reconstruct, don't hard-code", detail: "Detected every bubble as a modal-sized contour, then clustered x and y positions into blocks, rows and choices. Block count, row count and choice count follow from detection, so a different layout works without touching the code. Missed bubbles are filled by grid interpolation." },
        { title: "Measure the right region", detail: "An empty bubble still contains ink — the printed ring and the letter inside it. Measured an annulus at 0.24d–0.38d, between the letter and the rim: white when empty, dark when filled. That separation is what makes the threshold reliable." },
        { title: "Identity and scoring", detail: "Added offline OCR for name, student number and class with matching against the student roster, then percentage, weighted and IRT/Rasch scoring on the 0–1000 scale." },
        { title: "Auditability", detail: "Produced overlay images alongside CSV, Excel, JSON and HTML reports, so any disputed reading can be checked against the actual sheet." },
      ],
      keyFeatures: [
        "Marker-free registration using the answer table border as fiducial",
        "Automatic correction for 0/90/180/270° rotation, skew and uneven lighting",
        "Bubble grid reconstructed from the image, so new layouts need no code changes",
        "Blank and double answers detected as distinct states",
        "Offline OCR for identity fields, matched against the student roster",
        "Percentage, weighted and IRT/Rasch scoring on the SNBT 0–1000 scale",
        "Subtest analysis, ranking, difficulty, discrimination and KR-20",
        "CSV, Excel, JSON, HTML reports and audit overlay images",
        "CLI and local web interface; fully offline",
      ],
      outcomes: [
        "Reads the real 160-question SNBT sheet format the system was built from, including the 25-question variant with a subject-code block.",
        "Handles the SNBT subtest structure directly: PU 30, PPU 20, PBM 20, PK 20, LBI 30, LBE 20, PM 20.",
        "Accepts multi-page PDFs and image formats (PNG/JPG/TIF/BMP/WEBP).",
      ],
      lessons: [
        "The constraint that looked fatal — no corner markers — had a better answer than adding them: the table border was already a stronger fiducial, present on every sheet.",
        "Measuring an annulus instead of the whole disc was the single change that made thresholding reliable, because printed ink inside the bubble had been the real noise source.",
        "Deriving the grid from detection rather than a template is what let the same code read answer sheets it was never designed for.",
      ],
    },
  },
  {
    id: "mypersonalnetworth",
    name: "My Networth & Money Tracker",
    slug: "mypersonalnetworth",
    category: "Tools & Systems",
    description:
      "Personal finance and investment portfolio tracker migrated from spreadsheets to a serverless Supabase architecture.",
    longDescription:
      "A dual-workspace personal finance tool — investment portfolio tracking alongside daily transaction budgeting — moved off Google Sheets onto Supabase, queried directly from the browser and deployed automatically to GitHub Pages on every push to main.",
    problem:
      "Tracking net worth and daily spending in spreadsheets stops scaling once there are several accounts and asset types, and there is no clean way to reach it from a phone.",
    contribution:
      "Sole developer. Designed the nine-table Supabase schema mirroring the original spreadsheets, built both workspaces, wrote the CSV migration path from Sheets, and set up the GitHub Actions deployment pipeline.",
    technologies: [
      "HTML", "JavaScript", "CSS", "Supabase", "PostgreSQL",
      "Row Level Security", "GitHub Actions", "GitHub Pages",
    ],
    liveUrl: "https://evanpryg.github.io/mypersonalnetworth/",
    githubUrl: "https://github.com/evanpryg/mypersonalnetworth",
    thumbnail: "/assets/projects/mypersonalnetworth.png",
    gallery: ["/assets/projects/mypersonalnetworth.png"],
    status: "Live",
    featured: false,
    year: "2026",
    caseStudy: null,
  },
  {
    id: "rts-portal",
    name: "RTS Score Entry Portal",
    slug: "rts-portal",
    category: "Tools & Systems",
    description: "Internal score entry portal for school assessment reporting.",
    longDescription:
      "A Google Apps Script portal for entering RTS assessment scores, built on Sheets so it fits within the school's existing Workspace setup.",
    problem: "Collecting assessment scores from many teachers through shared spreadsheets causes overwrites and formatting drift.",
    contribution: "Sole developer — form interface, validation and the Apps Script submission layer.",
    technologies: ["Google Apps Script", "JavaScript", "HTML", "Google Sheets"],
    liveUrl: null,
    githubUrl: null,
    thumbnail: null,
    gallery: [],
    status: "Development",
    featured: false,
    year: "2026",
    caseStudy: null,
  },
  {
    id: "pisa-sc-collector",
    name: "PISA & SC Collection App",
    slug: "pisa-sc-collector",
    category: "Tools & Systems",
    description: "Collection tool for PISA-style and school assessment submissions.",
    longDescription:
      "A Google Apps Script application for collecting PISA-style assessment and SC submissions, storing responses in Sheets.",
    problem: "Assessment submissions arriving by chat and email need a single structured intake point.",
    contribution: "Sole developer — intake form, client logic and the Apps Script backend.",
    technologies: ["Google Apps Script", "JavaScript", "HTML", "CSS", "Google Sheets"],
    liveUrl: null,
    githubUrl: null,
    thumbnail: null,
    gallery: [],
    status: "Development",
    featured: false,
    year: "2026",
    caseStudy: null,
  },
  {
    id: "glow-up",
    name: "Personal Glow Up",
    slug: "personal-glow-up",
    category: "Tools & Systems",
    description: "Self-improvement and habit tracking application.",
    longDescription:
      "A personal self-improvement and habit tracking app built on Google Apps Script, designed around daily consistency rather than long-term goal setting.",
    problem: "Habit tracking fails when logging takes longer than the habit itself.",
    contribution: "Sole developer — interface, tracking logic and the Apps Script data layer.",
    technologies: ["Google Apps Script", "JavaScript", "HTML", "CSS", "Google Sheets"],
    liveUrl: null,
    githubUrl: null,
    thumbnail: null,
    gallery: [],
    status: "Prototype",
    featured: false,
    year: "2026",
    caseStudy: null,
  },
];

/** The full inventory the UI renders from. */
export const projects: Project[] = [...coreProjects, ...learningMedia];

/** Projects highlighted in the Featured strip. */
export const featuredProjects: Project[] = projects.filter((p) => p.featured);

/** Projects that have a written case study. */
export const caseStudyProjects: Project[] = projects.filter((p) => p.caseStudy !== null);

/**
 * Categories that actually contain at least one project, in a stable order.
 * Empty categories never appear as filters.
 */
const CATEGORY_ORDER: ProjectCategory[] = [
  "EdTech Platform",
  "Interactive Learning Media",
  "AI & Automation",
  "Web Product",
  "Tools & Systems",
];

export const activeCategories: ProjectCategory[] = CATEGORY_ORDER.filter((c) =>
  projects.some((p) => p.category === c),
);

export const categoryCounts: Record<string, number> = projects.reduce<Record<string, number>>(
  (acc, p) => {
    acc[p.category] = (acc[p.category] ?? 0) + 1;
    return acc;
  },
  {},
);

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** Every distinct technology across the inventory. */
export const allTechnologies: string[] = Array.from(
  new Set(projects.flatMap((p) => p.technologies)),
).sort((a, b) => a.localeCompare(b));
