// Single source of truth for all portfolio content.
// Kept in sync with Keerthika-A-Java-Developer-Resume.pdf.
export const portfolioData = {
  name: 'Keerthika A',
  role: 'Java Developer',
  location: 'Tirupur, Tamil Nadu',
  email: 'keerthikaananthan1@gmail.com',
  phone: '+91 87782 51642',
  availability: 'Available to join immediately',
  resumeUrl: '/Keerthika_resume.pdf',
  resumeFileName: 'Keerthika-A-Java-Developer-Resume.pdf',

  intro:
    'Software Engineer with a strong foundation in Core Java, Spring Boot, Hibernate (JPA) and SQL, and five months of full-time experience building database-driven applications at a stock-broking firm.',

  // Quick facts shown under the hero.
  facts: [
    { label: 'Experience', value: '5 months full-time', note: 'Flattrade' },
    { label: 'Education', value: 'B.E. Computer Science', note: 'CGPA 8.3' },
    { label: 'Based in', value: 'Tirupur', note: 'Tamil Nadu, India' },
    { label: 'Availability', value: 'Immediate', note: 'Can join right away' },
  ],

  socialLinks: {
    linkedin: 'https://www.linkedin.com/in/a-keerthika/',
    github: 'https://github.com/keerthika-13',
    hackerrank: 'https://www.hackerrank.com/profile/keerthikaananth1',
    leetcode: 'https://leetcode.com/u/keerthi__2005/',
  },

  experience: [
    {
      role: 'Software Engineer Trainee',
      type: 'Full-time internship',
      company: 'Flattrade',
      companyNote: 'Stock-broking firm',
      period: 'Jun 2026 – Oct 2026',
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
      tagline: "Calculates every employee's net payable salary from their CTC and loss of pay.",
      points: [
        "Built a Spring Boot backend with REST APIs that take each employee's CTC and loss of pay (LOP) as input and calculate the net payable salary.",
        'Automated salary calculation for every employee, storing employee and payroll data in PostgreSQL and showing results in a React front end.',
      ],
      // How the system works, step by step (shown as a flow next to the project).
      flow: ['CTC + loss of pay (LOP)', 'Spring Boot REST API', 'Net payable salary', 'Stored in PostgreSQL', 'Shown in React'],
      stack: ['Java', 'Spring Boot', 'React', 'PostgreSQL'],
    },
    {
      id: 'compliance',
      title: 'Client Compliance & Blocking System',
      tagline: 'Automatically blocks restricted and dormant trading clients.',
      points: [
        'Built a system that blocks restricted clients (debarred, MNRL, non-OVD, and those linked to financial crimes) by matching uploaded files against the client database.',
        'Added activation checks that block clients with no trading activity for over 2 years.',
        'Automated the daily upload of trade status, positions, client modification, IPO and SGB files, filtering the data and storing it in PostgreSQL.',
      ],
      flow: ['Daily files uploaded', 'Matched against client database', 'Restricted & inactive clients blocked', 'Stored in PostgreSQL'],
      stack: ['Golang', 'Vue.js', 'PostgreSQL'],
    },
    {
      id: 'courierdesk',
      title: 'CourierDesk',
      tagline: 'Inbound and outbound courier management for the office.',
      points: [
        "Built an internal application to record and track the office's inbound and outbound couriers.",
        'Developed screens and REST APIs to create and update courier entries and view courier history.',
      ],
      flow: ['Vue.js screens', 'REST APIs', 'Courier entries in PostgreSQL', 'Courier history'],
      stack: ['Golang', 'Vue.js', 'PostgreSQL'],
    },
  ],

  skills: [
    { category: 'Languages', items: ['Java', 'SQL', 'Golang', 'JavaScript'] },
    {
      category: 'Core Java',
      items: ['Collections Framework', 'Java 8 (Streams, Lambdas)', 'Exception Handling', 'File Handling'],
    },
    { category: 'Backend', items: ['Spring Boot', 'REST APIs', 'JDBC', 'Hibernate (JPA)'] },
    { category: 'Databases', items: ['PostgreSQL', 'MySQL'] },
    { category: 'Frontend', items: ['React', 'Vue.js', 'HTML', 'CSS'] },
    { category: 'Tools', items: ['Git', 'GitHub', 'Postman', 'IntelliJ IDEA', 'VS Code'] },
    { category: 'Concepts', items: ['Object-Oriented Programming', 'Data Structures & Algorithms'] },
  ],

  education: [
    {
      degree: 'B.E. Computer Science and Engineering',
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
      issuer: 'Besant Technologies',
      detail: '3-month course covering Java, OOP, SQL, file handling, exception handling and backend fundamentals.',
    },
    {
      title: 'HackerRank Verified Certificates',
      issuer: 'HackerRank',
      detail: 'Java (Basic), SQL (Basic) and Python (Basic).',
      link: 'https://www.hackerrank.com/profile/keerthikaananth1',
      linkLabel: 'View profile',
    },
  ],
};
