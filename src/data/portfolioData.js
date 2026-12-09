// Single source of truth for all portfolio content.
// Kept in sync with Keerthika-A-Java-Developer-Resume.pdf.
export const portfolioData = {
  name: 'Keerthika A',
  initials: 'KA',
  role: 'Java Developer',
  location: 'Tirupur, Tamil Nadu',
  email: 'keerthikaananthan1@gmail.com',
  phone: '+91 87782 51642',
  availability: 'Available to join immediately',
  resumeUrl: '/Keerthika_resume.pdf',
  resumeFileName: 'Keerthika-A-Java-Developer-Resume.pdf',

  intro:
    'Software Engineer with a strong foundation in Core Java, Spring Boot, Hibernate (JPA) and SQL, and five months of full-time experience building database-driven applications at a stock-broking firm.',

  // Phrases from the summary that get emphasised in the About section.
  summaryHighlights: [
    'Core Java, Spring Boot, Hibernate (JPA) and SQL',
    'five months of full-time industry experience',
    'REST APIs',
    'bulk file uploads',
    'PostgreSQL and MySQL',
    'join immediately',
  ],

  summary: [
    "I'm a Software Engineer with a strong foundation in Core Java, Spring Boot, Hibernate (JPA) and SQL, and five months of full-time industry experience building database-driven applications at a stock-broking firm.",
    "I'm experienced in designing and testing REST APIs, processing bulk file uploads with validation, and working with PostgreSQL and MySQL. I'm looking for a Java Developer role where I can build reliable, scalable backend services, and I can join immediately.",
  ],

  socialLinks: {
    linkedin: 'https://www.linkedin.com/in/a-keerthika/',
    github: 'https://github.com/keerthika-13',
    hackerrank: 'https://www.hackerrank.com/profile/keerthikaananth1',
    leetcode: 'https://leetcode.com/u/keerthi__2005/',
  },

  stats: [
    { value: '5', unit: 'months', label: 'Full-time industry experience' },
    { value: '3', unit: 'projects', label: 'Database-driven apps built' },
    { value: '8.3', unit: 'CGPA', label: 'B.E. Computer Science' },
    { value: '3', unit: 'certificates', label: 'HackerRank verified' },
  ],

  focusAreas: [
    {
      key: 'api',
      stage: 'Request',
      title: 'REST APIs',
      text: 'Designing, building and testing REST APIs with Spring Boot and Golang, verified end to end in Postman.',
    },
    {
      key: 'files',
      stage: 'Process',
      title: 'Bulk file processing',
      text: 'Upload flows that validate, filter and store large daily data files so downstream systems stay accurate.',
    },
    {
      key: 'data',
      stage: 'Persist',
      title: 'Database-driven features',
      text: 'Modelling data and building features on PostgreSQL and MySQL using Hibernate (JPA) and JDBC.',
    },
  ],

  experience: [
    {
      role: 'Software Engineer Trainee',
      type: 'Full-Time Internship',
      company: 'Flattrade',
      companyNote: 'Stock-broking firm',
      period: 'Jun 2026 – Oct 2026',
      duration: '5 months',
      points: [
        'Built and tested REST APIs for internal business applications used in daily operations, using Golang and PostgreSQL with Vue.js front ends.',
        'Designed database-driven features and built bulk file upload flows with input validation and storage.',
        'Tested APIs with Postman, managed code with Git, and worked with the team to debug issues and improve reliability.',
      ],
      stack: ['Golang', 'PostgreSQL', 'Vue.js', 'Postman', 'Git'],
    },
  ],

  projects: [
    {
      id: 'payroll',
      title: 'Payroll Calculation System',
      category: 'Backend · Payroll automation',
      tagline: "Calculates every employee's net payable salary from their CTC and loss of pay.",
      points: [
        "Built a Spring Boot backend with REST APIs that take each employee's CTC and loss of pay (LOP) as input and calculate the net payable salary.",
        'Automated salary calculation for every employee, storing employee and payroll data in PostgreSQL and showing results in a React front end.',
      ],
      stack: ['Java', 'Spring Boot', 'React', 'PostgreSQL'],
    },
    {
      id: 'compliance',
      title: 'Client Compliance & Blocking System',
      category: 'Backend · Compliance automation',
      tagline: 'Automatically blocks restricted and dormant trading clients.',
      points: [
        'Built a system that blocks restricted clients (debarred, MNRL, non-OVD, and those linked to financial crimes) by matching uploaded files against the client database.',
        'Added activation checks that block clients with no trading activity for over 2 years.',
        'Automated the daily upload of trade status, positions, client modification, IPO and SGB files, filtering the data and storing it in PostgreSQL.',
      ],
      stack: ['Golang', 'Vue.js', 'PostgreSQL'],
    },
    {
      id: 'courierdesk',
      title: 'CourierDesk',
      category: 'Internal tool · Operations',
      tagline: "Inbound and outbound courier management for the office.",
      points: [
        "Built an internal application to record and track the office's inbound and outbound couriers.",
        'Developed screens and REST APIs to create and update courier entries and view courier history.',
      ],
      stack: ['Golang', 'Vue.js', 'PostgreSQL'],
    },
  ],

  // `note` = where/how the skill was used (from the resume) — shown as code comments in the Skills explorer.
  skills: [
    {
      category: 'Core Java',
      file: 'CoreJava',
      blurb: 'The foundation everything else is built on',
      items: [
        { name: 'Collections Framework', note: 'Lists, sets, maps & queues' },
        { name: 'Java 8 Streams & Lambdas', note: 'Functional-style data processing' },
        { name: 'Exception Handling', note: 'Predictable, recoverable error paths' },
        { name: 'File Handling', note: 'Reading, parsing & writing files' },
      ],
    },
    {
      category: 'Languages',
      file: 'Languages',
      blurb: 'What I write day to day',
      items: [
        { name: 'Java', note: 'Payroll Calculation System' },
        { name: 'SQL', note: 'PostgreSQL & MySQL' },
        { name: 'Golang', note: 'REST APIs at Flattrade' },
        { name: 'JavaScript', note: 'Front-end logic' },
      ],
    },
    {
      category: 'Backend',
      file: 'Backend',
      blurb: 'Services, APIs and data access',
      items: [
        { name: 'Spring Boot', note: 'Payroll REST APIs' },
        { name: 'REST APIs', note: 'Designed, built & tested' },
        { name: 'JDBC', note: 'Direct database access' },
        { name: 'Hibernate (JPA)', note: 'ORM & entity mapping' },
      ],
    },
    {
      category: 'Databases',
      file: 'Databases',
      blurb: 'Where the data lives',
      items: [
        { name: 'PostgreSQL', note: 'Used in all three projects' },
        { name: 'MySQL', note: 'Relational modelling & queries' },
      ],
    },
    {
      category: 'Frontend',
      file: 'Frontend',
      blurb: 'Enough UI to ship features end to end',
      items: [
        { name: 'React', note: 'Payroll System front end' },
        { name: 'Vue.js', note: 'Internal apps at Flattrade' },
        { name: 'HTML', note: 'Semantic markup' },
        { name: 'CSS', note: 'Layout & styling' },
      ],
    },
    {
      category: 'Tools',
      file: 'Tools',
      blurb: 'Everyday workflow',
      items: [
        { name: 'Git', note: 'Version control' },
        { name: 'GitHub', note: 'Code hosting & collaboration' },
        { name: 'Postman', note: 'API testing' },
        { name: 'IntelliJ IDEA', note: 'Java development' },
        { name: 'VS Code', note: 'Everything else' },
      ],
    },
    {
      category: 'Core Concepts',
      file: 'Concepts',
      blurb: 'The fundamentals underneath',
      items: [
        { name: 'Object-Oriented Programming', note: 'Encapsulation, inheritance, polymorphism' },
        { name: 'Data Structures & Algorithms', note: 'Practised on LeetCode & HackerRank' },
      ],
    },
  ],

  education: [
    {
      degree: 'Bachelor of Engineering (B.E.)',
      field: 'Computer Science and Engineering',
      institution: 'Erode Sengunthar Engineering College, Erode',
      period: '2021 – 2025',
      score: 'CGPA 8.3',
    },
    {
      degree: 'Higher Secondary Certificate (HSC)',
      institution: 'PMGHSS, Tirupur',
      period: '2020 – 2021',
      score: '84.4%',
    },
    {
      degree: 'Secondary School Leaving Certificate (SSLC)',
      institution: 'Government High School, Mudhalipalayam, Tirupur',
      period: '2018 – 2019',
      score: '86%',
    },
  ],

  certifications: [
    {
      title: 'Java Development',
      meta: '3-month course',
      duration: '3 months',
      issuer: 'Besant Technologies',
      description:
        'Covered Java programming, OOP, SQL, file handling, exception handling and backend development fundamentals.',
      topics: ['Java', 'OOP', 'SQL', 'File handling', 'Exception handling', 'Backend fundamentals'],
    },
    {
      title: 'HackerRank Verified Certificates',
      issuer: 'HackerRank',
      badges: [
        { name: 'Java', level: 'Basic' },
        { name: 'SQL', level: 'Basic' },
        { name: 'Python', level: 'Basic' },
      ],
      link: 'https://www.hackerrank.com/profile/keerthikaananth1',
      linkLabel: 'View profile',
    },
  ],
};
