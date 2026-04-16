// ============================================================
// OpenInnov — Mock Database
// ============================================================

export const DOMAINS = [
  'Environment', 'Healthcare', 'Education', 'FinTech',
  'Agriculture', 'Smart Cities', 'Cyber Security', 'Social Impact'
];

export const SKILLS = [
  'React', 'Node.js', 'Python', 'Machine Learning', 'Data Science',
  'UI/UX Design', 'Blockchain', 'Cloud/AWS', 'DevOps', 'Mobile Dev',
  'NLP', 'Computer Vision', 'IoT', 'Database Design', 'API Development'
];

// Pre-defined users for demo
export const DEMO_USERS = {
  participant: { id: 'u1', name: 'Alex Dev', email: 'alex@dev.com', role: 'user', skills: ['React', 'Node.js', 'Python'], credits: 320, avatar: '👨‍💻' },
  participant2: { id: 'u2', name: 'Sara Chen', email: 'sara@dev.com', role: 'user', skills: ['Machine Learning', 'Data Science', 'Python'], credits: 480, avatar: '👩‍💻' },
  participant3: { id: 'u3', name: 'Marco Polo', email: 'marco@dev.com', role: 'user', skills: ['UI/UX Design', 'React', 'Mobile Dev'], credits: 210, avatar: '🧑‍🎨' },
  organization: { id: 'o1', name: 'GreenTech NGO', email: 'info@greentech.org', role: 'organization', type: 'NGO', website: 'https://greentech.org', status: 'approved', avatar: '🏢' },
  organization2: { id: 'o2', name: 'HealthCare Plus', email: 'info@hcplus.com', role: 'organization', type: 'Startup', website: 'https://hcplus.com', status: 'approved', avatar: '🏥' },
  pendingOrg: { id: 'o3', name: 'EduFuture Inc', email: 'apply@edufuture.io', role: 'organization', type: 'Company', website: 'https://edufuture.io', status: 'pending', avatar: '📚' },
  stakeholder: { id: 's1', name: 'InvestGreen Capital', email: 'deals@investgreen.vc', role: 'stakeholder', focus: ['Environment', 'Smart Cities'], avatar: '💼' },
  stakeholder2: { id: 's2', name: 'HealthVentures Fund', email: 'team@healthvc.com', role: 'stakeholder', focus: ['Healthcare', 'Social Impact'], avatar: '🏦' },
  admin: { id: 'a1', name: 'Platform Admin', email: 'admin@openinnov.io', role: 'admin', avatar: '🛡️' },
};

// Initial problems
export const INITIAL_PROBLEMS = [
  {
    id: 'p1',
    title: 'Reduce Urban Carbon Footprint',
    description: 'Design an AI-powered system that monitors and reduces carbon emissions in urban areas through smart transportation routing, energy optimization, and citizen engagement gamification.',
    org: 'GreenTech NGO',
    orgId: 'o1',
    domain: 'Environment',
    expectedOutcome: 'A deployable MVP that integrates with city IoT sensors and provides real-time emission dashboards.',
    status: 'Active',
    members: 3,
    createdAt: '2026-04-10',
    aiBreakdown: {
      tasks: [
        'Build IoT sensor data ingestion pipeline',
        'Design emission tracking ML model',
        'Create real-time dashboard with React',
        'Implement gamification engine for citizens',
        'Develop smart route optimization API',
        'Build notification system for high-emission alerts'
      ],
      skills: ['Python', 'Machine Learning', 'React', 'IoT', 'Cloud/AWS', 'API Development'],
      approach: 'Start with data pipeline → Train ML model on historical emission data → Build dashboard for visualization → Add gamification layer → Integrate route optimization → Deploy on cloud with CI/CD'
    }
  },
  {
    id: 'p2',
    title: 'AI for Early Disease Detection',
    description: 'Build an AI diagnostic tool that analyzes medical imaging (X-rays, CT scans) for early detection of pulmonary diseases, with explainable AI outputs for healthcare professionals.',
    org: 'HealthCare Plus',
    orgId: 'o2',
    domain: 'Healthcare',
    expectedOutcome: 'A working prototype with 85%+ accuracy on benchmark datasets, with a doctor-friendly interface.',
    status: 'Active',
    members: 2,
    createdAt: '2026-04-12',
    aiBreakdown: {
      tasks: [
        'Collect and preprocess medical imaging datasets',
        'Design CNN architecture for image classification',
        'Implement explainable AI (Grad-CAM) layer',
        'Build clinical dashboard for doctors',
        'Create patient report generation system',
        'Add model performance monitoring'
      ],
      skills: ['Python', 'Computer Vision', 'Machine Learning', 'React', 'Database Design', 'UI/UX Design'],
      approach: 'Curate dataset → Design and train CNN model → Add explainability layer → Build clinical UI → Integrate report generation → Validate with test set'
    }
  },
  {
    id: 'p3',
    title: 'Smart Irrigation System for Small Farms',
    description: 'Develop an IoT-based smart irrigation system that uses soil moisture sensors, weather API data, and ML predictions to optimize water usage for small-scale farmers.',
    org: 'GreenTech NGO',
    orgId: 'o1',
    domain: 'Agriculture',
    expectedOutcome: 'Hardware-software integrated prototype reducing water usage by 30-40%.',
    status: 'Active',
    members: 1,
    createdAt: '2026-04-14',
    aiBreakdown: {
      tasks: [
        'Design IoT sensor network architecture',
        'Build weather data integration service',
        'Train ML model for irrigation prediction',
        'Create farmer-friendly mobile dashboard',
        'Implement automated valve control system',
        'Build usage analytics and reporting'
      ],
      skills: ['IoT', 'Python', 'Machine Learning', 'Mobile Dev', 'Cloud/AWS', 'API Development'],
      approach: 'Set up sensor network → Integrate weather APIs → Train prediction model → Build mobile app → Connect hardware control → Deploy and test on farm'
    }
  }
];

// Initial teams
export const INITIAL_TEAMS = [
  {
    id: 't1',
    problemId: 'p1',
    teamName: 'EcoWarriors',
    members: [
      { id: 'u1', name: 'Alex Dev', role: 'Full Stack Dev', avatar: '👨‍💻' },
      { id: 'u2', name: 'Sara Chen', role: 'ML Engineer', avatar: '👩‍💻' },
      { id: 'u3', name: 'Marco Polo', role: 'UI/UX Lead', avatar: '🧑‍🎨' },
    ],
    tasks: [
      { id: 'tk1', title: 'Set up data pipeline', assignee: 'Alex Dev', status: 'done', priority: 'high' },
      { id: 'tk2', title: 'Train emission model v1', assignee: 'Sara Chen', status: 'in-progress', priority: 'high' },
      { id: 'tk3', title: 'Design dashboard wireframes', assignee: 'Marco Polo', status: 'done', priority: 'medium' },
      { id: 'tk4', title: 'Build React dashboard', assignee: 'Alex Dev', status: 'in-progress', priority: 'high' },
      { id: 'tk5', title: 'Implement gamification', assignee: 'Marco Polo', status: 'todo', priority: 'low' },
      { id: 'tk6', title: 'Route optimization API', assignee: 'Alex Dev', status: 'todo', priority: 'medium' },
    ],
    messages: [
      { id: 'm1', user: 'Alex Dev', avatar: '👨‍💻', text: 'Pipeline is up and running! 🎉', time: '2026-04-11 10:30' },
      { id: 'm2', user: 'Sara Chen', avatar: '👩‍💻', text: 'Great! I\'ll start training the model now.', time: '2026-04-11 11:00' },
      { id: 'm3', user: 'Marco Polo', avatar: '🧑‍🎨', text: 'Wireframes ready for review. Check Figma link.', time: '2026-04-12 09:15' },
      { id: 'm4', user: 'Alex Dev', avatar: '👨‍💻', text: 'Looks awesome! Starting dashboard implementation.', time: '2026-04-12 14:00' },
    ],
    commits: [
      { hash: 'a1b2c3', message: 'feat: add IoT data ingestion pipeline', author: 'Alex Dev', date: '2026-04-11' },
      { hash: 'd4e5f6', message: 'feat: initial CNN model architecture', author: 'Sara Chen', date: '2026-04-12' },
      { hash: 'g7h8i9', message: 'design: dashboard wireframes and mockups', author: 'Marco Polo', date: '2026-04-12' },
      { hash: 'j0k1l2', message: 'feat: real-time emission chart component', author: 'Alex Dev', date: '2026-04-13' },
    ],
    contributions: {
      'Alex Dev': { commits: 8, tasks: 3, score: 85 },
      'Sara Chen': { commits: 5, tasks: 2, score: 78 },
      'Marco Polo': { commits: 3, tasks: 2, score: 72 },
    },
    repoUrl: 'https://github.com/eco-warriors/carbon-tracker',
    createdAt: '2026-04-10',
  }
];

// Initial evaluations
export const INITIAL_EVALUATIONS = [
  {
    id: 'e1',
    teamId: 't1',
    problemId: 'p1',
    scores: {
      feasibility: 82,
      innovation: 88,
      scalability: 75,
      impact: 91,
    },
    overall: 84,
    aiSummary: 'Strong technical execution with high impact potential. The team demonstrated excellent data pipeline architecture and innovative ML approach. Scalability could be improved with containerized microservices.',
    humanReview: 'Impressive prototype that addresses a critical urban challenge. The gamification aspect is a unique differentiator.',
    status: 'completed',
    evaluatedAt: '2026-04-15',
  }
];

// Initial notifications
export const INITIAL_NOTIFICATIONS = [
  { id: 'n1', type: 'team', message: 'You have been assigned to team EcoWarriors!', for: 'u1', read: false, time: '2026-04-10' },
  { id: 'n2', type: 'problem', message: 'New problem posted: Smart Irrigation System', for: 'u1', read: false, time: '2026-04-14' },
  { id: 'n3', type: 'evaluation', message: 'Your team EcoWarriors received an evaluation score of 84!', for: 'u1', read: true, time: '2026-04-15' },
  { id: 'n4', type: 'stakeholder', message: 'InvestGreen Capital showed interest in your project!', for: 'u1', read: false, time: '2026-04-16' },
  { id: 'n5', type: 'problem', message: '3 teams formed for "Reduce Urban Carbon Footprint"', for: 'o1', read: false, time: '2026-04-10' },
  { id: 'n6', type: 'team', message: 'New team registered for your problem', for: 'o1', read: true, time: '2026-04-11' },
];

// Stakeholder interest records
export const INITIAL_INTERESTS = [
  { id: 'i1', stakeholderId: 's1', teamId: 't1', problemId: 'p1', message: 'We are very interested in funding this carbon tracking solution. Let\'s discuss a pilot program.', status: 'active', date: '2026-04-16' }
];

// Archived solutions
export const INITIAL_ARCHIVE = [
  {
    id: 'ar1',
    problemTitle: 'Plastic Waste Recycling Tracker',
    org: 'Ocean Clean Foundation',
    domain: 'Environment',
    teamName: 'RecycleHeroes',
    score: 89,
    status: 'Deployed',
    year: 2025,
    summary: 'A mobile-first platform that tracks plastic recycling habits and connects users with local recycling centers.',
  },
  {
    id: 'ar2',
    problemTitle: 'Rural Telemedicine Platform',
    org: 'HealthBridge NGO',
    domain: 'Healthcare',
    teamName: 'TeleMedics',
    score: 92,
    year: 2025,
    status: 'Adopted',
    summary: 'Video consultation platform with offline-capable diagnosis support for rural healthcare workers.',
  },
  {
    id: 'ar3',
    problemTitle: 'Financial Literacy Gamification',
    org: 'MoneyWise Co.',
    domain: 'FinTech',
    teamName: 'FinGamers',
    score: 76,
    year: 2025,
    status: 'Archived',
    summary: 'An interactive game-based learning platform teaching financial concepts to teens.',
  }
];

// AI Breakdown generator (simulated)
export function generateAIBreakdown(title, domain) {
  const tasksByDomain = {
    Environment: ['Collect environmental sensor data', 'Build data visualization dashboard', 'Create prediction model', 'Design user engagement features', 'Implement alert system', 'Deploy and monitor'],
    Healthcare: ['Gather and preprocess health data', 'Design diagnostic algorithm', 'Build patient interface', 'Create provider dashboard', 'Add reporting features', 'Validate against benchmarks'],
    Education: ['Research pedagogical approaches', 'Build interactive learning modules', 'Create progress tracking', 'Implement adaptive difficulty', 'Design analytics dashboard', 'Test with user group'],
    FinTech: ['Design secure data architecture', 'Build transaction processing', 'Create user dashboards', 'Implement fraud detection', 'Add compliance reporting', 'Security audit'],
    Agriculture: ['Setup IoT sensor network', 'Build weather data integration', 'Create prediction model', 'Design farmer mobile app', 'Implement automation controls', 'Field testing'],
    'Smart Cities': ['Map city infrastructure data', 'Build optimization algorithms', 'Create real-time monitoring', 'Design citizen portal', 'Implement emergency alerts', 'Integration testing'],
    'Cyber Security': ['Threat analysis and modeling', 'Build detection system', 'Create incident response workflow', 'Design security dashboard', 'Implement automated scanning', 'Penetration testing'],
    'Social Impact': ['Community needs assessment', 'Design inclusive platform', 'Build matching algorithm', 'Create impact measurement', 'Implement feedback system', 'Pilot with community'],
  };

  const skillsByDomain = {
    Environment: ['Python', 'IoT', 'Machine Learning', 'React', 'Cloud/AWS'],
    Healthcare: ['Python', 'Computer Vision', 'Machine Learning', 'React', 'Database Design'],
    Education: ['React', 'Node.js', 'UI/UX Design', 'Database Design', 'Mobile Dev'],
    FinTech: ['Node.js', 'Blockchain', 'Database Design', 'Cloud/AWS', 'DevOps'],
    Agriculture: ['IoT', 'Python', 'Machine Learning', 'Mobile Dev', 'Cloud/AWS'],
    'Smart Cities': ['IoT', 'Python', 'Data Science', 'React', 'API Development'],
    'Cyber Security': ['Python', 'Cloud/AWS', 'DevOps', 'API Development', 'Database Design'],
    'Social Impact': ['React', 'Node.js', 'UI/UX Design', 'NLP', 'Mobile Dev'],
  };

  const tasks = tasksByDomain[domain] || tasksByDomain['Social Impact'];
  const skills = skillsByDomain[domain] || skillsByDomain['Social Impact'];

  return {
    tasks: tasks.map(t => `${t} for "${title}"`),
    skills,
    approach: `Phase 1: Research & Data Collection → Phase 2: Core Algorithm/Model Development → Phase 3: Frontend Interface & Dashboard → Phase 4: Integration & Testing → Phase 5: Deployment & Monitoring`
  };
}
