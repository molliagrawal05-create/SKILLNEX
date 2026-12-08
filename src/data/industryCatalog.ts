import type {
  CareerRole,
  LearningResource,
  LearningTask,
  SkillAssessment,
  SkillGapItem,
  SkillGapReport,
  StudentProfile,
  StudentSkill,
  AssessmentAttempt,
} from '../types';

export const SKILL_CATEGORIES = [
  'Programming Languages',
  'Data & Mathematics',
  'AI & Machine Learning',
  'Frontend & UI',
  'Backend & APIs',
  'Databases & SQL',
  'Engineering Tools',
] as const;

export const LEARNING_RESOURCES: LearningResource[] = [
  {
    id: 'res-python-docs',
    skillName: 'Python',
    title: 'The Official Python Tutorial',
    provider: 'Python Software Foundation',
    url: 'https://docs.python.org/3/tutorial/',
    difficulty: 'Beginner',
    estimatedHours: 8,
  },
  {
    id: 'res-math-khan',
    skillName: 'Mathematics',
    title: 'Linear Algebra & Calculus Foundations',
    provider: 'Khan Academy',
    url: 'https://www.khanacademy.org/math/linear-algebra',
    difficulty: 'Beginner',
    estimatedHours: 12,
  },
  {
    id: 'res-stats-khan',
    skillName: 'Statistics',
    title: 'Statistics and Probability',
    provider: 'Khan Academy',
    url: 'https://www.khanacademy.org/math/statistics-probability',
    difficulty: 'Beginner',
    estimatedHours: 10,
  },
  {
    id: 'res-sql-pg',
    skillName: 'SQL',
    title: 'PostgreSQL Tutorial & Query Fundamentals',
    provider: 'PostgreSQL Documentation',
    url: 'https://www.postgresql.org/docs/current/tutorial.html',
    difficulty: 'Beginner',
    estimatedHours: 7,
  },
  {
    id: 'res-data-pandas',
    skillName: 'Data Processing',
    title: '10 Minutes to Pandas & User Guide',
    provider: 'Pandas Official Docs',
    url: 'https://pandas.pydata.org/docs/user_guide/10min.html',
    difficulty: 'Intermediate',
    estimatedHours: 8,
  },
  {
    id: 'res-ml-sklearn',
    skillName: 'Machine Learning',
    title: 'Getting Started with Scikit-learn',
    provider: 'Scikit-learn Documentation',
    url: 'https://scikit-learn.org/stable/getting_started.html',
    difficulty: 'Intermediate',
    estimatedHours: 14,
  },
  {
    id: 'res-eval-sklearn',
    skillName: 'Model Evaluation',
    title: 'Metrics, Cross-Validation & Scoring',
    provider: 'Scikit-learn User Guide',
    url: 'https://scikit-learn.org/stable/modules/model_evaluation.html',
    difficulty: 'Intermediate',
    estimatedHours: 6,
  },
  {
    id: 'res-dl-pytorch',
    skillName: 'Deep Learning',
    title: 'Learn the Basics with PyTorch',
    provider: 'PyTorch Official Tutorials',
    url: 'https://pytorch.org/tutorials/beginner/basics/intro.html',
    difficulty: 'Advanced',
    estimatedHours: 16,
  },
  {
    id: 'res-html-mdn',
    skillName: 'HTML',
    title: 'Structuring Content with Semantic HTML',
    provider: 'MDN Web Docs',
    url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content',
    difficulty: 'Beginner',
    estimatedHours: 5,
  },
  {
    id: 'res-css-mdn',
    skillName: 'CSS',
    title: 'CSS Layout, Flexbox & Grid',
    provider: 'MDN Web Docs',
    url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout',
    difficulty: 'Beginner',
    estimatedHours: 8,
  },
  {
    id: 'res-js-mdn',
    skillName: 'JavaScript',
    title: 'JavaScript Guide & Async Programming',
    provider: 'MDN Web Docs',
    url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
    difficulty: 'Beginner',
    estimatedHours: 12,
  },
  {
    id: 'res-ts-docs',
    skillName: 'TypeScript',
    title: 'The TypeScript Handbook',
    provider: 'TypeScript Official Docs',
    url: 'https://www.typescriptlang.org/docs/handbook/intro.html',
    difficulty: 'Intermediate',
    estimatedHours: 8,
  },
  {
    id: 'res-react-docs',
    skillName: 'React',
    title: 'Describing the UI & Managing State',
    provider: 'React Official Docs',
    url: 'https://react.dev/learn',
    difficulty: 'Intermediate',
    estimatedHours: 12,
  },
  {
    id: 'res-responsive-mdn',
    skillName: 'Responsive Design',
    title: 'Responsive Web Design & Media Queries',
    provider: 'MDN Web Docs',
    url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design',
    difficulty: 'Beginner',
    estimatedHours: 5,
  },
  {
    id: 'res-api-mdn',
    skillName: 'API Integration',
    title: 'Fetching Data from the Server',
    provider: 'MDN Web Docs',
    url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Network_requests',
    difficulty: 'Intermediate',
    estimatedHours: 6,
  },
  {
    id: 'res-git-docs',
    skillName: 'Git',
    title: 'Pro Git Book (Chapters 1–3)',
    provider: 'Git Official Documentation',
    url: 'https://git-scm.com/book/en/v2',
    difficulty: 'Beginner',
    estimatedHours: 5,
  },
  {
    id: 'res-backend-node',
    skillName: 'Backend Fundamentals',
    title: 'Express Routing & REST Middleware Guide',
    provider: 'Express Official Docs',
    url: 'https://expressjs.com/en/guide/routing.html',
    difficulty: 'Intermediate',
    estimatedHours: 10,
  },
  {
    id: 'res-dsa-cs',
    skillName: 'Data Structures & Algorithms',
    title: 'Algorithms & Complexity Foundations',
    provider: 'MIT OpenCourseWare',
    url: 'https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/',
    difficulty: 'Intermediate',
    estimatedHours: 16,
  },
  {
    id: 'res-testing-vitest',
    skillName: 'Testing & Debugging',
    title: 'Testing Overview & Assertions',
    provider: 'Vitest Documentation',
    url: 'https://vitest.dev/guide/',
    difficulty: 'Intermediate',
    estimatedHours: 6,
  },
  {
    id: 'res-viz-mpl',
    skillName: 'Data Visualization',
    title: 'Matplotlib Tutorials & Chart Best Practices',
    provider: 'Matplotlib Official Docs',
    url: 'https://matplotlib.org/stable/tutorials/index.html',
    difficulty: 'Intermediate',
    estimatedHours: 6,
  },
];

export const CAREER_ROLES: CareerRole[] = [
  {
    id: 'ai-ml-engineer',
    name: 'AI/ML Engineer',
    shortTag: 'Applied Machine Learning & Python',
    description:
      'Designs, trains, evaluates, and deploys supervised and deep learning models backed by clean data pipelines.',
    dataSource: 'Curated Industry Competency Baseline (O*NET & ML Engineering Syllabi)',
    lastUpdated: '2026-11-15',
    requiredSkills: [
      {
        id: 'aiml-python',
        skillName: 'Python',
        normalizedName: 'python',
        category: 'Programming Languages',
        requiredProficiency: 80,
        importance: 'Critical',
        weight: 5,
        prerequisites: [],
        whyRequired: 'Primary language for data manipulation, scientific computing, and ML model training.',
      },
      {
        id: 'aiml-math',
        skillName: 'Mathematics',
        normalizedName: 'mathematics',
        category: 'Data & Mathematics',
        requiredProficiency: 65,
        importance: 'High',
        weight: 3,
        prerequisites: [],
        whyRequired: 'Linear algebra and multivariable calculus underpin gradient optimization and embeddings.',
      },
      {
        id: 'aiml-stats',
        skillName: 'Statistics',
        normalizedName: 'statistics',
        category: 'Data & Mathematics',
        requiredProficiency: 75,
        importance: 'Critical',
        weight: 4,
        prerequisites: ['Mathematics'],
        whyRequired: 'Essential for hypothesis testing, feature distributions, and avoiding biased conclusions.',
      },
      {
        id: 'aiml-sql',
        skillName: 'SQL',
        normalizedName: 'sql',
        category: 'Databases & SQL',
        requiredProficiency: 70,
        importance: 'High',
        weight: 3,
        prerequisites: [],
        whyRequired: 'Required to extract, aggregate, and validate training datasets directly from relational warehouses.',
      },
      {
        id: 'aiml-data',
        skillName: 'Data Processing',
        normalizedName: 'data processing',
        category: 'Data & Mathematics',
        requiredProficiency: 75,
        importance: 'High',
        weight: 4,
        prerequisites: ['Python'],
        whyRequired: 'Cleaning missing values, encoding features, and normalizing datasets before model training.',
      },
      {
        id: 'aiml-ml',
        skillName: 'Machine Learning',
        normalizedName: 'machine learning',
        category: 'AI & Machine Learning',
        requiredProficiency: 80,
        importance: 'Critical',
        weight: 5,
        prerequisites: ['Python', 'Statistics', 'Data Processing'],
        whyRequired: 'Core algorithms including regression, classification, clustering, and tree ensembles.',
      },
      {
        id: 'aiml-eval',
        skillName: 'Model Evaluation',
        normalizedName: 'model evaluation',
        category: 'AI & Machine Learning',
        requiredProficiency: 75,
        importance: 'High',
        weight: 4,
        prerequisites: ['Machine Learning', 'Statistics'],
        whyRequired: 'Prevents overfitting and selects the right metric (F1, ROC-AUC, RMSE) for production.',
      },
      {
        id: 'aiml-dl',
        skillName: 'Deep Learning',
        normalizedName: 'deep learning',
        category: 'AI & Machine Learning',
        requiredProficiency: 65,
        importance: 'Recommended',
        weight: 3,
        prerequisites: ['Machine Learning', 'Mathematics'],
        whyRequired: 'Powers neural architectures for unstructured text, vision, and representation learning.',
      },
    ],
  },
  {
    id: 'web-developer',
    name: 'Web Developer',
    shortTag: 'Full-Stack Web Applications',
    description:
      'Builds accessible, responsive web applications end-to-end across semantic UI, client state, and REST APIs.',
    dataSource: 'Curated Industry Competency Baseline (MDN & Full-Stack Web Standards)',
    lastUpdated: '2026-11-15',
    requiredSkills: [
      {
        id: 'web-html',
        skillName: 'HTML',
        normalizedName: 'html',
        category: 'Frontend & UI',
        requiredProficiency: 80,
        importance: 'Critical',
        weight: 4,
        prerequisites: [],
        whyRequired: 'Semantic markup guarantees accessibility, SEO structure, and reliable DOM behavior.',
      },
      {
        id: 'web-css',
        skillName: 'CSS',
        normalizedName: 'css',
        category: 'Frontend & UI',
        requiredProficiency: 75,
        importance: 'Critical',
        weight: 4,
        prerequisites: ['HTML'],
        whyRequired: 'Controls layout systems (Flexbox, Grid), spacing hierarchy, and visual polish.',
      },
      {
        id: 'web-js',
        skillName: 'JavaScript',
        normalizedName: 'javascript',
        category: 'Programming Languages',
        requiredProficiency: 80,
        importance: 'Critical',
        weight: 5,
        prerequisites: ['HTML'],
        whyRequired: 'Drives interactive browser behavior, asynchronous data fetching, and application logic.',
      },
      {
        id: 'web-react',
        skillName: 'React',
        normalizedName: 'react',
        category: 'Frontend & UI',
        requiredProficiency: 75,
        importance: 'High',
        weight: 4,
        prerequisites: ['JavaScript', 'HTML', 'CSS'],
        whyRequired: 'Component architecture, hooks, and predictable state updates for modern web apps.',
      },
      {
        id: 'web-resp',
        skillName: 'Responsive Design',
        normalizedName: 'responsive design',
        category: 'Frontend & UI',
        requiredProficiency: 75,
        importance: 'High',
        weight: 3,
        prerequisites: ['CSS'],
        whyRequired: 'Ensures interfaces adapt cleanly across mobile phones, tablets, and desktop monitors.',
      },
      {
        id: 'web-api',
        skillName: 'API Integration',
        normalizedName: 'api integration',
        category: 'Backend & APIs',
        requiredProficiency: 75,
        importance: 'High',
        weight: 4,
        prerequisites: ['JavaScript'],
        whyRequired: 'Connects UI workflows with HTTP REST endpoints, loading states, and error handling.',
      },
      {
        id: 'web-git',
        skillName: 'Git',
        normalizedName: 'git',
        category: 'Engineering Tools',
        requiredProficiency: 70,
        importance: 'High',
        weight: 3,
        prerequisites: [],
        whyRequired: 'Version control, branching, and pull requests are mandatory in team engineering.',
      },
      {
        id: 'web-backend',
        skillName: 'Backend Fundamentals',
        normalizedName: 'backend fundamentals',
        category: 'Backend & APIs',
        requiredProficiency: 65,
        importance: 'Recommended',
        weight: 3,
        prerequisites: ['JavaScript', 'API Integration'],
        whyRequired: 'Understanding routing, auth middleware, and databases enables end-to-end delivery.',
      },
    ],
  },
  {
    id: 'frontend-developer',
    name: 'Frontend Developer',
    shortTag: 'UI Engineering & TypeScript',
    description:
      'Specializes in component systems, TypeScript state management, accessibility, and browser performance.',
    dataSource: 'Curated Industry Competency Baseline (W3C & Modern UI Engineering)',
    lastUpdated: '2026-11-15',
    requiredSkills: [
      {
        id: 'fe-html',
        skillName: 'HTML',
        normalizedName: 'html',
        category: 'Frontend & UI',
        requiredProficiency: 85,
        importance: 'Critical',
        weight: 4,
        prerequisites: [],
        whyRequired: 'Accessible landmarks, forms, and ARIA semantics start with clean HTML.',
      },
      {
        id: 'fe-css',
        skillName: 'CSS',
        normalizedName: 'css',
        category: 'Frontend & UI',
        requiredProficiency: 80,
        importance: 'Critical',
        weight: 4,
        prerequisites: ['HTML'],
        whyRequired: 'Precision typography, responsive grids, and design system implementation.',
      },
      {
        id: 'fe-js',
        skillName: 'JavaScript',
        normalizedName: 'javascript',
        category: 'Programming Languages',
        requiredProficiency: 85,
        importance: 'Critical',
        weight: 5,
        prerequisites: [],
        whyRequired: 'Core language mechanics including closures, promises, and event loops.',
      },
      {
        id: 'fe-ts',
        skillName: 'TypeScript',
        normalizedName: 'typescript',
        category: 'Programming Languages',
        requiredProficiency: 75,
        importance: 'High',
        weight: 4,
        prerequisites: ['JavaScript'],
        whyRequired: 'Prevents runtime UI regressions with static typing across props and API payloads.',
      },
      {
        id: 'fe-react',
        skillName: 'React',
        normalizedName: 'react',
        category: 'Frontend & UI',
        requiredProficiency: 80,
        importance: 'Critical',
        weight: 5,
        prerequisites: ['JavaScript'],
        whyRequired: 'Builds modular, maintainable component hierarchies and custom hooks.',
      },
      {
        id: 'fe-resp',
        skillName: 'Responsive Design',
        normalizedName: 'responsive design',
        category: 'Frontend & UI',
        requiredProficiency: 80,
        importance: 'High',
        weight: 4,
        prerequisites: ['CSS'],
        whyRequired: 'Delivers consistent usability across mobile, tablet, and widescreen viewports.',
      },
      {
        id: 'fe-api',
        skillName: 'API Integration',
        normalizedName: 'api integration',
        category: 'Backend & APIs',
        requiredProficiency: 70,
        importance: 'High',
        weight: 3,
        prerequisites: ['JavaScript'],
        whyRequired: 'Handles async state, pagination, optimistic updates, and error recovery.',
      },
      {
        id: 'fe-git',
        skillName: 'Git',
        normalizedName: 'git',
        category: 'Engineering Tools',
        requiredProficiency: 70,
        importance: 'Recommended',
        weight: 3,
        prerequisites: [],
        whyRequired: 'Daily collaboration workflow for feature branches and code reviews.',
      },
    ],
  },
  {
    id: 'backend-developer',
    name: 'Backend Developer',
    shortTag: 'APIs, Security & Databases',
    description:
      'Architects reliable REST services, relational database schemas, authentication, and server-side validation.',
    dataSource: 'Curated Industry Competency Baseline (Backend Systems & Database Standards)',
    lastUpdated: '2026-11-15',
    requiredSkills: [
      {
        id: 'be-js-py',
        skillName: 'Python',
        normalizedName: 'python',
        category: 'Programming Languages',
        requiredProficiency: 75,
        importance: 'Critical',
        weight: 4,
        prerequisites: [],
        whyRequired: 'Clean server-side scripting, data structures, and backend service orchestration.',
      },
      {
        id: 'be-backend',
        skillName: 'Backend Fundamentals',
        normalizedName: 'backend fundamentals',
        category: 'Backend & APIs',
        requiredProficiency: 85,
        importance: 'Critical',
        weight: 5,
        prerequisites: [],
        whyRequired: 'Covers HTTP methods, status codes, middleware, auth guards, and input validation.',
      },
      {
        id: 'be-sql',
        skillName: 'SQL',
        normalizedName: 'sql',
        category: 'Databases & SQL',
        requiredProficiency: 85,
        importance: 'Critical',
        weight: 5,
        prerequisites: [],
        whyRequired: 'Schema normalization, joins, indexing, and safe parameterized transactions.',
      },
      {
        id: 'be-api',
        skillName: 'API Integration',
        normalizedName: 'api integration',
        category: 'Backend & APIs',
        requiredProficiency: 80,
        importance: 'High',
        weight: 4,
        prerequisites: ['Backend Fundamentals'],
        whyRequired: 'Designing predictable REST contracts and integrating third-party webhooks/SDKs.',
      },
      {
        id: 'be-testing',
        skillName: 'Testing & Debugging',
        normalizedName: 'testing & debugging',
        category: 'Engineering Tools',
        requiredProficiency: 70,
        importance: 'High',
        weight: 3,
        prerequisites: ['Backend Fundamentals'],
        whyRequired: 'Automated endpoint tests prevent regressions in authentication and data mutations.',
      },
      {
        id: 'be-git',
        skillName: 'Git',
        normalizedName: 'git',
        category: 'Engineering Tools',
        requiredProficiency: 75,
        importance: 'High',
        weight: 3,
        prerequisites: [],
        whyRequired: 'Collaborative release workflows and code history traceability.',
      },
    ],
  },
  {
    id: 'data-analyst',
    name: 'Data Analyst',
    shortTag: 'SQL, Statistics & Visualization',
    description:
      'Transforms raw operational data into clear statistical insights, executive dashboards, and reproducible reports.',
    dataSource: 'Curated Industry Competency Baseline (Analytics & BI Competency Framework)',
    lastUpdated: '2026-11-15',
    requiredSkills: [
      {
        id: 'da-sql',
        skillName: 'SQL',
        normalizedName: 'sql',
        category: 'Databases & SQL',
        requiredProficiency: 85,
        importance: 'Critical',
        weight: 5,
        prerequisites: [],
        whyRequired: 'Daily tool for querying, joining, and aggregating business records.',
      },
      {
        id: 'da-stats',
        skillName: 'Statistics',
        normalizedName: 'statistics',
        category: 'Data & Mathematics',
        requiredProficiency: 80,
        importance: 'Critical',
        weight: 5,
        prerequisites: [],
        whyRequired: 'A/B testing, confidence intervals, and distinguishing correlation from noise.',
      },
      {
        id: 'da-python',
        skillName: 'Python',
        normalizedName: 'python',
        category: 'Programming Languages',
        requiredProficiency: 70,
        importance: 'High',
        weight: 4,
        prerequisites: [],
        whyRequired: 'Automates repetitive cleaning and exploratory notebooks beyond spreadsheets.',
      },
      {
        id: 'da-data',
        skillName: 'Data Processing',
        normalizedName: 'data processing',
        category: 'Data & Mathematics',
        requiredProficiency: 80,
        importance: 'Critical',
        weight: 4,
        prerequisites: ['Python'],
        whyRequired: 'Handles messy CSVs, missing values, joins, and time-series grouping.',
      },
      {
        id: 'da-viz',
        skillName: 'Data Visualization',
        normalizedName: 'data visualization',
        category: 'Data & Mathematics',
        requiredProficiency: 75,
        importance: 'High',
        weight: 4,
        prerequisites: ['Statistics'],
        whyRequired: 'Communicates trends accurately without misleading scales or visual clutter.',
      },
    ],
  },
  {
    id: 'python-developer',
    name: 'Python Developer',
    shortTag: 'Automation, Backend & Scripting',
    description:
      'Writes clean, testable Python services, CLI tools, data pipelines, and database-backed web APIs.',
    dataSource: 'Curated Industry Competency Baseline (Python Engineering Track)',
    lastUpdated: '2026-11-15',
    requiredSkills: [
      {
        id: 'py-python',
        skillName: 'Python',
        normalizedName: 'python',
        category: 'Programming Languages',
        requiredProficiency: 85,
        importance: 'Critical',
        weight: 5,
        prerequisites: [],
        whyRequired: 'Deep mastery of OOP, comprehensions, typing, virtual environments, and packaging.',
      },
      {
        id: 'py-dsa',
        skillName: 'Data Structures & Algorithms',
        normalizedName: 'data structures & algorithms',
        category: 'Engineering Tools',
        requiredProficiency: 75,
        importance: 'High',
        weight: 4,
        prerequisites: ['Python'],
        whyRequired: 'Optimizes time and memory complexity in backend tasks and technical interviews.',
      },
      {
        id: 'py-sql',
        skillName: 'SQL',
        normalizedName: 'sql',
        category: 'Databases & SQL',
        requiredProficiency: 75,
        importance: 'High',
        weight: 4,
        prerequisites: [],
        whyRequired: 'Persistent relational storage and ORM modeling.',
      },
      {
        id: 'py-backend',
        skillName: 'Backend Fundamentals',
        normalizedName: 'backend fundamentals',
        category: 'Backend & APIs',
        requiredProficiency: 75,
        importance: 'High',
        weight: 4,
        prerequisites: ['Python'],
        whyRequired: 'Builds REST APIs, validation schemas, and async server endpoints.',
      },
      {
        id: 'py-testing',
        skillName: 'Testing & Debugging',
        normalizedName: 'testing & debugging',
        category: 'Engineering Tools',
        requiredProficiency: 70,
        importance: 'Recommended',
        weight: 3,
        prerequisites: ['Python'],
        whyRequired: 'Ensures reliability via unit tests, fixtures, and logging.',
      },
      {
        id: 'py-git',
        skillName: 'Git',
        normalizedName: 'git',
        category: 'Engineering Tools',
        requiredProficiency: 70,
        importance: 'High',
        weight: 3,
        prerequisites: [],
        whyRequired: 'Standard source control across production codebases.',
      },
    ],
  },
  {
    id: 'software-engineer',
    name: 'Software Engineer',
    shortTag: 'Core CS, Systems & Full-Stack',
    description:
      'Applies algorithmic problem solving, clean architecture, testing, and full-stack delivery to build scalable software.',
    dataSource: 'Curated Industry Competency Baseline (ACM/IEEE Software Engineering Curriculum)',
    lastUpdated: '2026-11-15',
    requiredSkills: [
      {
        id: 'swe-dsa',
        skillName: 'Data Structures & Algorithms',
        normalizedName: 'data structures & algorithms',
        category: 'Engineering Tools',
        requiredProficiency: 80,
        importance: 'Critical',
        weight: 5,
        prerequisites: [],
        whyRequired: 'Core foundation for efficient problem solving and technical interviews.',
      },
      {
        id: 'swe-js',
        skillName: 'JavaScript',
        normalizedName: 'javascript',
        category: 'Programming Languages',
        requiredProficiency: 75,
        importance: 'High',
        weight: 4,
        prerequisites: [],
        whyRequired: 'Versatile language across modern client and server systems.',
      },
      {
        id: 'swe-python',
        skillName: 'Python',
        normalizedName: 'python',
        category: 'Programming Languages',
        requiredProficiency: 75,
        importance: 'High',
        weight: 4,
        prerequisites: [],
        whyRequired: 'Widely used for backend tooling, automation, and interviews.',
      },
      {
        id: 'swe-sql',
        skillName: 'SQL',
        normalizedName: 'sql',
        category: 'Databases & SQL',
        requiredProficiency: 75,
        importance: 'High',
        weight: 4,
        prerequisites: [],
        whyRequired: 'Transactional relational persistence and query tuning.',
      },
      {
        id: 'swe-backend',
        skillName: 'Backend Fundamentals',
        normalizedName: 'backend fundamentals',
        category: 'Backend & APIs',
        requiredProficiency: 75,
        importance: 'High',
        weight: 4,
        prerequisites: ['SQL'],
        whyRequired: 'System architecture, API contracts, and security boundaries.',
      },
      {
        id: 'swe-git',
        skillName: 'Git',
        normalizedName: 'git',
        category: 'Engineering Tools',
        requiredProficiency: 75,
        importance: 'High',
        weight: 3,
        prerequisites: [],
        whyRequired: 'Collaborative branching, merging, and CI workflows.',
      },
      {
        id: 'swe-test',
        skillName: 'Testing & Debugging',
        normalizedName: 'testing & debugging',
        category: 'Engineering Tools',
        requiredProficiency: 70,
        importance: 'Recommended',
        weight: 3,
        prerequisites: [],
        whyRequired: 'Automated verification for maintainable production releases.',
      },
    ],
  },
];

export const SKILL_ASSESSMENTS: SkillAssessment[] = [
  {
    id: 'assess-python',
    title: 'Python Core & Data Structures',
    skillName: 'Python',
    category: 'Programming Languages',
    difficulty: 'Beginner',
    estimatedMinutes: 8,
    description: 'Evaluates variables, loops, functions, lists, dictionaries, and object-oriented Python fundamentals.',
    questions: [
      {
        id: 'py-q1',
        assessmentId: 'assess-python',
        topic: 'Lists & Mutability',
        prompt: 'What is the output of the following Python snippet?',
        codeSnippet: 'a = [1, 2, 3]\nb = a\nb.append(4)\nprint(len(a))',
        options: ['3', '4', 'TypeError', '[1, 2, 3]'],
        correctIndex: 1,
        explanation: 'Lists are mutable and `b = a` binds both names to the same list object, so appending via `b` mutates `a` as well.',
      },
      {
        id: 'py-q2',
        assessmentId: 'assess-python',
        topic: 'Dictionaries',
        prompt: 'Which dictionary method safely retrieves a value without raising KeyError if the key is missing?',
        options: ['dict.find(key)', 'dict.get(key, default)', 'dict[key]', 'dict.pop_safe(key)'],
        correctIndex: 1,
        explanation: '`dict.get(key, default)` returns the default value (or `None`) when the key does not exist instead of raising `KeyError`.',
      },
      {
        id: 'py-q3',
        assessmentId: 'assess-python',
        topic: 'Functions & Scope',
        prompt: 'Why should mutable objects like `[]` be avoided as default function arguments in Python?',
        options: [
          'Python forbids lists inside function definitions',
          'Default values are evaluated once at definition time and shared across calls',
          'It causes syntax errors in Python 3',
          'Lists cannot be iterated inside functions',
        ],
        correctIndex: 1,
        explanation: 'Default argument values are created once when `def` executes, so mutating a default list persists across subsequent calls.',
      },
      {
        id: 'py-q4',
        assessmentId: 'assess-python',
        topic: 'Loops & Comprehensions',
        prompt: 'What does `[x * 2 for x in range(4) if x % 2 == 1]` evaluate to?',
        options: ['[0, 2, 4, 6]', '[2, 6]', '[1, 3]', '[2, 4]'],
        correctIndex: 1,
        explanation: '`range(4)` yields 0, 1, 2, 3. Filtering odd values leaves 1 and 3, which double to `[2, 6]`.',
      },
      {
        id: 'py-q5',
        assessmentId: 'assess-python',
        topic: 'OOP',
        prompt: 'In a Python class method, what does `self` refer to?',
        options: [
          'The parent base class',
          'A global singleton module',
          'The specific instance of the class on which the method was called',
          'A static constant',
        ],
        correctIndex: 2,
        explanation: '`self` receives the calling object instance automatically, letting methods read and update instance attributes.',
      },
    ],
  },
  {
    id: 'assess-ml',
    title: 'Machine Learning & Evaluation',
    skillName: 'Machine Learning',
    category: 'AI & Machine Learning',
    difficulty: 'Intermediate',
    estimatedMinutes: 10,
    description: 'Tests supervised vs unsupervised learning, regression, classification, overfitting, and evaluation metrics.',
    questions: [
      {
        id: 'ml-q1',
        assessmentId: 'assess-ml',
        topic: 'Supervised Learning',
        prompt: 'Predicting a continuous house price from square footage and location is an example of:',
        options: ['Clustering', 'Regression', 'Dimensionality Reduction', 'Association Rule Mining'],
        correctIndex: 1,
        explanation: 'Predicting a continuous numeric target from labeled inputs is a supervised regression problem.',
      },
      {
        id: 'ml-q2',
        assessmentId: 'assess-ml',
        topic: 'Model Evaluation',
        prompt: 'Why is accuracy misleading on a dataset where 99% of transactions are legitimate and 1% are fraud?',
        options: [
          'Accuracy only works for regression',
          'A model predicting "legitimate" every time achieves 99% accuracy while missing all fraud',
          'Fraud datasets cannot be split into train and test sets',
          'Accuracy requires deep neural networks',
        ],
        correctIndex: 1,
        explanation: 'On severely imbalanced classes, Precision, Recall, F1-score, or PR-AUC reflect minority class detection far better than raw accuracy.',
      },
      {
        id: 'ml-q3',
        assessmentId: 'assess-ml',
        topic: 'Data Leakage & Splits',
        prompt: 'When fitting a `StandardScaler`, why must you call `fit` only on the training set and `transform` on the test set?',
        options: [
          'To speed up CPU rendering',
          'To prevent test-set statistics from leaking into training preprocessing',
          'Because `transform` deletes null values',
          'Because Scikit-learn raises an error otherwise',
        ],
        correctIndex: 1,
        explanation: 'Fitting scalers on the combined dataset leaks test distribution statistics into training and produces overly optimistic validation scores.',
      },
      {
        id: 'ml-q4',
        assessmentId: 'assess-ml',
        topic: 'Unsupervised Learning',
        prompt: 'Which algorithm groups unlabeled data points into K clusters based on feature similarity?',
        options: ['Logistic Regression', 'K-Means Clustering', 'Decision Tree Classifier', 'Linear Regression'],
        correctIndex: 1,
        explanation: 'K-Means is an unsupervised clustering algorithm that partitions unlabeled observations into K centroids.',
      },
      {
        id: 'ml-q5',
        assessmentId: 'assess-ml',
        topic: 'Overfitting',
        prompt: 'A model gets 99% training accuracy but 62% validation accuracy. Which condition is most likely occurring?',
        options: ['Underfitting', 'Overfitting (High Variance)', 'Perfect Generalization', 'Zero Bias'],
        correctIndex: 1,
        explanation: 'A large gap between high training performance and low validation performance indicates overfitting to training noise.',
      },
    ],
  },
  {
    id: 'assess-sql',
    title: 'SQL & Relational Querying',
    skillName: 'SQL',
    category: 'Databases & SQL',
    difficulty: 'Beginner',
    estimatedMinutes: 8,
    description: 'Covers joins, filtering, grouping with HAVING, primary/foreign keys, and parameterized queries.',
    questions: [
      {
        id: 'sql-q1',
        assessmentId: 'assess-sql',
        topic: 'JOIN Operations',
        prompt: 'Which join returns all rows from the left table even when there is no matching row in the right table?',
        options: ['INNER JOIN', 'LEFT JOIN', 'CROSS JOIN', 'NATURAL INTERSECT'],
        correctIndex: 1,
        explanation: '`LEFT JOIN` preserves all rows from the left table and fills unmatched right-table columns with `NULL`.',
      },
      {
        id: 'sql-q2',
        assessmentId: 'assess-sql',
        topic: 'GROUP BY & HAVING',
        prompt: 'Which clause filters aggregated groups after `GROUP BY` has run?',
        options: ['WHERE', 'HAVING', 'ORDER BY', 'DISTINCT'],
        correctIndex: 1,
        explanation: '`WHERE` filters individual rows before grouping, whereas `HAVING` filters grouped aggregates (e.g. `HAVING COUNT(*) > 3`).',
      },
      {
        id: 'sql-q3',
        assessmentId: 'assess-sql',
        topic: 'Constraints',
        prompt: 'What is the main purpose of a FOREIGN KEY constraint in PostgreSQL?',
        options: [
          'Encrypt column values automatically',
          'Enforce referential integrity between child rows and parent primary/unique keys',
          'Sort table rows alphabetically',
          'Create a full-text search index',
        ],
        correctIndex: 1,
        explanation: 'Foreign keys ensure child records cannot reference non-existent parent records.',
      },
      {
        id: 'sql-q4',
        assessmentId: 'assess-sql',
        topic: 'Query Security',
        prompt: 'Why should backend endpoints use parameterized queries instead of string concatenation?',
        options: [
          'To reduce JSON payload size',
          'To prevent SQL injection by separating SQL syntax from user-supplied data',
          'To bypass authentication',
          'Because SQL does not support strings',
        ],
        correctIndex: 1,
        explanation: 'Parameterized queries bind user values strictly as literals so input cannot alter the SQL command structure.',
      },
    ],
  },
  {
    id: 'assess-web-react',
    title: 'JavaScript, React & API Integration',
    skillName: 'React',
    category: 'Frontend & UI',
    difficulty: 'Intermediate',
    estimatedMinutes: 9,
    description: 'Assesses React state immutability, hooks, async fetch error handling, and component design.',
    questions: [
      {
        id: 'web-q1',
        assessmentId: 'assess-web-react',
        topic: 'React State',
        prompt: 'Why should React state arrays be updated with `[...items, newItem]` instead of `items.push(newItem)`?',
        options: [
          'JavaScript arrays do not have `.push()`',
          'React detects state changes by reference identity, so mutating in place skips re-renders',
          '`push()` deletes earlier elements',
          'Spread syntax runs on the GPU',
        ],
        correctIndex: 1,
        explanation: 'Creating a new array reference lets React detect the update reliably and keep rendering predictable.',
      },
      {
        id: 'web-q2',
        assessmentId: 'assess-web-react',
        topic: 'List Rendering',
        prompt: 'What is the recommended value for the `key` prop when rendering dynamic lists in React?',
        options: [
          'Math.random() on every render',
          'A stable, unique ID belonging to each item',
          'Always the string "item"',
          'The current timestamp',
        ],
        correctIndex: 1,
        explanation: 'Stable unique IDs let React reconcile inserted, reordered, or removed items without losing component state.',
      },
      {
        id: 'web-q3',
        assessmentId: 'assess-web-react',
        topic: 'Fetch & HTTP Errors',
        prompt: 'True or False: `fetch()` automatically rejects its Promise when the server returns HTTP 404 or 500.',
        options: [
          'True — any 4xx or 5xx status rejects `fetch()`',
          'False — `fetch()` only rejects on network failures, so you must check `response.ok`',
        ],
        correctIndex: 1,
        explanation: '`fetch()` resolves on HTTP error responses like 404 or 500; checking `if (!res.ok)` is required to handle server errors properly.',
      },
      {
        id: 'web-q4',
        assessmentId: 'assess-web-react',
        topic: 'Hooks & Effects',
        prompt: 'What is the purpose of returning a cleanup function from `useEffect`?',
        options: [
          'To clear timers, subscriptions, or abort controllers when the component unmounts or dependencies change',
          'To compile Tailwind CSS classes',
          'To persist data to PostgreSQL automatically',
          'To disable TypeScript checks',
        ],
        correctIndex: 0,
        explanation: 'Cleanup functions prevent memory leaks and stale state updates from abandoned listeners or requests.',
      },
    ],
  },
];

export function normalizeSkillName(raw: string): string {
  const cleaned = raw.trim().toLowerCase().replace(/\s+/g, ' ');
  const aliases: Record<string, string> = {
    py: 'python',
    'python 3': 'python',
    'python basics': 'python',
    js: 'javascript',
    'es6': 'javascript',
    ts: 'typescript',
    reactjs: 'react',
    'react.js': 'react',
    postgres: 'sql',
    postgresql: 'sql',
    mysql: 'sql',
    'sql basics': 'sql',
    ml: 'machine learning',
    'scikit-learn': 'machine learning',
    sklearn: 'machine learning',
    dl: 'deep learning',
    pytorch: 'deep learning',
    tensorflow: 'deep learning',
    pandas: 'data processing',
    numpy: 'data processing',
    stats: 'statistics',
    'probability and statistics': 'statistics',
    math: 'mathematics',
    'linear algebra': 'mathematics',
    html5: 'html',
    css3: 'css',
    tailwind: 'css',
    'tailwind css': 'css',
    rest: 'api integration',
    'rest api': 'api integration',
    'rest apis': 'api integration',
    express: 'backend fundamentals',
    nodejs: 'backend fundamentals',
    'node.js': 'backend fundamentals',
    fastapi: 'backend fundamentals',
    dsa: 'data structures & algorithms',
    algorithms: 'data structures & algorithms',
    matplotlib: 'data visualization',
    recharts: 'data visualization',
    github: 'git',
  };
  return aliases[cleaned] ?? cleaned;
}

export function computeSkillGapReport(
  role: CareerRole,
  studentSkills: StudentSkill[],
  profile?: StudentProfile
): SkillGapReport {
  const combinedSkills = [...studentSkills];

  if (profile) {
    const profileRaw = [...profile.programmingLanguages, ...profile.technicalSkills];
    for (const s of profileRaw) {
      const norm = normalizeSkillName(s);
      if (!combinedSkills.some((existing) => existing.normalizedName === norm)) {
        combinedSkills.push({
          id: `prof-${norm}`,
          name: s.trim(),
          normalizedName: norm,
          category: 'General',
          source: 'profile',
          selfReportedLevel: 55,
          assessedLevel: null,
        });
      }
    }
  }

  let totalWeight = 0;
  let achievedWeighted = 0;

  const items: SkillGapItem[] = role.requiredSkills.map((req) => {
    const match = combinedSkills.find((s) => s.normalizedName === req.normalizedName);
    totalWeight += req.weight;

    if (!match) {
      return {
        skillName: req.skillName,
        category: req.category,
        importance: req.importance,
        requiredProficiency: req.requiredProficiency,
        currentEvidenceScore: 0,
        source: 'none',
        status: 'missing',
        prerequisites: req.prerequisites,
        whyRequired: req.whyRequired,
        recommendation: `Start with foundational ${req.skillName} modules and complete a practical exercise to establish baseline evidence.`,
      };
    }

    // Evidence rule: Resume/Profile claims alone cap at 55 unless practically assessed!
    const effectiveScore =
      match.assessedLevel !== null
        ? match.assessedLevel
        : Math.min(match.selfReportedLevel || 50, 55);

    const ratio = Math.min(1, effectiveScore / req.requiredProficiency);
    achievedWeighted += req.weight * ratio;

    const status =
      effectiveScore >= req.requiredProficiency
        ? 'available'
        : 'needs_practice';

    const recommendation =
      match.assessedLevel === null
        ? `Listed via ${match.source}, but not yet practically assessed. Take a ${req.skillName} assessment or practice task to verify proficiency.`
        : status === 'available'
          ? `Verified at ${effectiveScore}% via practical assessment (meets the ${req.requiredProficiency}% target).`
          : `Assessed at ${effectiveScore}% against a ${req.requiredProficiency}% target. Review weak topics and practice exercises.`;

    return {
      skillName: req.skillName,
      category: req.category,
      importance: req.importance,
      requiredProficiency: req.requiredProficiency,
      currentEvidenceScore: effectiveScore,
      source: match.assessedLevel !== null ? 'assessed' : match.source,
      status,
      prerequisites: req.prerequisites,
      whyRequired: req.whyRequired,
      recommendation,
    };
  });

  const order: Record<SkillGapItem['status'], number> = {
    missing: 0,
    needs_practice: 1,
    available: 2,
  };
  const importanceRank: Record<SkillGapItem['importance'], number> = {
    Critical: 0,
    High: 1,
    Recommended: 2,
  };

  items.sort((a, b) => {
    if (order[a.status] !== order[b.status]) return order[a.status] - order[b.status];
    return importanceRank[a.importance] - importanceRank[b.importance];
  });

  const readinessScore = totalWeight > 0 ? Math.round((achievedWeighted / totalWeight) * 100) : 0;
  const availableCount = items.filter((i) => i.status === 'available').length;
  const needsPracticeCount = items.filter((i) => i.status === 'needs_practice').length;
  const missingCount = items.filter((i) => i.status === 'missing').length;

  const topMissing = items.filter((i) => i.status === 'missing').slice(0, 2).map((i) => i.skillName);
  const topPractice = items.filter((i) => i.status === 'needs_practice').slice(0, 2).map((i) => i.skillName);

  let summaryExplanation = `Your current evidence-weighted readiness for ${role.name} is ${readinessScore}/100 (${availableCount} target skills verified, ${needsPracticeCount} needing practical evidence or practice, ${missingCount} missing).`;
  if (topMissing.length > 0) {
    summaryExplanation += ` Priority gaps to close next: ${topMissing.join(', ')}.`;
  } else if (topPractice.length > 0) {
    summaryExplanation += ` Strengthen practical proof in: ${topPractice.join(', ')}.`;
  } else {
    summaryExplanation += ` You meet current baseline targets across all required skills for this role.`;
  }

  return {
    roleId: role.id,
    roleName: role.name,
    readinessScore,
    availableCount,
    needsPracticeCount,
    missingCount,
    items,
    summaryExplanation,
    generatedAt: new Date().toISOString(),
  };
}

export function buildPersonalizedRoadmap(
  report: SkillGapReport,
  completedTaskIds: string[],
  attempts: AssessmentAttempt[]
): LearningTask[] {
  const weakTopicsBySkill = new Map<string, string[]>();
  for (const attempt of attempts) {
    if (attempt.weakTopics.length > 0) {
      weakTopicsBySkill.set(normalizeSkillName(attempt.skillName), attempt.weakTopics);
    }
  }

  const actionableGaps = report.items.filter((item) => item.status !== 'available');
  const ordered = [...actionableGaps].sort((a, b) => {
    // Skills with no prerequisites come earlier
    if (a.prerequisites.length !== b.prerequisites.length) {
      return a.prerequisites.length - b.prerequisites.length;
    }
    return a.currentEvidenceScore - b.currentEvidenceScore;
  });

  const tasks: LearningTask[] = ordered.map((gap, index) => {
    const taskId = `task-${report.roleId}-${normalizeSkillName(gap.skillName).replace(/\s+/g, '-')}`;
    const resources = LEARNING_RESOURCES.filter(
      (r) => normalizeSkillName(r.skillName) === normalizeSkillName(gap.skillName)
    );
    const stage: LearningTask['stage'] =
      gap.currentEvidenceScore === 0
        ? 'Beginner'
        : gap.requiredProficiency >= 80 && gap.currentEvidenceScore >= 45
          ? 'Advanced'
          : 'Intermediate';

    const priority: LearningTask['priority'] =
      gap.importance === 'Critical'
        ? 'High'
        : gap.importance === 'High'
          ? 'Medium'
          : 'Foundational';

    const weakTopics = weakTopicsBySkill.get(normalizeSkillName(gap.skillName));
    const reasonSuggested = weakTopics && weakTopics.length > 0
      ? `Adjusted from recent assessment weak topics: ${weakTopics.join(', ')}.`
      : gap.status === 'missing'
        ? `Missing required ${gap.importance.toLowerCase()} skill for ${report.roleName}.`
        : `Currently at ${gap.currentEvidenceScore}% vs ${gap.requiredProficiency}% target; practical verification needed.`;

    const estimatedHours = resources.reduce((acc, r) => acc + r.estimatedHours, 0) || 8;

    return {
      id: taskId,
      stepNumber: index + 1,
      skillName: gap.skillName,
      topicTitle:
        gap.status === 'missing'
          ? `${gap.skillName} Foundations & Core Concepts`
          : `${gap.skillName} Applied Practice & Verification`,
      objective: gap.whyRequired,
      stage,
      priority,
      estimatedHours,
      practiceTask:
        weakTopics && weakTopics.length > 0
          ? `Complete focused drills on ${weakTopics.join(' & ')} and retake the ${gap.skillName} assessment.`
          : `Build a small hands-on exercise using ${gap.skillName} and pass the topic skill assessment above ${gap.requiredProficiency}%.`,
      resources,
      completed: completedTaskIds.includes(taskId),
      reasonSuggested,
    };
  });

  // Always include a capstone project step at the end
  const capstoneId = `task-${report.roleId}-capstone`;
  tasks.push({
    id: capstoneId,
    stepNumber: tasks.length + 1,
    skillName: report.roleName,
    topicTitle: `Build an End-to-End ${report.roleName} Portfolio Project`,
    objective: 'Synthesize your verified skills into a documented, GitHub-hosted project you can walk through in interviews.',
    stage: 'Advanced',
    priority: 'High',
    estimatedHours: 15,
    practiceTask: `Create a repository demonstrating at least 4 core skills from the ${report.roleName} competency matrix with a clean README.`,
    resources: LEARNING_RESOURCES.filter((r) => r.skillName === 'Git'),
    completed: completedTaskIds.includes(capstoneId),
    reasonSuggested: 'Applies your roadmap learning in a real-world artifact.',
  });

  return tasks;
}
