import type {
  CareerTrack,
  EducationStage,
  ImmediatePriority,
  LearningStyle,
  ProblemInterest,
} from '../types/career';

export const STAGE_LABELS: Record<
  EducationStage,
  { label: string; shortLabel: string; hint: string }
> = {
  'class-10': {
    label: 'Class 9–10 · Choosing a Stream',
    shortLabel: 'Class 9–10',
    hint: 'Deciding between Science, Commerce, and Humanities',
  },
  'class-12': {
    label: 'Class 11–12 · Degrees & Entrance Exams',
    shortLabel: 'Class 11–12',
    hint: 'Preparing for colleges, entrance tests, and early skills',
  },
  'early-college': {
    label: '1st–2nd Year College · Skills & Projects',
    shortLabel: '1st–2nd Year',
    hint: 'Building foundations, first portfolio projects, and hackathons',
  },
  'late-college': {
    label: '3rd–4th Year / Grad · Internships & First Job',
    shortLabel: '3rd–4th Year / Grad',
    hint: 'Converting projects into internships and full-time offers',
  },
};

export const INTEREST_OPTIONS: {
  id: ProblemInterest;
  label: string;
  description: string;
}[] = [
  {
    id: 'software-systems',
    label: 'Building apps, websites & software systems',
    description: 'Turning ideas into fast, reliable products people use daily',
  },
  {
    id: 'data-patterns',
    label: 'Finding patterns in data & applied AI',
    description: 'Using statistics, Python, and machine learning to predict and automate',
  },
  {
    id: 'visual-design',
    label: 'Designing interfaces & user experiences',
    description: 'Crafting clear visual layouts, user flows, and human-centered tools',
  },
  {
    id: 'hardware-robotics',
    label: 'Electronics, microcontrollers & robotics',
    description: 'Writing low-level code that talks directly to sensors, motors, and circuits',
  },
  {
    id: 'business-product',
    label: 'Business strategy, FinTech & product decisions',
    description: 'Understanding markets, revenue models, and why products grow',
  },
  {
    id: 'biology-health',
    label: 'Biology, genetics & healthcare research',
    description: 'Solving clinical, molecular, and public-health challenges with science',
  },
];

export const LEARNING_STYLE_OPTIONS: {
  id: LearningStyle;
  label: string;
  description: string;
}[] = [
  {
    id: 'hands-on-building',
    label: 'Hands-on building & tinkering',
    description: 'I learn fastest by shipping prototypes and fixing real bugs',
  },
  {
    id: 'structured-analysis',
    label: 'Structured math, logic & data analysis',
    description: 'I enjoy breaking complex problems into clear quantitative steps',
  },
  {
    id: 'creative-storytelling',
    label: 'Visual craft, people & storytelling',
    description: 'I notice layout details, human habits, and clear communication',
  },
  {
    id: 'research-discovery',
    label: 'Deep reading, labs & scientific discovery',
    description: 'I enjoy investigating how systems work from first principles',
  },
];

export const PRIORITY_OPTIONS: {
  id: ImmediatePriority;
  label: string;
  description: string;
}[] = [
  {
    id: 'choose-stream',
    label: 'Choose the right stream after Class 10',
    description: 'Understand which Class 11–12 subjects keep my future doors open',
  },
  {
    id: 'pick-career',
    label: 'Pick a realistic career direction',
    description: 'Compare day-to-day work, degrees, and what I should study first',
  },
  {
    id: 'build-projects',
    label: 'Learn skills & build portfolio projects',
    description: 'Stop watching random tutorials and ship proof-of-work',
  },
  {
    id: 'hackathons-internships',
    label: 'Join hackathons & land my first internship',
    description: 'Find beginner-friendly events and structured internship programs',
  },
  {
    id: 'land-first-job',
    label: 'Crack placements & get my first full-time job',
    description: 'Tighten my resume, cold outreach, and technical interview prep',
  },
];

export const CAREER_TRACKS: CareerTrack[] = [
  {
    id: 'software-engineering',
    title: 'Software & Full-Stack Engineering',
    shortTitle: 'Software Engineering',
    tagline:
      'Design, build, and deploy web apps, backend APIs, and scalable digital products.',
    dayInTheLife:
      'You break product features into clean code, design database tables and APIs, debug edge cases, review teammates’ pull requests, and ship live software to real users.',
    image: '/src/assets/images/track_hackathon_team_1796305396904.jpg',
    imageAlt: 'College students planning software architecture on a glass whiteboard at a university hackathon',
    primaryInterests: ['software-systems'],
    bestLearningStyles: ['hands-on-building', 'structured-analysis'],
    recommendedStreams: ['science-pcm', 'science-pcmb'],
    bridgeStreams: ['commerce-math', 'commerce-general', 'humanities', 'science-pcb'],
    commonDegrees: [
      'B.Tech / B.E. in Computer Science or IT',
      'B.Sc. Computer Science / BCA',
      'Any degree + strong GitHub portfolio & DSA',
    ],
    entranceExams: ['JEE Main / Advanced', 'BITSAT', 'CUET', 'NIMCET (for MCA)'],
    entryRoles: [
      'Software Development Engineer I (SDE-1)',
      'Frontend / Full-Stack Developer',
      'Backend API Engineer',
    ],
    indiaSalaryRange: '₹7–24 LPA',
    globalSalaryRange: '$90k–$145k / yr',
    firstJobPlaybook: {
      resumeFocus: [
        'Lead with 2 deployed full-stack projects (live URL + GitHub repo with clear README).',
        'Quantify technical depth: API latency reduced, queries indexed, test coverage, or real users onboarded.',
        'Keep skills grouped honestly (Languages, Frameworks, Databases, Tools) — never list tools you cannot explain.',
      ],
      interviewBreakdown: [
        'Data Structures & Algorithms: Arrays, HashMaps, Trees, Graphs, Sliding Window (150 focused problems beats 800 random ones).',
        'Project Deep-Dive: Be ready to draw your project database schema and explain 2 bugs you solved.',
        'Core CS Fundamentals: HTTP lifecycle, SQL vs NoSQL, indexing, Git workflow, and basic OS/concurrency.',
      ],
      coldEmailSubject: 'CS student — built a live [Relevant Tool] & excited about [Company]',
      coldEmailBody:
        'Hi [Founder / Engineering Lead],\n\nI have been following [Company] and noticed you are building [specific product feature]. I am a [Year] student who recently built and deployed [Project Name] using React, TypeScript, and PostgreSQL ([live link]).\n\nI would love to contribute as a software engineering intern this [Summer/Semester]. I kept my resume concise (attached) and would welcome a brief 10-minute chat if helpful.\n\nBest regards,\n[Your Name] · [GitHub Link]',
    },
    projects: [
      {
        id: 'proj-swe-starter',
        tier: 'Starter',
        title: 'Campus Expense & Split Tracker',
        problemStatement:
          'Build a clean web app where hostel roommates log shared expenses, settle balances, and export monthly CSV summaries.',
        tools: ['HTML/CSS', 'TypeScript', 'React', 'LocalStorage / SQLite'],
        estimatedWeeks: 2,
        deliverables: [
          'Responsive UI with form validation and clean state updates',
          'Exact settlement algorithm minimizing number of transactions',
          'Deployed live URL + README with screenshots',
        ],
        recruiterSignal:
          'Proves you can go beyond tutorial clones and ship a complete, bug-free interactive tool.',
      },
      {
        id: 'proj-swe-intermediate',
        tier: 'Intermediate',
        title: 'API-Backed Study Notes & Spaced-Repetition App',
        problemStatement:
          'Create an authenticated full-stack app where students organize subjects, share public decks, and review flashcards on an automated schedule.',
        tools: ['React', 'Node.js / Express', 'PostgreSQL', 'JWT Auth'],
        estimatedWeeks: 4,
        deliverables: [
          'REST API with input validation and proper HTTP status codes',
          'Normalized relational database schema with search & pagination',
          'Automated unit tests for scheduling logic + deployed backend',
        ],
        recruiterSignal:
          'Shows real full-stack ownership—authentication, database design, and production deployment.',
      },
      {
        id: 'proj-swe-capstone',
        tier: 'Capstone',
        title: 'Real-Time Collaborative Issue Board with Webhooks',
        problemStatement:
          'Build a fast project tracker supporting live multi-user updates, role-based workspace permissions, and activity audit logs.',
        tools: ['TypeScript', 'Next.js or React + Express', 'PostgreSQL', 'WebSockets', 'Docker'],
        estimatedWeeks: 6,
        deliverables: [
          'Real-time synchronization across browser tabs with optimistic UI',
          'Architecture diagram in README explaining data flow and scaling limits',
          'CI workflow running lint, typecheck, and integration tests',
        ],
        recruiterSignal:
          'Gives you deep system-design stories for SDE-1 and internship technical rounds.',
      },
    ],
    phases: [
      {
        id: 'swe-p1',
        phaseNumber: 1,
        title: 'Foundations & First Language',
        goal: 'Stop hopping languages. Master one language, Git, and how the web works.',
        stageAdvice: {
          'class-10':
            'Choose Science (PCM) if you want direct B.Tech eligibility. Spend 3 hours a week learning Python or HTML/CSS — never sacrifice Class 10 board clarity.',
          'class-12':
            'Focus on entrance exams first; use weekends to finish CS50x lectures and learn Git so you enter college ahead of the curve.',
          'early-college':
            'This is your highest-leverage phase. Complete CS50x and pick TypeScript or Python + C++ for DSA right away.',
          'late-college':
            'Audit your fundamentals quickly (2 weeks max) and jump straight into Phases 3 and 5 to ship projects and apply.',
        },
        milestones: [
          {
            id: 'swe-m1',
            title: 'Complete CS50x Problem Sets (Weeks 0–6)',
            summary:
              'Build genuine computational thinking with C, memory basics, Python, and SQL instead of memorizing syntax.',
            durationWeeks: 6,
            resourceName: 'Harvard CS50x',
            resourceUrl: 'https://cs50.harvard.edu/x/',
            cost: 'Free',
            deliverable: '6 submitted problem sets pushed to your GitHub profile',
            bestForStages: ['class-10', 'class-12', 'early-college'],
          },
          {
            id: 'swe-m2',
            title: 'Master Git, GitHub & Command Line Basics',
            summary:
              'Learn branching, pull requests, resolving merge conflicts, and writing clear commit messages.',
            durationWeeks: 1,
            resourceName: 'MIT Missing Semester',
            resourceUrl: 'https://missing.csail.mit.edu/',
            cost: 'Free',
            deliverable: 'Public GitHub profile with pinned repositories and clean README',
            bestForStages: ['class-12', 'early-college', 'late-college'],
          },
        ],
      },
      {
        id: 'swe-p2',
        phaseNumber: 2,
        title: 'Full-Stack Web & Core Computer Science',
        goal: 'Learn modern frontend, backend APIs, relational databases, and structured DSA.',
        stageAdvice: {
          'class-10':
            'Build small static HTML/CSS/JS pages and basic logic puzzles. Save backend frameworks for after Class 11.',
          'class-12':
            'Learn JavaScript fundamentals and build one simple web page after board exams conclude.',
          'early-college':
            'Work through Full Stack Open while solving 5 DSA problems a week consistently.',
          'late-college':
            'Focus strictly on REST APIs, SQL, React/TypeScript, and high-frequency NeetCode 150 patterns.',
        },
        milestones: [
          {
            id: 'swe-m3',
            title: 'Modern Frontend with React & TypeScript',
            summary:
              'Understand component architecture, state, hooks, accessibility, and API fetching.',
            durationWeeks: 5,
            resourceName: 'Full Stack Open (Parts 0–2)',
            resourceUrl: 'https://fullstackopen.com/en/',
            cost: 'Free',
            deliverable: 'Interactive React + TypeScript app deployed online',
            bestForStages: ['early-college', 'late-college'],
          },
          {
            id: 'swe-m4',
            title: 'Backend APIs, SQL Databases & Auth',
            summary:
              'Design normalized PostgreSQL tables, build Express REST endpoints, and handle authentication securely.',
            durationWeeks: 5,
            resourceName: 'Full Stack Open (Parts 3–4) + PostgreSQL Tutorial',
            resourceUrl: 'https://fullstackopen.com/en/',
            cost: 'Free',
            deliverable: 'Deployed backend API with database migrations and documentation',
            bestForStages: ['early-college', 'late-college'],
          },
          {
            id: 'swe-m5',
            title: 'Pattern-Based Data Structures & Algorithms',
            summary:
              'Practice 150 curated problems grouped by pattern (Two Pointers, Trees, Graphs, Dynamic Programming).',
            durationWeeks: 10,
            resourceName: 'NeetCode Roadmap',
            resourceUrl: 'https://neetcode.io/roadmap',
            cost: 'Free',
            deliverable: 'Personal notes log of 150 solved problems with time/space complexity',
            bestForStages: ['early-college', 'late-college'],
          },
        ],
      },
      {
        id: 'swe-p3',
        phaseNumber: 3,
        title: 'Proof-of-Work Portfolio Projects',
        goal: 'Replace generic to-do clones with 2–3 deployed projects solving real problems.',
        stageAdvice: {
          'class-10':
            'Build one fun starter project (like a study timer or quiz app) and show it to teachers or peers.',
          'class-12':
            'Ship the Starter project during your post-exam summer break before entering first year.',
          'early-college':
            'Complete the Starter and Intermediate projects by the end of 2nd year.',
          'late-college':
            'Ship the Intermediate and Capstone projects with crisp READMEs, live URLs, and 2-minute demo videos.',
        },
        milestones: [
          {
            id: 'swe-m6',
            title: 'Ship 2 Deployed Projects with Live Demos & Architecture Docs',
            summary:
              'Pick projects from the tiered briefs below, deploy them publicly, and record 90-second walkthrough demos.',
            durationWeeks: 6,
            resourceName: 'Waymark Project Briefs (Below)',
            resourceUrl: '#projects-section',
            cost: 'Free',
            deliverable: '2 live URLs + GitHub repos with architecture diagrams',
            bestForStages: ['early-college', 'late-college'],
          },
        ],
      },
      {
        id: 'swe-p4',
        phaseNumber: 4,
        title: 'Hackathons, Open Source & Real Experience',
        goal: 'Prove you can collaborate under real deadlines and contribute to existing codebases.',
        stageAdvice: {
          'class-10':
            'Join beginner-friendly online events like NASA Space Apps or MLH Global Hack Week.',
          'class-12':
            'Try one online hackathon during summer break to learn teamwork and pitching.',
          'early-college':
            'Participate in Smart India Hackathon / MLH and merge 3 open-source pull requests toward GSoC.',
          'late-college':
            'Convert hackathon builds or open-source PRs into direct referrals and startup internship interviews.',
        },
        milestones: [
          {
            id: 'swe-m7',
            title: 'Join 1 Hackathon & Merge 2 Open-Source Pull Requests',
            summary:
              'Build under a 36-hour deadline and experience real code reviews from external maintainers.',
            durationWeeks: 4,
            resourceName: 'MLH Seasons & Good First Issue',
            resourceUrl: 'https://goodfirstissue.dev/',
            cost: 'Free',
            deliverable: 'Devpost/GitHub hackathon submission + 2 merged external PRs',
            bestForStages: ['class-12', 'early-college', 'late-college'],
          },
        ],
      },
      {
        id: 'swe-p5',
        phaseNumber: 5,
        title: 'Internships, Resume & First Job Conversion',
        goal: 'Turn your portfolio into interviews through structured applications and direct outreach.',
        stageAdvice: {
          'class-10':
            'Too early for job hunting—focus on curiosity, strong math/logic, and small personal builds.',
          'class-12':
            'Explore STEP/Explore timelines so you know when early-year college internships open.',
          'early-college':
            'Apply to Google STEP / Microsoft Explore and reach out to 15 early-stage startups for summer roles.',
          'late-college':
            'Run a disciplined weekly pipeline: 15 targeted applications, 5 founder emails, and 2 mock interviews.',
        },
        milestones: [
          {
            id: 'swe-m8',
            title: 'Single-Page ATS Resume, Cold Outreach & Mock Interviews',
            summary:
              'Refine every bullet with measurable impact, apply early to cohorts, and rehearse live coding aloud.',
            durationWeeks: 4,
            resourceName: 'Tech Interview Handbook',
            resourceUrl: 'https://www.techinterviewhandbook.org/',
            cost: 'Free',
            deliverable: 'Reviewed 1-page PDF resume + 15 tracked applications in My Plan',
            bestForStages: ['early-college', 'late-college'],
          },
        ],
      },
    ],
  },

  {
    id: 'data-ai',
    title: 'Data Science & Applied AI',
    shortTitle: 'Data & Applied AI',
    tagline:
      'Turn messy real-world data into forecasts, analytics systems, and production machine learning models.',
    dayInTheLife:
      'You query large databases in SQL, explore trends and anomalies in Python, validate statistical hypotheses, train and evaluate machine learning models, and explain findings to decision-makers.',
    primaryInterests: ['data-patterns', 'software-systems'],
    bestLearningStyles: ['structured-analysis', 'research-discovery'],
    recommendedStreams: ['science-pcm', 'science-pcmb', 'commerce-math'],
    bridgeStreams: ['science-pcb', 'commerce-general', 'humanities'],
    commonDegrees: [
      'B.Tech CS / Data Science / AI',
      'B.Sc. Statistics / Mathematics / Data Science',
      'B.A. Economics (Quantitative) + Python & ML portfolio',
    ],
    entranceExams: ['JEE Main', 'CUET (Stats / Math / Econ)', 'IIT Madras BS Data Science', 'ISI Admission Test'],
    entryRoles: [
      'Junior Data Analyst',
      'Associate Data Scientist',
      'Machine Learning Engineer (Entry Level)',
    ],
    indiaSalaryRange: '₹7–22 LPA',
    globalSalaryRange: '$90k–$140k / yr',
    firstJobPlaybook: {
      resumeFocus: [
        'Show end-to-end data pipelines—not just clean Kaggle CSV notebooks. Highlight data cleaning, validation, and business metric impact.',
        'Include SQL mastery explicitly alongside Python, pandas, scikit-learn, and PyTorch.',
        'Link live interactive dashboards or deployed inference APIs so reviewers can test your model.',
      ],
      interviewBreakdown: [
        'SQL Fluency: Window functions, CTEs, joins, cohort retention queries.',
        'Probability & Statistics: Distributions, p-values, A/B testing pitfalls, bias-variance tradeoff.',
        'Applied ML Case Study: How you frame a problem, prevent data leakage, pick evaluation metrics, and monitor drift.',
      ],
      coldEmailSubject: 'Data & ML student — built a live [Domain] forecasting pipeline',
      coldEmailBody:
        'Hi [Data Science Lead],\n\nI noticed your team works heavily on [pricing / recommendations / risk modeling]. I am a [Year] student focused on applied ML and SQL analytics. Recently, I built an end-to-end forecasting pipeline using public [dataset] that cut prediction error by [X%] ([GitHub & live demo link]).\n\nI would love to be considered for a Data Science or Analytics internship this [term]. Resume attached for your review.\n\nWarm regards,\n[Your Name]',
    },
    projects: [
      {
        id: 'proj-data-starter',
        tier: 'Starter',
        title: 'City Transit & Air Quality Exploratory Study',
        problemStatement:
          'Clean open municipal air-quality and weather datasets to uncover seasonal spikes, commuter exposure windows, and statistically tested patterns.',
        tools: ['Python', 'pandas', 'SQL', 'Matplotlib / Plotly'],
        estimatedWeeks: 2,
        deliverables: [
          'Reproducible notebook with clear data-cleaning documentation',
          '5 clear, annotated charts answering real citizen questions',
          'Executive 1-page findings brief written in plain English',
        ],
        recruiterSignal:
          'Demonstrates statistical rigor and clear storytelling rather than flashy meaningless plots.',
      },
      {
        id: 'proj-data-intermediate',
        tier: 'Intermediate',
        title: 'E-Commerce Demand Forecasting & Churn Pipeline',
        problemStatement:
          'Build a multi-table SQL analytics warehouse and train a gradient-boosted model predicting 30-day customer churn with proper time-based validation.',
        tools: ['PostgreSQL / DuckDB', 'Python', 'scikit-learn / LightGBM', 'Streamlit'],
        estimatedWeeks: 4,
        deliverables: [
          'SQL feature-engineering scripts with zero temporal data leakage',
          'Precision-recall & calibration trade-off analysis',
          'Interactive web app allowing business users to inspect risk drivers',
        ],
        recruiterSignal:
          'Mirrors actual junior data scientist tasks at product and FinTech companies.',
      },
      {
        id: 'proj-data-capstone',
        tier: 'Capstone',
        title: 'Deployed Document Search & Classification Service',
        problemStatement:
          'Create an end-to-end applied ML service that indexes academic or regulatory PDFs, evaluates retrieval accuracy on a labeled test set, and tracks latency.',
        tools: ['Python', 'PyTorch', 'FastAPI', 'Evaluation Benchmark Suite', 'Docker'],
        estimatedWeeks: 6,
        deliverables: [
          'Human-labeled evaluation set of 100+ test queries with precision@k scores',
          'FastAPI backend with error analysis report showing failure modes',
          'Deployed demo with cost and latency benchmarks',
        ],
        recruiterSignal:
          'Separates true ML engineers who measure accuracy rigorously from hobbyist demo builders.',
      },
    ],
    phases: [
      {
        id: 'data-p1',
        phaseNumber: 1,
        title: 'Python, Math Intuition & SQL Foundations',
        goal: 'Build rock-solid Python, descriptive statistics, probability, and SQL querying.',
        stageAdvice: {
          'class-10':
            'Keep Mathematics in Class 11–12 (either PCM or Commerce + Math). Probability and linear algebra are the backbone of AI.',
          'class-12':
            'Strengthen Class 12 probability, vectors, and matrices; learn Python basics after board exams.',
          'early-college':
            'Pair Python + SQL with StatQuest probability fundamentals before touching deep learning.',
          'late-college':
            'Drill SQL window functions and probability interview questions alongside your portfolio build.',
        },
        milestones: [
          {
            id: 'data-m1',
            title: 'Python for Data Analysis & Core SQL',
            summary:
              'Master pandas data frames, clean joins, window functions, and reproducible scripts.',
            durationWeeks: 4,
            resourceName: 'Kaggle Learn (Python, Pandas & SQL)',
            resourceUrl: 'https://www.kaggle.com/learn',
            cost: 'Free',
            deliverable: 'Completed SQL & Pandas notebooks solving real public datasets',
            bestForStages: ['class-12', 'early-college', 'late-college'],
          },
          {
            id: 'data-m2',
            title: 'Probability, Statistics & Linear Algebra Intuition',
            summary:
              'Understand distributions, hypothesis testing, Bayes theorem, and matrix operations visually.',
            durationWeeks: 5,
            resourceName: '3Blue1Brown & StatQuest',
            resourceUrl: 'https://www.3blue1brown.com/topics/linear-algebra',
            cost: 'Free',
            deliverable: 'Concise cheat-sheet explaining p-values, A/B tests, and regression',
            bestForStages: ['class-10', 'class-12', 'early-college'],
          },
        ],
      },
      {
        id: 'data-p2',
        phaseNumber: 2,
        title: 'Applied Machine Learning & Evaluation',
        goal: 'Learn classical ML first (trees, regression, validation), then deep learning.',
        stageAdvice: {
          'class-10': 'Focus on clean charting and basic Python notebooks on sports or climate data.',
          'class-12': 'Finish Kaggle Intro to Machine Learning during summer break.',
          'early-college': 'Complete fast.ai Practical Deep Learning and scikit-learn pipelines.',
          'late-college': 'Focus on model evaluation, feature engineering, and serving models via FastAPI.',
        },
        milestones: [
          {
            id: 'data-m3',
            title: 'Classical Machine Learning & Validation Hygiene',
            summary:
              'Master cross-validation, avoiding data leakage, XGBoost/LightGBM, and error analysis.',
            durationWeeks: 6,
            resourceName: 'fast.ai Practical Deep Learning & ML',
            resourceUrl: 'https://course.fast.ai/',
            cost: 'Free',
            deliverable: 'Trained & cross-validated tabular model with feature importance report',
            bestForStages: ['early-college', 'late-college'],
          },
        ],
      },
      {
        id: 'data-p3',
        phaseNumber: 3,
        title: 'End-to-End Data & ML Projects',
        goal: 'Ship projects that prove data cleaning, rigorous metrics, and deployment.',
        stageAdvice: {
          'class-10': 'Complete the Starter visual study on a topic you genuinely care about.',
          'class-12': 'Publish one clean exploratory data analysis post on GitHub or Medium.',
          'early-college': 'Ship the Starter and Intermediate forecasting projects.',
          'late-college': 'Build and deploy the Capstone service with a quantitative evaluation benchmark.',
        },
        milestones: [
          {
            id: 'data-m4',
            title: 'Deploy 2 End-to-End Data/ML Projects',
            summary:
              'Go beyond Jupyter notebooks: add SQL ingestion, documented validation splits, and a live interface.',
            durationWeeks: 6,
            resourceName: 'Waymark Project Briefs (Below)',
            resourceUrl: '#projects-section',
            cost: 'Free',
            deliverable: '2 documented GitHub repositories + 1 live deployed web app',
            bestForStages: ['early-college', 'late-college'],
          },
        ],
      },
      {
        id: 'data-p4',
        phaseNumber: 4,
        title: 'Competitions & Research Exposure',
        goal: 'Benchmark your modeling skills against real datasets and peers.',
        stageAdvice: {
          'class-10': 'Enter NASA Space Apps using Earth observation datasets.',
          'class-12': 'Try a Kaggle Playground competition to learn leaderboard discipline.',
          'early-college': 'Publish 2 clean Kaggle notebooks or apply to a university summer research lab.',
          'late-college': 'Target Mitacs Globalink, IASc research fellowships, or startup ML internships.',
        },
        milestones: [
          {
            id: 'data-m5',
            title: 'Complete 1 Kaggle Competition or Research Lab Project',
            summary:
              'Submit a disciplined baseline, iterate on features, and write up what improved CV scores.',
            durationWeeks: 4,
            resourceName: 'Kaggle Competitions',
            resourceUrl: 'https://www.kaggle.com/competitions',
            cost: 'Free',
            deliverable: 'Public competition solution write-up detailing feature experiments',
            bestForStages: ['class-12', 'early-college', 'late-college'],
          },
        ],
      },
      {
        id: 'data-p5',
        phaseNumber: 5,
        title: 'Analytics Internships & Entry-Level Interviews',
        goal: 'Pass SQL screens, stats case rounds, and project walkthroughs.',
        stageAdvice: {
          'class-10': 'Stay curious about math and real-world numbers.',
          'class-12': 'Explore quantitative degrees (Statistics, CS, Economics, IITM BS).',
          'early-college': 'Start with Data Analyst internships—they are the cleanest stepping stone to ML roles.',
          'late-college': 'Practice 50 medium/hard SQL queries and prepare a crisp 5-minute walkthrough of your best model.',
        },
        milestones: [
          {
            id: 'data-m6',
            title: 'SQL Interview Drill, Case Prep & Applications',
            summary:
              'Practice timed SQL, A/B testing scenarios, and apply to analyst and junior DS roles.',
            durationWeeks: 4,
            resourceName: 'DataLemur SQL Practice',
            resourceUrl: 'https://datalemur.com/',
            cost: 'Free',
            deliverable: '40 solved SQL interview questions + 15 tracked applications',
            bestForStages: ['early-college', 'late-college'],
          },
        ],
      },
    ],
  },

  {
    id: 'product-design',
    title: 'Product & UX Design',
    shortTitle: 'Product & UX Design',
    tagline:
      'Research user needs, architect intuitive digital flows, and craft clear visual interfaces.',
    dayInTheLife:
      'You interview real users to uncover friction, sketch wireframes, build reusable component systems in Figma, test interactive prototypes, and partner with engineers to polish live screens.',
    image: '/src/assets/images/track_design_studio_1796305387379.jpg',
    imageAlt: 'Student product design desk with ink wireframe sketches, layout typography book, and pen tablet',
    primaryInterests: ['visual-design'],
    bestLearningStyles: ['creative-storytelling', 'hands-on-building'],
    recommendedStreams: ['humanities', 'commerce-general', 'commerce-math', 'science-pcm', 'science-pcb'],
    bridgeStreams: ['science-pcmb'],
    commonDegrees: [
      'B.Des (IITs via UCEED, NID, IIITDM)',
      'Any undergraduate degree + strong 3-project UX portfolio',
      'B.A. Psychology / Visual Communication + Product Design',
    ],
    entranceExams: ['UCEED (IIT B.Des)', 'NID DAT', 'CEED (for M.Des)', 'Portfolio Reviews'],
    entryRoles: [
      'Associate Product Designer',
      'UI / UX Designer',
      'Interaction Designer',
    ],
    indiaSalaryRange: '₹6–18 LPA',
    globalSalaryRange: '$75k–$115k / yr',
    firstJobPlaybook: {
      resumeFocus: [
        'Your portfolio website is 80% of the hiring decision. Make it fast, scannable, and mobile-friendly.',
        'Show thinking—not just final glossy mockups. Include problem framing, messy sketches, failed iterations, and why you chose the final flow.',
        'Include 1 live shipped collaboration (from a hackathon or student club) alongside 2 focused case studies.',
      ],
      interviewBreakdown: [
        'Portfolio Walkthrough (30–45 min): Present 1–2 case studies clearly—problem, constraints, key decision, outcome.',
        'App Critique: Pick a real app and dissect its typography, hierarchy, onboarding friction, and business goals.',
        'Whiteboard Design Challenge: Structure an ambiguous prompt into user persona, core flow, edge cases, and success metrics in 30 minutes.',
      ],
      coldEmailSubject: 'Product Design student — redesigned [specific flow] + portfolio',
      coldEmailBody:
        'Hi [Head of Design],\n\nI use [Product] regularly and put together a focused 3-screen usability study exploring how new users navigate [specific flow] ([Figma / Notion link]).\n\nI am a [Year] student looking for a Product Design internship this [term]. My portfolio ([link]) covers 3 end-to-end case studies including a shipped student web app. Would love to share my work if you have an opening.\n\nBest,\n[Your Name]',
    },
    projects: [
      {
        id: 'proj-des-starter',
        tier: 'Starter',
        title: 'Local Bus / Metro Commuter Ticket & Route Flow',
        problemStatement:
          'Interview 6 daily commuters, identify top ticketing frustrations, and design an accessible mobile flow usable with one thumb in bright sunlight.',
        tools: ['Paper & Pen', 'Figma', 'WCAG Contrast Checker'],
        estimatedWeeks: 3,
        deliverables: [
          'Synthesis notes from 6 real user interviews',
          'Clickable Figma prototype covering happy path + error/offline states',
          'Usability test summary showing 2 concrete improvements after testing',
        ],
        recruiterSignal:
          'Proves you actually talk to users and design for real-world constraints rather than Dribbble aesthetics.',
      },
      {
        id: 'proj-des-intermediate',
        tier: 'Intermediate',
        title: 'Component Design System & Responsive Web Dashboard',
        problemStatement:
          'Design a structured desktop and mobile portal for a college placement office—with reusable Figma tokens, table states, and clear empty/error states.',
        tools: ['Figma Auto-Layout & Variables', 'Typography & Grid Systems'],
        estimatedWeeks: 4,
        deliverables: [
          'Tokenized Figma library (type scale, spacing, states, accessible colors)',
          'Full responsive layouts for 1440px desktop and 390px mobile',
          'Developer handoff annotations specifying padding, states, and edge cases',
        ],
        recruiterSignal:
          'Shows you understand real engineering handoff, design systems, and complex information density.',
      },
      {
        id: 'proj-des-capstone',
        tier: 'Capstone',
        title: 'Shipped Cross-Functional Product with a Student Developer',
        problemStatement:
          'Partner with 1–2 college developers (or at a hackathon) to design, QA, and ship a real live tool used by at least 20 classmates.',
        tools: ['Figma', 'User Testing', 'Basic HTML/CSS Inspection'],
        estimatedWeeks: 5,
        deliverables: [
          'Live shipped product link + before/after iteration notes',
          'Case study documenting scope trade-offs made with engineers',
          'Post-launch feedback summary from real student users',
        ],
        recruiterSignal:
          'Having even one real shipped product immediately places you ahead of 90% of entry-level design applicants.',
      },
    ],
    phases: [
      {
        id: 'des-p1',
        phaseNumber: 1,
        title: 'Visual Hierarchy, Typography & Figma Craft',
        goal: 'Train your eye on spacing, alignment, type contrast, and Figma Auto-Layout.',
        stageAdvice: {
          'class-10':
            'Any stream keeps B.Des open! Practice sketching everyday objects and noticing why certain apps feel effortless.',
          'class-12':
            'Prepare for UCEED / NID DAT visual aptitude and spatial reasoning while learning Figma basics.',
          'early-college':
            'Recreate 5 screens from great products (Stripe, Linear, Notion) pixel-by-pixel to internalize spacing and typography.',
          'late-college':
            'Polish your visual fundamentals rapidly and put maximum energy into 3 sharp portfolio case studies.',
        },
        milestones: [
          {
            id: 'des-m1',
            title: 'Figma Fundamentals & Screen Breakdown Practice',
            summary:
              'Master frames, auto-layout, components, and dissect spacing/type hierarchy across 5 real apps.',
            durationWeeks: 3,
            resourceName: 'Figma Official Learn',
            resourceUrl: 'https://help.figma.com/hc/en-us/categories/360002051613',
            cost: 'Free',
            deliverable: 'Figma file containing 5 dissected real-world screens + notes',
            bestForStages: ['class-10', 'class-12', 'early-college', 'late-college'],
          },
          {
            id: 'des-m2',
            title: 'Usability Heuristics & Accessible UI Foundations',
            summary:
              'Study Nielsen’s 10 usability heuristics, contrast ratios, and clear information architecture.',
            durationWeeks: 2,
            resourceName: 'Nielsen Norman Group Articles & Laws of UX',
            resourceUrl: 'https://lawsofux.com/',
            cost: 'Free',
            deliverable: '1-page usability audit of your college or local transit website',
            bestForStages: ['class-12', 'early-college', 'late-college'],
          },
        ],
      },
      {
        id: 'des-p2',
        phaseNumber: 2,
        title: 'User Research, Flows & Prototyping',
        goal: 'Learn how to interview users without leading questions and validate prototypes early.',
        stageAdvice: {
          'class-10': 'Observe how family members use banking or booking apps and sketch simpler alternatives.',
          'class-12': 'Keep a design journal documenting 10 everyday friction points and sketches.',
          'early-college': 'Run 5 real classmate usability tests on every prototype you design.',
          'late-college': 'Pair research synthesis directly with business metrics and engineering constraints.',
        },
        milestones: [
          {
            id: 'des-m3',
            title: 'User Interviews, Journey Maps & Interactive Prototyping',
            summary:
              'Practice writing non-leading interview scripts, mapping user flows, and testing clickable prototypes.',
            durationWeeks: 4,
            resourceName: 'Google UX Design Curriculum (Audit Free)',
            resourceUrl: 'https://www.coursera.org/professional-certificates/google-ux-design',
            cost: 'Free Audit',
            deliverable: 'Interview guide + tested prototype with documented iteration log',
            bestForStages: ['early-college', 'late-college'],
          },
        ],
      },
      {
        id: 'des-p3',
        phaseNumber: 3,
        title: 'Portfolio Case Studies & Shipped Work',
        goal: 'Publish a clean portfolio featuring 3 thoughtful, end-to-end case studies.',
        stageAdvice: {
          'class-10': 'Build a simple Behance or Notion folder of your best sketches and small UI explorations.',
          'class-12': 'Assemble a neat UCEED/NID portfolio PDF showcasing observation and problem solving.',
          'early-college': 'Publish 2 deep case studies (Starter + Intermediate) on your own portfolio URL.',
          'late-college': 'Include 1 shipped cross-functional build and study top intern portfolios on Cofolios.',
        },
        milestones: [
          {
            id: 'des-m4',
            title: 'Publish Live Portfolio with 3 End-to-End Case Studies',
            summary:
              'Structure each case study around Problem → Research → Trade-offs → Final Solution → Impact.',
            durationWeeks: 6,
            resourceName: 'Cofolios Intern Portfolio Benchmarks',
            resourceUrl: 'https://www.cofolios.com/',
            cost: 'Free',
            deliverable: 'Live portfolio website (Framer, Notion, or custom HTML) with 3 case studies',
            bestForStages: ['early-college', 'late-college'],
          },
        ],
      },
      {
        id: 'des-p4',
        phaseNumber: 4,
        title: 'Designathons, Hackathons & Critiques',
        goal: 'Get real feedback from practicing designers and ship alongside engineers.',
        stageAdvice: {
          'class-10': 'Enter school design or poster challenges and practice explaining your choices.',
          'class-12': 'Join an online weekend hackathon as the team’s UI/UX designer.',
          'early-college': 'Team up with engineering peers for Smart India Hackathon or MLH events.',
          'late-college': 'Book 3 free portfolio reviews with senior designers on ADPList.',
        },
        milestones: [
          {
            id: 'des-m5',
            title: 'Ship at 1 Hackathon & Complete 2 Portfolio Critiques',
            summary:
              'Collaborate directly with engineers and get brutally honest feedback from industry mentors.',
            durationWeeks: 3,
            resourceName: 'ADPList Free Design Mentorship',
            resourceUrl: 'https://adplist.org/',
            cost: 'Free',
            deliverable: 'Shipped hackathon link + revised portfolio from mentor critiques',
            bestForStages: ['early-college', 'late-college'],
          },
        ],
      },
      {
        id: 'des-p5',
        phaseNumber: 5,
        title: 'Design Internships & First Product Role',
        goal: 'Ace portfolio presentations, app critiques, and whiteboard exercises.',
        stageAdvice: {
          'class-10': 'Explore B.Des colleges and keep sharpening visual observation.',
          'class-12': 'Focus on UCEED/NID exams or choose an undergrad environment with active builder clubs.',
          'early-college': 'Apply to startup design internships and summer cohorts at Razorpay, Swiggy, or Atlassian.',
          'late-college': 'Build a crisp slide deck for live portfolio presentations and apply to 20 curated teams.',
        },
        milestones: [
          {
            id: 'des-m6',
            title: 'Portfolio Presentation Deck & App Critique Practice',
            summary:
              'Prepare a 15-minute slide deck for your strongest case study and rehearse 3 live app critiques.',
            durationWeeks: 3,
            resourceName: 'Waymark First-Job Playbook (Below)',
            resourceUrl: '#playbook-section',
            cost: 'Free',
            deliverable: 'Presentation slide deck + 15 tracked design applications',
            bestForStages: ['early-college', 'late-college'],
          },
        ],
      },
    ],
  },

  {
    id: 'embedded-robotics',
    title: 'Embedded Systems & Robotics',
    shortTitle: 'Embedded & Robotics',
    tagline:
      'Build intelligent hardware, firmware, autonomous robots, and connected IoT devices.',
    dayInTheLife:
      'You read hardware datasheets, write efficient C/C++ firmware for microcontrollers, debug I2C/SPI signals with a logic analyzer, design PCBs, or integrate perception and control loops in ROS 2.',
    image: '/src/assets/images/track_engineering_lab_1796305386381.jpg',
    imageAlt: 'University engineering students debugging microcontroller prototypes and schematics in a daylight lab',
    primaryInterests: ['hardware-robotics'],
    bestLearningStyles: ['hands-on-building', 'research-discovery'],
    recommendedStreams: ['science-pcm', 'science-pcmb'],
    bridgeStreams: [],
    commonDegrees: [
      'B.Tech Electronics & Communication (ECE)',
      'B.Tech Electrical / Mechatronics / Mechanical Engineering',
      'B.Tech Computer Science (with Hardware / Robotics electives)',
    ],
    entranceExams: ['JEE Main & Advanced', 'BITSAT', 'GATE (for M.Tech / PSUs / Core R&D)'],
    entryRoles: [
      'Embedded Firmware Engineer',
      'Robotics Software Engineer (ROS 2)',
      'Hardware / IoT Systems Engineer',
    ],
    indiaSalaryRange: '₹7–20 LPA',
    globalSalaryRange: '$85k–$130k / yr',
    firstJobPlaybook: {
      resumeFocus: [
        'Link clean hardware demos (short YouTube/GitHub videos showing working boards, oscilloscopes, or robots).',
        'Name exact protocols and platforms used: STM32, ESP32, FreeRTOS, UART/SPI/I2C/CAN, KiCad, ROS 2.',
        'Show bare-metal C/C++ understanding—not just copy-pasted Arduino library sketches.',
      ],
      interviewBreakdown: [
        'Embedded C Mastery: Pointers, volatile keyword, bitwise manipulation, memory layout (stack/heap/flash), interrupts.',
        'Hardware & Protocols: Pull-up resistors, I2C vs SPI vs UART trade-offs, debouncing, PWM, ADC basics.',
        'Debugging Walkthrough: How you diagnosed a real hardware/firmware bug when a sensor stopped responding.',
      ],
      coldEmailSubject: 'ECE/Robotics student — STM32 firmware & [Project] demo',
      coldEmailBody:
        'Hi [Hardware / Firmware Lead],\n\nI have been following [Company]’s work on [EV battery management / autonomous drones / industrial sensors]. I am a [Year] engineering student focusing on embedded C, FreeRTOS, and PCB bring-up. I recently built [Project Name] on STM32 with custom SPI sensor drivers ([GitHub + 60s hardware demo link]).\n\nI would love to join your team as an embedded engineering intern this [term]. Resume attached.\n\nRegards,\n[Your Name]',
    },
    projects: [
      {
        id: 'proj-emb-starter',
        tier: 'Starter',
        title: 'Bare-Metal Environmental Telemetry Node (ESP32 / Arduino)',
        problemStatement:
          'Read temperature, humidity, and air-pressure sensors over I2C without relying on high-level wrapper libraries, and log low-power readings reliably.',
        tools: ['C / C++', 'ESP32 or STM32', 'I2C / UART', 'Wokwi Simulator (free online)'],
        estimatedWeeks: 3,
        deliverables: [
          'Custom register-level sensor driver written in clean C',
          'Power-consumption measurement in active vs deep-sleep modes',
          'Circuit diagram + GitHub repo with clear build instructions',
        ],
        recruiterSignal:
          'Shows you can read a real hardware datasheet instead of copying beginner tutorials.',
      },
      {
        id: 'proj-emb-intermediate',
        tier: 'Intermediate',
        title: 'Closed-Loop PID Motor Controller on STM32 + FreeRTOS',
        problemStatement:
          'Implement real-time speed control of a DC motor with quadrature encoder feedback using hardware timers, interrupts, and FreeRTOS tasks.',
        tools: ['STM32', 'C', 'FreeRTOS', 'PWM / Encoders', 'Serial Plotter'],
        estimatedWeeks: 5,
        deliverables: [
          'Deterministic interrupt-driven encoder reader and PID loop',
          'Step-response plots showing tuned overshoot and settling time',
          'Short 60-second video demonstrating load disturbance recovery',
        ],
        recruiterSignal:
          'Directly maps to EV, drone, and industrial automation firmware interviews.',
      },
      {
        id: 'proj-emb-capstone',
        tier: 'Capstone',
        title: 'Autonomous Navigation Robot in ROS 2 (Simulated + Physical)',
        problemStatement:
          'Build a differential-drive robot using LiDAR/depth sensing, SLAM mapping, and obstacle avoidance—tested first in Gazebo simulation and optionally on hardware.',
        tools: ['C++ / Python', 'ROS 2', 'Gazebo', 'Linux', 'KiCad (optional PCB)'],
        estimatedWeeks: 6,
        deliverables: [
          'Reproducible ROS 2 workspace with launch files and URDF model',
          'Recorded autonomous navigation run across an unseen map',
          'System block diagram detailing sensor rates and failure handling',
        ],
        recruiterSignal:
          'Gold-standard capstone for robotics startups, research labs, and core R&D teams.',
      },
    ],
    phases: [
      {
        id: 'emb-p1',
        phaseNumber: 1,
        title: 'C Programming, Circuits & Digital Logic',
        goal: 'Master pointers, bitwise operations, Ohm’s law, and basic circuit simulation.',
        stageAdvice: {
          'class-10':
            'Science (PCM) is essential for core electronics and robotics degrees. Experiment with free online simulators like Wokwi or Tinkercad Circuits.',
          'class-12':
            'Build deep intuition in Class 12 Physics (current electricity, magnetism, semiconductors).',
          'early-college':
            'Do not skip C pointers and digital electronics—they decide core electronics internships.',
          'late-college':
            'Review embedded C internals and jump straight into STM32 / RTOS or ROS 2 projects.',
        },
        milestones: [
          {
            id: 'emb-m1',
            title: 'Master C Pointers, Bitwise Ops & Circuit Simulation',
            summary:
              'Practice memory manipulation in C and simulate microcontroller circuits free in your browser.',
            durationWeeks: 4,
            resourceName: 'Wokwi Simulator & Modern Embedded Systems (Quantum Leaps)',
            resourceUrl: 'https://wokwi.com/',
            cost: 'Free',
            deliverable: '3 simulated microcontroller circuits with custom C firmware',
            bestForStages: ['class-10', 'class-12', 'early-college'],
          },
        ],
      },
      {
        id: 'emb-p2',
        phaseNumber: 2,
        title: 'Microcontrollers, Communication Protocols & RTOS',
        goal: 'Move past hobbyist Arduino wrappers into STM32, datasheets, SPI/I2C/UART, and FreeRTOS.',
        stageAdvice: {
          'class-10': 'Stick to fun Arduino/Wokwi builds and basic robotics club kits.',
          'class-12': 'Focus on entrance exams; explore NPTEL intro lectures post-exams.',
          'early-college': 'Take the NPTEL Embedded Systems track and buy one ₹800 STM32 or ESP32 dev board.',
          'late-college': 'Combine FreeRTOS firmware skills with Linux and Git for production readiness.',
        },
        milestones: [
          {
            id: 'emb-m2',
            title: 'NPTEL Embedded Systems + Register-Level Peripherals',
            summary:
              'Learn timers, interrupts, DMA, UART/I2C/SPI, and real-time scheduling.',
            durationWeeks: 8,
            resourceName: 'NPTEL Embedded Systems',
            resourceUrl: 'https://nptel.ac.in/',
            cost: 'Free',
            deliverable: 'GitHub repo with custom UART/I2C drivers and schematic notes',
            bestForStages: ['early-college', 'late-college'],
          },
        ],
      },
      {
        id: 'emb-p3',
        phaseNumber: 3,
        title: 'Hardware & Robotics Portfolio Builds',
        goal: 'Document real working hardware demos with schematics, code, and videos.',
        stageAdvice: {
          'class-10': 'Build a line-following robot or sensor monitor for a school science exhibition.',
          'class-12': 'Document one clean summer hardware build on GitHub.',
          'early-college': 'Ship the Starter telemetry node and Intermediate PID motor controller.',
          'late-college': 'Complete a ROS 2 autonomy or custom KiCad PCB capstone with clear demo footage.',
        },
        milestones: [
          {
            id: 'emb-m3',
            title: 'Ship 2 Documented Hardware / Robotics Builds',
            summary:
              'Include circuit diagrams, oscilloscope/plotter screenshots, clean C/C++ code, and a 60s video.',
            durationWeeks: 6,
            resourceName: 'Waymark Project Briefs (Below)',
            resourceUrl: '#projects-section',
            cost: 'Free',
            deliverable: '2 GitHub repos with video demos and engineering write-ups',
            bestForStages: ['early-college', 'late-college'],
          },
        ],
      },
      {
        id: 'emb-p4',
        phaseNumber: 4,
        title: 'Robotics Clubs, Hardware Hackathons & Labs',
        goal: 'Gain hands-on debugging hours with teams and university research faculty.',
        stageAdvice: {
          'class-10': 'Look for local ATL (Atal Tinkering Lab) or robotics competitions.',
          'class-12': 'Look for colleges with active SAE, Robocon, or Rover student teams.',
          'early-college': 'Join Smart India Hackathon (Hardware Edition), Robocon, or a professor’s lab.',
          'late-college': 'Apply to IASc/IIT summer labs and core semiconductor/EV internships.',
        },
        milestones: [
          {
            id: 'emb-m4',
            title: 'Compete in a Hardware Hackathon or Campus Robotics Team',
            summary:
              'Experience integrating mechanical, electrical, and firmware subsystems under real deadlines.',
            durationWeeks: 6,
            resourceName: 'Smart India Hackathon Hardware Edition',
            resourceUrl: 'https://www.sih.gov.in/',
            cost: 'Free',
            deliverable: 'Subsystem ownership write-up from team competition or lab',
            bestForStages: ['early-college', 'late-college'],
          },
        ],
      },
      {
        id: 'emb-p5',
        phaseNumber: 5,
        title: 'Core Engineering Internships & Firmware Roles',
        goal: 'Prepare embedded C internals and target EV, semiconductor, drone, and IoT companies.',
        stageAdvice: {
          'class-10': 'Keep building curiosity in physics and making things work.',
          'class-12': 'Aim for strong ECE/EEE/Mechanical/CS programs with lab access.',
          'early-college': 'Email IIT/IISc robotics professors and hardware startups for summer lab stints.',
          'late-college': 'Drill embedded C interview questions and apply to Qualcomm, TI, Ather, and robotics startups.',
        },
        milestones: [
          {
            id: 'emb-m5',
            title: 'Embedded C Interview Prep & Core Company Applications',
            summary:
              'Master memory maps, volatile/const, bit manipulation, and protocol debugging scenarios.',
            durationWeeks: 4,
            resourceName: 'Embedded Artistry Learning Resources',
            resourceUrl: 'https://embeddedartistry.com/',
            cost: 'Free',
            deliverable: 'Reviewed hardware resume + 15 tracked applications',
            bestForStages: ['late-college'],
          },
        ],
      },
    ],
  },

  {
    id: 'product-fintech',
    title: 'Product Management & FinTech',
    shortTitle: 'Product & FinTech',
    tagline:
      'Bridge customer problems, business economics, data analytics, and technology execution.',
    dayInTheLife:
      'You analyze user drop-offs in SQL, talk to customers, write crisp feature specifications (PRDs), model pricing or payment unit economics, and align designers and engineers to ship measurable outcomes.',
    primaryInterests: ['business-product', 'data-patterns'],
    bestLearningStyles: ['structured-analysis', 'creative-storytelling'],
    recommendedStreams: ['commerce-math', 'science-pcm', 'science-pcmb'],
    bridgeStreams: ['commerce-general', 'humanities', 'science-pcb'],
    commonDegrees: [
      'B.A. / B.Sc. Economics, BMS, BBA / IPM (IIM)',
      'B.Tech (any branch) + Product & Business portfolio',
      'B.Com (Hons) + SQL, Financial Modeling & Product Teardowns',
    ],
    entranceExams: ['CUET', 'IPMAT (IIM Indore/Rohtak)', 'JEE Main', 'CAT (optional later for MBA)'],
    entryRoles: [
      'Associate Product Manager (APM)',
      'Product / Business Analyst',
      'FinTech Strategy & Operations Associate',
    ],
    indiaSalaryRange: '₹8–22 LPA',
    globalSalaryRange: '$90k–$130k / yr',
    firstJobPlaybook: {
      resumeFocus: [
        'Highlight ownership and measurable outcomes: a student club grown, a small product launched, or a competition won.',
        'Include technical literacy (SQL, Excel/Sheets modeling, Figma wireframing, basic API understanding).',
        'Attach links to 2 concise Product Teardowns (8–10 slides max) showing real customer empathy and metric rigor.',
      ],
      interviewBreakdown: [
        'Product Sense: "How would you improve UPI onboarding for first-time rural merchants?" — structure user segments, pain points, prioritized solutions, metrics.',
        'Root Cause Analysis: "Checkout conversion dropped 12% yesterday. Diagnose why systematically."',
        'Metrics & Guesstimates: Define North Star metrics, guardrails, and clean back-of-the-envelope market sizing.',
      ],
      coldEmailSubject: 'Product teardown for [Company]’s [feature] — APM Intern inquiry',
      coldEmailBody:
        'Hi [Product Lead / Founder],\n\nI am a big user of [Company] and spent this weekend studying your [onboarding / checkout / rewards] flow with 5 fellow students. I summarized 3 concrete friction points and low-effort experiment ideas in a 6-slide deck ([link]).\n\nI am a [Year] student skilled in SQL, product specs, and user research, and would love to support your team as a Product or Founder’s Office intern this [term].\n\nBest,\n[Your Name]',
    },
    projects: [
      {
        id: 'proj-pm-starter',
        tier: 'Starter',
        title: 'Product Teardown & Retention Diagnosis Deck',
        problemStatement:
          'Pick a real student-facing FinTech or EdTech app, interview 5 users, map the onboarding funnel, and propose 2 prioritized product experiments.',
        tools: ['Figma / Slides', 'User Interviews', 'Metric Trees'],
        estimatedWeeks: 2,
        deliverables: [
          'Concise 8-slide deck with user quotes and annotated screenshots',
          'ICE/RICE prioritization table explaining what NOT to build',
          'Defined primary metric and guardrail metric for your top proposal',
        ],
        recruiterSignal:
          'Shows clear structured thinking—the exact muscle tested in APM interviews.',
      },
      {
        id: 'proj-pm-intermediate',
        tier: 'Intermediate',
        title: 'FinTech Cohort Retention & Unit Economics Model',
        problemStatement:
          'Analyze a realistic payment or subscription dataset using SQL and spreadsheets to calculate CAC, LTV, payback period, and cohort drop-off.',
        tools: ['SQL', 'Google Sheets / Excel', 'Looker Studio / Tableau'],
        estimatedWeeks: 3,
        deliverables: [
          'SQL queries computing 30/60/90-day cohort retention',
          'Interactive unit-economics sensitivity sheet',
          '1-page memo recommending pricing or activation changes',
        ],
        recruiterSignal:
          'Proves you can back product opinions with hard numbers and financial literacy.',
      },
      {
        id: 'proj-pm-capstone',
        tier: 'Capstone',
        title: 'Zero-to-One Shipped Micro-Product (No-Code or Dev Team)',
        problemStatement:
          'Write a real 2-page PRD, coordinate a small build (via no-code or with 1–2 student developers), launch to 30+ real users, and iterate based on usage data.',
        tools: ['PRD Writing', 'Figma Wireframes', 'Analytics Tracking'],
        estimatedWeeks: 5,
        deliverables: [
          'Public 2-page PRD covering problem, user stories, edge cases, and non-goals',
          'Live launched product link with real user feedback metrics',
          'Post-launch retrospective on what worked and what surprised you',
        ],
        recruiterSignal:
          'Nothing beats having actually shipped something to real users and learned from their behavior.',
      },
    ],
    phases: [
      {
        id: 'pm-p1',
        phaseNumber: 1,
        title: 'Business Economics, Product Thinking & Spreadsheets',
        goal: 'Understand how digital businesses make money and how products solve user jobs.',
        stageAdvice: {
          'class-10':
            'Commerce + Math or Science (PCM) both keep top Economics, IPM, and Engineering degrees open.',
          'class-12':
            'Explore CUET Economics, IPMAT, or strong engineering/management campuses; read real company annual reports.',
          'early-college':
            'Learn spreadsheet modeling, basic accounting/unit economics, and read classic product essays.',
          'late-college':
            'Combine your degree background with SQL and 2 sharp product teardowns immediately.',
        },
        milestones: [
          {
            id: 'pm-m1',
            title: 'Core Economics, Unit Economics & Spreadsheet Fluency',
            summary:
              'Understand revenue models, margins, CAC/LTV, and how UPI/card payment rails work.',
            durationWeeks: 4,
            resourceName: 'Khan Academy Finance & Economics',
            resourceUrl: 'https://www.khanacademy.org/economics-finance-domain',
            cost: 'Free',
            deliverable: '1-page unit economics breakdown of a real FinTech or consumer app',
            bestForStages: ['class-10', 'class-12', 'early-college'],
          },
        ],
      },
      {
        id: 'pm-p2',
        phaseNumber: 2,
        title: 'SQL Analytics, Wireframing & Writing PRDs',
        goal: 'Build the hard toolkit that makes junior product hires immediately useful.',
        stageAdvice: {
          'class-10': 'Practice explaining why you love or dislike apps in short structured paragraphs.',
          'class-12': 'Learn spreadsheet pivot tables and basic Figma wireframes during summer break.',
          'early-college': 'Master SQL joins/cohorts and write 2 crisp PRDs.',
          'late-college': 'Focus heavily on SQL + product analytics metrics (activation, retention, funnels).',
        },
        milestones: [
          {
            id: 'pm-m2',
            title: 'SQL for Product Analytics & Wireframing Basics',
            summary:
              'Query retention cohorts in SQL and sketch low-fidelity product flows in Figma.',
            durationWeeks: 5,
            resourceName: 'Mode SQL Tutorial & Figma Learn',
            resourceUrl: 'https://mode.com/sql-tutorial/',
            cost: 'Free',
            deliverable: 'Cohort analysis SQL query set + wireframe flow for 1 new feature',
            bestForStages: ['early-college', 'late-college'],
          },
        ],
      },
      {
        id: 'pm-p3',
        phaseNumber: 3,
        title: 'Teardowns, Economic Models & Shipped Side Project',
        goal: 'Create tangible proof that you can think, analyze, and ship.',
        stageAdvice: {
          'class-10': 'Launch a small school initiative or newsletter and track readers.',
          'class-12': 'Write your first 6-slide teardown of an app you use daily.',
          'early-college': 'Publish 2 teardowns and launch a micro-product with campus friends.',
          'late-college': 'Ship your Capstone micro-product and organize all work into a single Notion portfolio.',
        },
        milestones: [
          {
            id: 'pm-m3',
            title: 'Publish 2 Product Teardowns & 1 Shipped Micro-Product',
            summary:
              'Build a crisp public portfolio showing customer research, metrics, and execution.',
            durationWeeks: 6,
            resourceName: 'Waymark Project Briefs (Below)',
            resourceUrl: '#projects-section',
            cost: 'Free',
            deliverable: 'Public Product Portfolio link with teardowns, SQL model, and live build',
            bestForStages: ['early-college', 'late-college'],
          },
        ],
      },
      {
        id: 'pm-p4',
        phaseNumber: 4,
        title: 'Case Competitions & Founder’s Office Internships',
        goal: 'Test your decks against industry judges and get inside fast-moving startups.',
        stageAdvice: {
          'class-10': 'Join school entrepreneurship or debate clubs to sharpen structured communication.',
          'class-12': 'Enter youth business case competitions to practice pitching.',
          'early-college': 'Compete in 3 national product/FinTech case competitions on Unstop.',
          'late-college': 'Use personalized teardowns to land a Product Analyst or Founder’s Office internship.',
        },
        milestones: [
          {
            id: 'pm-m4',
            title: 'Enter 2 Product/FinTech Case Challenges',
            summary:
              'Practice synthesizing user research and business trade-offs under a strict slide limit.',
            durationWeeks: 4,
            resourceName: 'Unstop Product & Strategy Competitions',
            resourceUrl: 'https://unstop.com/competitions',
            cost: 'Free',
            deliverable: '2 submitted competition decks + judge feedback notes',
            bestForStages: ['early-college', 'late-college'],
          },
        ],
      },
      {
        id: 'pm-p5',
        phaseNumber: 5,
        title: 'APM & Product Analyst Interviews',
        goal: 'Master product sense, root-cause diagnosis, and direct founder outreach.',
        stageAdvice: {
          'class-10': 'Stay curious about why everyday businesses succeed or struggle.',
          'class-12': 'Focus on college admissions and reading great product thinkers.',
          'early-college': 'Target Product Analyst or Business Analyst internships first—they convert cleanly into APM roles.',
          'late-college': 'Do 10 peer mock interviews covering Product Sense, RCA, and Metrics.',
        },
        milestones: [
          {
            id: 'pm-m5',
            title: 'Structured Product Interview Prep & Direct Outreach',
            summary:
              'Practice 10 mock cases (Product Sense, RCA, Metrics) and pitch 15 target startups with custom teardowns.',
            durationWeeks: 4,
            resourceName: 'APM Season Directory',
            resourceUrl: 'https://www.apmseason.com/',
            cost: 'Free',
            deliverable: '10 completed mock interview notes + 15 tracked applications',
            bestForStages: ['late-college'],
          },
        ],
      },
    ],
  },

  {
    id: 'biotech-health',
    title: 'Biotech & Healthcare Research',
    shortTitle: 'Biotech & Health',
    tagline:
      'Combine biology, laboratory science, and computational analysis to advance medicine and life sciences.',
    dayInTheLife:
      'You design controlled experiments or analyze genomic and clinical datasets in Python/R, read peer-reviewed literature, maintain precise protocols, and translate biological findings into diagnostics or therapies.',
    primaryInterests: ['biology-health'],
    bestLearningStyles: ['research-discovery', 'structured-analysis'],
    recommendedStreams: ['science-pcb', 'science-pcmb'],
    bridgeStreams: ['science-pcm'],
    commonDegrees: [
      'BS-MS Biological Sciences (IISERs / IISc / NISER)',
      'B.Tech / B.Sc. Biotechnology, Bioinformatics, or Genetics',
      'MBBS / B.Pharm + Clinical or Translational Research',
    ],
    entranceExams: ['IAT (IISER Aptitude Test)', 'NEET-UG', 'NEST', 'CUET', 'GATE-XL / GAT-B (for M.Sc)'],
    entryRoles: [
      'Bioinformatics / Genomics Analyst',
      'Junior Research Fellow / Lab Associate',
      'Clinical Research Associate (CRA)',
    ],
    indiaSalaryRange: '₹5–14 LPA (industry) · Funded PhD/MS abroad',
    globalSalaryRange: '$65k–$105k / yr',
    firstJobPlaybook: {
      resumeFocus: [
        'Use an academic/research CV format highlighting lab techniques, computational pipelines (Python/R/Biopython), and posters or preprints.',
        'Detail independent summer research projects with professor/lab names and exact experimental objectives.',
        'Pair biology fluency with Python/R statistics—hybrid bio+data graduates have dramatically stronger industry hiring.',
      ],
      interviewBreakdown: [
        'Experimental Design: Controls, sample size, statistical power, troubleshooting failed assays.',
        'Core Molecular & Cell Biology: Central dogma, PCR/qPCR, sequencing basics, protein structure.',
        'Computational / Research Walkthrough: Explain one research paper or project hypothesis, methods, and limitations clearly.',
      ],
      coldEmailSubject: 'Undergrad summer research inquiry — [Lab Focus Area]',
      coldEmailBody:
        'Dear Professor [Last Name],\n\nI read your lab’s recent paper on [specific paper topic] and was particularly interested in how your team analyzed [specific finding]. I am a [Year] [Biotech / Biology] student with coursework in molecular biology and hands-on experience in Python/R data analysis.\n\nI am writing to ask if your lab has space for a summer research intern from [May–July]. I have attached my 1-page CV and would be grateful for the chance to contribute.\n\nSincerely,\n[Your Name]',
    },
    projects: [
      {
        id: 'proj-bio-starter',
        tier: 'Starter',
        title: 'Open Genomic Sequence Exploration in Python',
        problemStatement:
          'Use public NCBI / GenBank sequences and Biopython to compare conserved gene regions across viral or bacterial variants and visualize mutation hotspots.',
        tools: ['Python', 'Biopython', 'NCBI Databases', 'Jupyter'],
        estimatedWeeks: 3,
        deliverables: [
          'Reproducible notebook pulling real NCBI FASTA sequences',
          'Clean mutation frequency plots with biological interpretation',
          'Short literature-backed explanation of findings',
        ],
        recruiterSignal:
          'Immediately sets you apart from biology students who only have textbook coursework.',
      },
      {
        id: 'proj-bio-intermediate',
        tier: 'Intermediate',
        title: 'Public Clinical Trial & Gene Expression Analysis',
        problemStatement:
          'Analyze an open RNA-seq or clinical outcomes dataset in R or Python to identify differentially expressed genes and validate statistical significance.',
        tools: ['R or Python', 'Biostatistics', 'GEO / TCGA Public Data'],
        estimatedWeeks: 5,
        deliverables: [
          'Statistical workflow applying multiple-testing correction (FDR)',
          'Volcano plot & pathway enrichment summary',
          'Structured IMRaD mini-paper (Intro, Methods, Results, Discussion)',
        ],
        recruiterSignal:
          'Matches real bioinformatics and graduate lab internship expectations.',
      },
      {
        id: 'proj-bio-capstone',
        tier: 'Capstone',
        title: 'Mentored Wet-Lab or Computational Research Fellowship',
        problemStatement:
          'Complete an 8-week faculty-mentored research project (via IASc, IISER, or campus lab) culminating in a conference poster or structured thesis report.',
        tools: ['Wet-Lab Assays or Bioinformatics Pipeline', 'Scientific Writing', 'LaTeX / Slides'],
        estimatedWeeks: 8,
        deliverables: [
          'Research poster or 6-page technical report approved by a mentor',
          '1 strong academic recommendation letter',
          'Reproducible methods repository or lab protocol summary',
        ],
        recruiterSignal:
          'The single strongest credential for biotech R&D roles, clinical fellowships, and top MS/PhD admits.',
      },
    ],
    phases: [
      {
        id: 'bio-p1',
        phaseNumber: 1,
        title: 'Molecular Biology Core & Scientific Literacy',
        goal: 'Build deep understanding of genetics, biochemistry, and how to read real papers.',
        stageAdvice: {
          'class-10':
            'Choose Science (PCB) or PCMB (if you want bioinformatics/biomedical engineering options open too).',
          'class-12':
            'Prepare for IAT (IISER), NEST, CUET, or NEET—do not assume MBBS is the only science path.',
          'early-college':
            'Complement college lectures with MIT 7.00x and practice reading 1 short research paper every two weeks.',
          'late-college':
            'Pair your biology core with Python/R biostatistics to multiply both industry and research opportunities.',
        },
        milestones: [
          {
            id: 'bio-m1',
            title: 'MIT 7.00x Molecular Biology & Genetics',
            summary:
              'Master experimental biology thinking rather than rote textbook memorization.',
            durationWeeks: 6,
            resourceName: 'MIT OpenCourseWare 7.016',
            resourceUrl: 'https://ocw.mit.edu/courses/7-016-introductory-biology-fall-2018/',
            cost: 'Free',
            deliverable: 'Structured notes + 2 summarized peer-reviewed papers',
            bestForStages: ['class-10', 'class-12', 'early-college'],
          },
        ],
      },
      {
        id: 'bio-p2',
        phaseNumber: 2,
        title: 'Biostatistics, Python / R & Bioinformatics Basics',
        goal: 'Gain the quantitative skills that modern biology labs and biotech companies rely on.',
        stageAdvice: {
          'class-10': 'Stay curious about both biology and basic data charts.',
          'class-12': 'Learn introductory Python during the post-board summer break.',
          'early-college': 'Solve 15 Rosalind bioinformatics problems in Python and learn basic biostatistics.',
          'late-college': 'Run an open RNA-seq or clinical dataset analysis end-to-end.',
        },
        milestones: [
          {
            id: 'bio-m2',
            title: 'Rosalind Bioinformatics & Biostatistics in Python/R',
            summary:
              'Solve real sequence alignment, motif finding, and statistical hypothesis challenges.',
            durationWeeks: 6,
            resourceName: 'Rosalind Bioinformatics Platform',
            resourceUrl: 'https://rosalind.info/problems/locations/',
            cost: 'Free',
            deliverable: '15 solved Rosalind problems published on GitHub',
            bestForStages: ['early-college', 'late-college'],
          },
        ],
      },
      {
        id: 'bio-p3',
        phaseNumber: 3,
        title: 'Independent Computational or Lab Projects',
        goal: 'Build concrete evidence of scientific curiosity before emailing professors or biotech teams.',
        stageAdvice: {
          'class-10': 'Design a careful, controlled science fair experiment with clear measurements.',
          'class-12': 'Try the Starter genomic sequence exploration after Class 12 exams.',
          'early-college': 'Complete the Starter and Intermediate projects to strengthen your IASc/lab SOP.',
          'late-college': 'Turn your semester project or summer lab stint into a sharp research poster.',
        },
        milestones: [
          {
            id: 'bio-m3',
            title: 'Complete 2 Documented Bio-Data or Lab Projects',
            summary:
              'Write clear Methods and Results sections demonstrating control groups and statistical honesty.',
            durationWeeks: 6,
            resourceName: 'Waymark Project Briefs (Below)',
            resourceUrl: '#projects-section',
            cost: 'Free',
            deliverable: '2 public project write-ups / GitHub notebooks',
            bestForStages: ['early-college', 'late-college'],
          },
        ],
      },
      {
        id: 'bio-p4',
        phaseNumber: 4,
        title: 'Summer Research Fellowships & Competitions',
        goal: 'Get inside real academic or biotech laboratories early.',
        stageAdvice: {
          'class-10': 'Explore IRIS National Fair or Biology Olympiad reading lists.',
          'class-12': 'Explore IISER / IISc / NCBS undergraduate programs and open days.',
          'early-college': 'Apply to IASc-INSA-NASI Summer Fellowship and email 15 university labs.',
          'late-college': 'Apply to Mitacs Globalink, TIFR VSRP, or biotech R&D internships.',
        },
        milestones: [
          {
            id: 'bio-m4',
            title: 'Apply to National Research Fellowships & Cold-Email 15 Labs',
            summary:
              'Write tailored, paper-specific outreach emails to principal investigators working in your focus area.',
            durationWeeks: 4,
            resourceName: 'IASc-INSA-NASI Summer Fellowship',
            resourceUrl: 'https://webjapps.ias.ac.in/fellowship2026/',
            cost: 'Free',
            deliverable: 'Polished Statement of Purpose + 15 tracked lab/fellowship applications',
            bestForStages: ['early-college', 'late-college'],
          },
        ],
      },
      {
        id: 'bio-p5',
        phaseNumber: 5,
        title: 'Biotech Industry Roles or Funded Graduate Programs',
        goal: 'Choose deliberately between biotech/clinical industry roles and M.Sc/PhD tracks.',
        stageAdvice: {
          'class-10': 'Focus on genuine scientific curiosity across biology and chemistry.',
          'class-12': 'Keep both research institutes (IISER) and applied biotech degrees on your shortlist.',
          'early-college': 'Clarify whether you enjoy wet-lab assays, clinical trials, or bioinformatics coding more.',
          'late-college': 'Prepare your academic CV, GATE-XL/GAT-B or GRE timelines, and apply to biotech analyst roles.',
        },
        milestones: [
          {
            id: 'bio-m5',
            title: 'Academic CV, Technical Interview Prep & Applications',
            summary:
              'Practice explaining experimental controls, statistical tests, and your research poster clearly.',
            durationWeeks: 4,
            resourceName: 'Biostars Jobs & Research Directory',
            resourceUrl: 'https://www.biostars.org/t/Jobs/',
            cost: 'Free',
            deliverable: 'Reviewed 1–2 page scientific CV + 15 tracked applications',
            bestForStages: ['late-college'],
          },
        ],
      },
    ],
  },
];

export function getCareerTrackById(id: string): CareerTrack {
  return CAREER_TRACKS.find((track) => track.id === id) ?? CAREER_TRACKS[0];
}

export function rankCareerTracks(params: {
  interest: ProblemInterest | null;
  learningStyle: LearningStyle | null;
  stage: EducationStage;
}): { track: CareerTrack; matchReasons: string[]; score: number }[] {
  const { interest, learningStyle, stage } = params;

  return CAREER_TRACKS.map((track) => {
    let score = 0;
    const matchReasons: string[] = [];

    if (interest && track.primaryInterests.includes(interest)) {
      score += 3;
      matchReasons.push('Directly matches the problems you enjoy solving');
    }

    if (learningStyle && track.bestLearningStyles.includes(learningStyle)) {
      score += 2;
      matchReasons.push('Aligns with how you learn fastest');
    }

    if (stage === 'class-10' || stage === 'class-12') {
      matchReasons.push(
        `Clear Class 11–12 stream & exam path (${track.entranceExams[0]})`
      );
    } else if (stage === 'early-college') {
      matchReasons.push('Strong 1st–2nd year project & hackathon ramp');
    } else {
      matchReasons.push(`Direct entry roles (${track.entryRoles[0]})`);
    }

    return { track, matchReasons, score };
  }).sort((a, b) => b.score - a.score);
}
