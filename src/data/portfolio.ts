// All copy for the portfolio lives here, so content changes never touch the components.

export const rotatingWords = ['payment platforms', 'business systems', 'mobile apps', 'digital products'];

export const heroChips = ['Systems development', 'Web & mobile apps', 'Fintech & payments', 'UI/UX design', 'Tech leadership'];

export const tools = ['Go', 'React', 'Next.js', 'TypeScript', 'Flutter', 'Android', 'Node.js', 'PostgreSQL', 'Redis', 'Docker', 'Firebase', 'Figma'];

export interface Problem {
  ask: string;
  diagnosis: string;
  steps: { title: string; body: string }[];
  proof: string;
}

export const problems: Problem[] = [
  {
    ask: 'We need to accept or send payments',
    diagnosis: 'Money flows are stitched together by hand, so reconciliation is slow and every failed transfer becomes a support call.',
    steps: [
      { title: 'Map the money', body: 'Who pays whom, through which rail, and what has to reconcile at day end.' },
      { title: 'Build the core', body: 'Gateway, wallet or disbursement flows on a ledger you can audit.' },
      { title: 'Protect and watch it', body: 'Risk checks before the switch and monitoring on every service.' },
    ],
    proof: 'GeePay gateway, wallet and POS',
  },
  {
    ask: 'Our operations run on spreadsheets',
    diagnosis: 'The business has outgrown Excel and WhatsApp. Data lives in ten places and nobody trusts the numbers.',
    steps: [
      { title: 'Shadow the work', body: 'Sit with the people doing it and find where time and data leak.' },
      { title: 'Design one system', body: 'Roles, workflows and dashboards around how you actually operate.' },
      { title: 'Roll out in stages', body: 'Ship the painful part first, then grow it with your team.' },
    ],
    proof: '360IQ and the CEEC loan system',
  },
  {
    ask: 'We need a mobile or web app',
    diagnosis: 'You have a clear idea for customers or field staff, but no team to take it from sketch to the app store.',
    steps: [
      { title: 'Shape the product', body: 'Flows and screens tested with real users before heavy build.' },
      { title: 'Build cross-platform', body: 'React for web, Flutter or Android for mobile, one solid backend.' },
      { title: 'Launch and support', body: 'Release, measure, fix, improve.' },
    ],
    proof: 'GeePay POS, ZICTA and Pamo',
  },
  {
    ask: 'Our tech team needs direction',
    diagnosis: 'Smart engineers, unclear priorities. Work gets rebuilt, releases slip, and the business cannot see progress.',
    steps: [
      { title: 'Set the architecture', body: 'A clear technical direction everyone can build on.' },
      { title: 'Make ownership clear', body: 'Walkthroughs, action items and owners for every piece.' },
      { title: 'Make it visible', body: 'Status pages and regular demos so leadership sees progress.' },
    ],
    proof: 'Leading the GeePay engineering team',
  },
];

export type ProjectCategory = 'Fintech' | 'GovTech' | 'SaaS & AI' | 'Startup';

export interface Project {
  id: string;
  category: ProjectCategory;
  org: string;
  title: string;
  summary: string;
  role: string;
  points: string[];
  stack: string[];
}

export const projectFilters: ('All' | ProjectCategory)[] = ['All', 'Fintech', 'GovTech', 'SaaS & AI', 'Startup'];

export const projects: Project[] = [
  {
    id: 'gateway',
    category: 'Fintech',
    org: 'GeePay · 2026 → now',
    title: 'GeePay Payment Gateway',
    summary: 'Lets merchants accept mobile money payments, settle funds and send bulk disbursements.',
    role: 'Tech Team Lead & Full-Stack Developer',
    points: [
      'Settlement and float handling',
      'Bulk disbursements with CSV validation and recipient name verification',
      'Fraud and risk checks, plus the merchant portal',
      'No-code approval workflow builder',
    ],
    stack: ['Go', 'PostgreSQL', 'Redis', 'React', 'TypeScript', 'Docker'],
  },
  {
    id: 'wallet',
    category: 'Fintech',
    org: 'GeePay · 2026 → now',
    title: 'GeePay Wallet',
    summary: 'A digital wallet for top-ups, transfers, withdrawals, cross-border remittance and cash in and out through GeePay agents.',
    role: 'Tech Team Lead & Full-Stack Developer',
    points: [
      'Top-ups, transfers and withdrawals',
      'Cross-border remittance flows',
      'Agent cash-in, cash-out and agent management on the same platform',
    ],
    stack: ['Go', 'PostgreSQL', 'Redis', 'REST APIs', 'Docker'],
  },
  {
    id: 'pos',
    category: 'Fintech',
    org: 'GeePay · 2026 → now',
    title: 'GeePay POS System',
    summary: 'An Android point-of-sale app that lets GeePay agents process customer transactions on a terminal.',
    role: 'Tech Team Lead',
    points: [
      'Agent POS app for Android terminals',
      'Integrated with GeePay payment and wallet APIs',
      'Built for fast, reliable transactions in the field',
    ],
    stack: ['Android', 'REST APIs'],
  },
  {
    id: 'zicta',
    category: 'GovTech',
    org: 'ZICTA · 2025',
    title: 'ZICTA Tariff Regulator & Comparator',
    summary: 'Helps ZICTA monitor and regulate MNO and ISP tariffs, and lets consumers compare voice, SMS and data bundles.',
    role: 'Frontend Development & UI/UX Design',
    points: [
      'Web and mobile app frontends, design elements and assets',
      'Integration with APIs and backend services',
      'UAT sessions with the regulator, MNOs and ISPs',
    ],
    stack: ['Flutter', 'React (Next.js)', 'PostgreSQL', 'REST APIs'],
  },
  {
    id: 'ceec',
    category: 'GovTech',
    org: 'CEEC · 2025 → now',
    title: 'CEEC Loan & Empowerment System',
    summary: 'Streamlines loan applications, approvals, disbursements, repayments and monitoring for MSMEs and cooperatives.',
    role: 'Mobile App Development & UI/UX Design',
    points: ['Mobile app frontend and user experience', 'Complex loan workflows over secure APIs'],
    stack: ['Flutter', 'REST APIs'],
  },
  {
    id: '360iq',
    category: 'SaaS & AI',
    org: 'INFRATEL-UNZA iHub Hackathon · 2026',
    title: '360IQ',
    summary: 'A B2B commercial intelligence platform: CRM, pipeline, contract intelligence and cross-sell, with a plain-language "Ask 360IQ" box.',
    role: 'Product lead and builder',
    points: [
      'Entry for Challenge 2: Commercial Operations Automation',
      'Contract intelligence and AI question answering',
      'Final pitch, December 2026',
    ],
    stack: ['Go', 'React', 'AI'],
  },
  {
    id: 'mastercard',
    category: 'Fintech',
    org: 'Card payments',
    title: 'Mastercard Integration',
    summary: 'A secure card checkout: payment page design plus integration with Mastercard APIs.',
    role: 'Frontend Development',
    points: ['Designed and built the payment page UI/UX', 'Integrated Mastercard APIs for secure card processing'],
    stack: ['React', 'Mastercard APIs'],
  },
  {
    id: 'pamo',
    category: 'Startup',
    org: 'Pamo · 2022 → 2024',
    title: 'Pamo Event Ticketing',
    summary: 'A cross-platform event ticketing app I founded and built, with live sales dashboards for organisers.',
    role: 'Founder & Developer',
    points: [
      'Flutter app on a Firebase / GCP backend',
      'Automated dashboards for ticket sales and campaigns',
      'Co-managed a team of four',
      '3rd place in a startup pitching competition',
    ],
    stack: ['Flutter', 'Dart', 'Firebase', 'GCP'],
  },
];

export const categoryArt: Record<ProjectCategory, string> = {
  Fintech: 'linear-gradient(135deg, #1B3FD9, #0B1E6B)',
  GovTech: 'linear-gradient(135deg, #0E7FA8, #0A2F63)',
  'SaaS & AI': 'linear-gradient(135deg, #3A2BD1, #0E1A5C)',
  Startup: 'linear-gradient(135deg, #2D5BFF, #38C8F0)',
};

export const leadershipStats = [
  { value: '4', label: 'developers on my team' },
  { value: '5+', label: 'years shipping web and mobile' },
];

export const principles = [
  { title: 'Translate before you build', body: 'I turn business goals into work the team can own: what we are building, why, and what done looks like.' },
  { title: 'Walk it through together', body: 'Sprint planning, code reviews and product walkthroughs that end with clear tasks and an owner for each, so nothing falls between people.' },
  { title: 'Production is the scoreboard', body: 'If it is not running, it is not done. We monitor every service and share the status openly.' },
  { title: 'Lead from the code', body: 'I still take the hardest technical problems myself, so my decisions come from the work, not distance.' },
];

export const jobs = [
  { when: '04/2026 → now', role: 'Tech Team Lead', org: 'GeePay' },
  { when: '12/2024 → 03/2026', role: 'Software Engineer', org: 'ProBASE Limited' },
  { when: '04/2024 → 12/2024', role: 'Multimedia Designer', org: 'Probase Group (Blackton Creatives)' },
  { when: '09/2022 → 05/2024', role: 'Founder & Developer', org: 'Pamo' },
  { when: '09/2023 → 12/2023', role: 'Developer Advocate', org: 'Neurotech Africa' },
  { when: '02/2022 → 07/2023', role: 'Freelance Developer & Designer', org: 'Self-employed' },
];

export const contactNeeds = ['A system for my business', 'A mobile or web app', 'Payments integration', 'Technical leadership', 'Something else'];

export const navLinks = [
  { href: '#help', label: 'Services' },
  { href: '#projects', label: 'Projects' },
  { href: '#leadership', label: 'Leadership' },
  { href: '#contact', label: 'Contact' },
];
