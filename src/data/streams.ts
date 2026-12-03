import type { StreamOption } from '../types/career';

export const STREAM_OPTIONS: StreamOption[] = [
  {
    id: 'science-pcm',
    name: 'Science with Mathematics (PCM)',
    shortName: 'Science (PCM)',
    coreSubjects: ['Physics', 'Chemistry', 'Mathematics', 'English'],
    popularElectives: ['Computer Science', 'Economics', 'Engineering Graphics'],
    summary:
      'Keeps the widest set of engineering, computing, design, finance, and management doors open after Class 12.',
    whoItFits:
      'Students comfortable with algebra and problem-solving who want flexibility across tech, core engineering, design, or quantitative business.',
    keyEntranceExams: ['JEE Main & Advanced', 'BITSAT', 'CUET', 'UCEED', 'IPMAT', 'SAT'],
    popularDegrees: [
      'B.Tech / B.E. (CS, ECE, Mechanical)',
      'B.Sc. Computer Science / Data Science',
      'B.Des (Product / Industrial Design)',
      'B.A. / B.Sc. Economics & Finance',
    ],
    mythBuster:
      'Taking PCM does not lock you into JEE coaching or software alone. PCM students remain eligible for design, economics, law, and management degrees too.',
    careerAccess: {
      'software-engineering': 'direct',
      'data-ai': 'direct',
      'product-design': 'direct',
      'embedded-robotics': 'direct',
      'product-fintech': 'direct',
      'biotech-health': 'bridge',
    },
  },
  {
    id: 'science-pcb',
    name: 'Science with Biology (PCB)',
    shortName: 'Science (PCB)',
    coreSubjects: ['Physics', 'Chemistry', 'Biology', 'English'],
    popularElectives: ['Psychology', 'Biotechnology', 'Informatics Practices'],
    summary:
      'Built for medicine, clinical sciences, biotechnology, genetics, bioinformatics, and public health.',
    whoItFits:
      'Students curious about living systems, healthcare, laboratory research, or medicine who prefer biology over calculus.',
    keyEntranceExams: ['NEET-UG', 'IAT (IISER)', 'NEST', 'CUET', 'NID DAT'],
    popularDegrees: [
      'MBBS / BDS / BAMS',
      'B.Sc. / B.Tech Biotechnology',
      'BS-MS Biological Sciences (IISER)',
      'B.Pharm & Clinical Research',
    ],
    mythBuster:
      'Medicine is not the only career after PCB. Biotech research, bioinformatics, healthcare product design, and computational biology are fast-growing alternatives.',
    careerAccess: {
      'software-engineering': 'bridge',
      'data-ai': 'bridge',
      'product-design': 'direct',
      'embedded-robotics': 'restricted',
      'product-fintech': 'bridge',
      'biotech-health': 'direct',
    },
  },
  {
    id: 'science-pcmb',
    name: 'Science with Maths & Biology (PCMB)',
    shortName: 'Science (PCMB)',
    coreSubjects: ['Physics', 'Chemistry', 'Mathematics', 'Biology', 'English'],
    popularElectives: ['No 6th elective recommended due to workload'],
    summary:
      'Keeps every STEM door open—including biomedical engineering, bioinformatics, and both JEE and NEET—at the cost of a heavier weekly workload.',
    whoItFits:
      'Students genuinely torn between medicine/biotech and engineering/data science who are ready for disciplined time management.',
    keyEntranceExams: ['JEE Main', 'NEET-UG', 'IAT (IISER)', 'CUET', 'UCEED'],
    popularDegrees: [
      'B.Tech Biomedical / Genetic Engineering',
      'B.Tech Computer Science / AI',
      'MBBS / Research BS-MS',
      'B.Sc. Bioinformatics',
    ],
    mythBuster:
      'You do not have to prepare equally for both JEE and NEET. Pick one primary exam by mid-Class 11 and treat the fifth subject as a backup for board eligibility.',
    careerAccess: {
      'software-engineering': 'direct',
      'data-ai': 'direct',
      'product-design': 'direct',
      'embedded-robotics': 'direct',
      'product-fintech': 'direct',
      'biotech-health': 'direct',
    },
  },
  {
    id: 'commerce-math',
    name: 'Commerce with Mathematics',
    shortName: 'Commerce + Math',
    coreSubjects: ['Accountancy', 'Business Studies', 'Economics', 'Mathematics', 'English'],
    popularElectives: ['Applied Mathematics', 'Informatics Practices', 'Entrepreneurship'],
    summary:
      'The strongest foundation for FinTech, product management, economics, investment analysis, and chartered accountancy.',
    whoItFits:
      'Students drawn to markets, startups, financial modeling, strategy, and applied data without needing physics or chemistry.',
    keyEntranceExams: ['CUET (SRCC / DU)', 'IPMAT (IIM)', 'CA Foundation', 'NPAT', 'CLAT', 'UCEED'],
    popularDegrees: [
      'B.A. (Hons) Economics',
      'BMS / BBA / IPM (IIM)',
      'B.Com (Hons) + CA / CFA',
      'BCA / B.Sc. Data Analytics',
    ],
    mythBuster:
      'Keeping Mathematics (or Applied Math) with Commerce unlocks top Economics Honors programs, BCA/data tracks, and FinTech roles that non-math commerce students cannot apply to.',
    careerAccess: {
      'software-engineering': 'bridge',
      'data-ai': 'direct',
      'product-design': 'direct',
      'embedded-robotics': 'restricted',
      'product-fintech': 'direct',
      'biotech-health': 'restricted',
    },
  },
  {
    id: 'commerce-general',
    name: 'Commerce without Mathematics',
    shortName: 'Commerce (General)',
    coreSubjects: ['Accountancy', 'Business Studies', 'Economics', 'English'],
    popularElectives: ['Informatics Practices', 'Legal Studies', 'Entrepreneurship', 'Design'],
    summary:
      'Focused on business operations, accounting, marketing, law, and digital product design without advanced calculus.',
    whoItFits:
      'Students interested in entrepreneurship, brand strategy, corporate law, UX design, or accounting who want to focus outside calculus.',
    keyEntranceExams: ['CUET', 'CLAT', 'NID DAT', 'CA Foundation', 'SET'],
    popularDegrees: [
      'B.Com / BBA',
      'B.Des (UX / Communication Design)',
      'BBA LL.B (Corporate Law)',
      'CA / CS Professional Track',
    ],
    mythBuster:
      'Even without Class 12 Math, you can enter UX design, product marketing, corporate law, or self-taught web development through strong project portfolios.',
    careerAccess: {
      'software-engineering': 'bridge',
      'data-ai': 'bridge',
      'product-design': 'direct',
      'embedded-robotics': 'restricted',
      'product-fintech': 'bridge',
      'biotech-health': 'restricted',
    },
  },
  {
    id: 'humanities',
    name: 'Humanities & Social Sciences',
    shortName: 'Humanities / Arts',
    coreSubjects: ['History / Political Science', 'Economics / Psychology', 'English'],
    popularElectives: ['Mathematics', 'Sociology', 'Fine Arts', 'Legal Studies', 'Computer Science'],
    summary:
      'Deep training in human behavior, design research, economics, public policy, law, and communication—pair with Math or Psychology for wide versatility.',
    whoItFits:
      'Students who think critically about people, society, interfaces, writing, law, or user psychology.',
    keyEntranceExams: ['CUET', 'CLAT', 'NID DAT', 'UCEED', 'IPMAT', 'SAT'],
    popularDegrees: [
      'B.Des (Interaction / Product Design)',
      'B.A. Psychology / Cognitive Science',
      'B.A. Economics / Public Policy',
      'B.A. LL.B (National Law Universities)',
    ],
    mythBuster:
      'Humanities is not a fallback stream. Top product designers, user researchers, policy economists, and product managers come from psychology, design, and economics backgrounds.',
    careerAccess: {
      'software-engineering': 'bridge',
      'data-ai': 'bridge',
      'product-design': 'direct',
      'embedded-robotics': 'restricted',
      'product-fintech': 'bridge',
      'biotech-health': 'restricted',
    },
  },
];
