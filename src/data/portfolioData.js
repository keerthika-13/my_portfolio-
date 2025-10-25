export const portfolioData = {
  name: "Keerthika A",
  role: "Full Stack Developer",
  location: "Tirupur, Tamil Nadu, India",
  email: "keerthikaananthan1@gmail.com",
  phone: "+91 87782-51642",
  profileImage: require("../assets/image/keerthika A.jpg"),
  summary: "Enthusiastic and detail-oriented Full Stack Developer with hands-on experience in building responsive and dynamic web applications using HTML, CSS, JavaScript, React, Spring Boot, and MySQL. Adept at designing intuitive front-end interfaces and developing efficient, secure back-end services. Passionate about modern web development practices, continuous learning, and contributing to innovative, growth-driven development teams.",
  
  socialLinks: {
    github: "https://github.com/keerthika-a-13",
    linkedin: "https://linkedin.com/in/a-keerthika",
    portfolio: "https://kannan-24.netlify.app/"
  },

  theme: {
    default: "light",
    modes: {
      light: {
        background: "#f9fafb",
        text: "#111827",
        primary: "#2563eb",
        secondary: "#475569",
        card: "#ffffff",
        border: "#e5e7eb"
      },
      dark: {
        background: "#0f172a",
        text: "#f1f5f9",
        primary: "#60a5fa",
        secondary: "#94a3b8",
        card: "#1e293b",
        border: "#334155"
      }
    }
  },
  
  education: [
    {
      degree: "Bachelor of Engineering (B.E.) – Computer Science and Engineering",
      institution: "Erode Sengunthar Engineering College, Tamil Nadu",
      year: "2021 – 2025",
      grade: "CGPA: 8.3"
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      institution: "PMGHSS, Tirupur",
      year: "2020 – 2021"
    },
    {
      degree: "Secondary School Leaving Certificate (SSLC)",
      institution: "Government High School, Mudhalipalayam, Tirupur",
      year: "2018 – 2019"
    }
  ],
  
  skills: [
    { name: "Java", category: "Languages" },
    { name: "Python", category: "Languages" },
    { name: "C", category: "Languages" },
    { name: "HTML", category: "Frontend" },
    { name: "CSS", category: "Frontend" },
    { name: "JavaScript", category: "Frontend" },
    { name: "React", category: "Frontend" },
    { name: "Spring Boot", category: "Backend" },
    { name: "Hibernate", category: "Backend" },
    { name: "MySQL", category: "Database" },
    { name: "Visual Studio Code", category: "Tools" },
    { name: "IntelliJ IDEA", category: "Tools" },
    { name: "GitHub", category: "Tools" }
  ],
  
  projects: [
    {
      title: "IoT-based Alcohol Detection & Vehicle Speed Limit System",
      technologies: ["MQ-3 Sensor", "NodeMCU (ESP8266)", "ThingSpeak", "Blynk", "Embedded C"],
      description: "IoT solution to detect alcohol levels and drowsiness in drivers. It automatically reduces speed and alerts family members, enhancing road safety through real-time monitoring.",
      features: [
        "Real-time alert notifications",
        "Automatic vehicle control",
        "Cloud data integration"
      ]
    },
    {
      title: "BookHub – Book Exchanging Website",
      technologies: ["Spring Boot", "HTML", "CSS", "JavaScript", "MySQL", "REST APIs"],
      description: "Full-stack web application enabling users to donate, rent, and exchange books with integrated payment and delivery workflows.",
      features: [
        "User authentication & profiles",
        "Book listing & condition tracking",
        "Secure payment gateway integration"
      ]
    }
  ],
  
  certifications: [
    {
      title: "Basics of Python",
      issuer: "Infosys Springboard",
      description: "Successfully completed a foundational Python programming course through Infosys Springboard."
    },
    {
      title: "Foundation of Cloud Computing & IoT with Machine Learning",
      issuer: "NPTEL",
      description: "Achieved Elite Certificate for completing a course on Cloud Computing, IoT, and ML fundamentals, focusing on service models, IoT architecture, and ML integration in intelligent systems."
    }
  ],
  
  achievements: [
    {
      title: "4th Place – Hackathon",
      organization: "Vivekananda College of Engineering",
      description: "Developed a micro-irrigation system using IoT, demonstrating innovative problem-solving and teamwork."
    },
    {
      title: "Volunteering Recognition",
      organization: "Talent Quest for India",
      description: "Received recognition for leadership and organizational skills as a volunteer."
    }
  ]
};
