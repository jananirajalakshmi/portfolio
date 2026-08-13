// All content below is extracted directly from Janani T's resume.
// Fields with no resume source use clearly marked placeholders (YOUR_...).

export const profile = {
  name: 'Janani T',
  headline: 'Software Engineer · Python Developer · Graduate Engineer Trainee',
  location: 'Pallikaranai, Chennai - 600100',
  email: 'janajanani113@gmail.com',
  phone: '+91-8220618148',
  linkedin: 'https://www.linkedin.com/in/janani-t-jana-b01104279',
  github: 'https://github.com/jananirajalakshmi',
  resumeUrl: '/Resume.pdf',
  summary:
    'Computer Science Engineering graduate (2026, CGPA 8.3) seeking an entry-level opportunity as a Software Engineer, Python Developer, or Graduate Engineer Trainee. Strong fundamentals in programming, data structures, and web development, backed by hands-on project and internship experience.',
  about:
    "I'm a Computer Science Engineering graduate from Jerusalem College of Engineering, Chennai, with a CGPA of 8.3. My work spans Python and computer vision — including a real-time crowd and vehicle monitoring system built with YOLOv8 and OpenCV — as well as full-stack web development with React, Node.js, and MySQL. Through two internships and three independent projects, I've built REST APIs, optimized databases, and shipped interactive applications end to end. I'm looking to contribute to a team building real software and to keep growing within a global delivery environment.",
  openToOpportunities: true,
}

export const skills = [
  {
    category: 'Programming Languages',
    items: ['Python', 'JavaScript'],
  },
  {
    category: 'Web Development',
    items: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Node.js', 'Streamlit'],
  },
  {
    category: 'Databases',
    items: ['MySQL'],
  },
  {
    category: 'Computer Vision / AI',
    items: ['OpenCV', 'YOLOv8', 'Dlib'],
  },
  {
    category: 'Core Concepts',
    items: [
      'OOP',
      'Data Structures & Algorithms',
      'REST APIs',
      'Exception Handling',
      'File Handling',
      'SDLC',
    ],
  },
  {
    category: 'Tools',
    items: ['Git', 'GitHub', 'VS Code', 'MS Office'],
  },
  {
    category: 'Soft Skills',
    items: [
      'Communication',
      'Team Collaboration',
      'Adaptability',
      'Quick Learner',
      'Time Management',
      'Problem Solving',
    ],
  },
]

export const experience = [
  {
    company: 'Viskamnix Technologies Pvt Ltd',
    role: 'Full Stack Web Development Intern',
    duration: 'Dec 2025 – Mar 2026',
    points: [
      'Developed two full-stack web applications (E-commerce and Lost & Found) using React, Node.js, and MySQL.',
      'Built secure REST APIs and optimized database performance for both applications.',
    ],
    technologies: ['React', 'Node.js', 'MySQL', 'REST APIs'],
  },
  {
    company: 'Besant Technologies Pvt Ltd',
    role: 'Python Development Intern',
    duration: 'May – Jun 2024',
    points: [
      'Developed modular Python applications using Core Python and OOP concepts.',
      'Implemented effective file handling and exception handling for robust application logic.',
    ],
    technologies: ['Python', 'OOP', 'File Handling', 'Exception Handling'],
  },
]

export const projects = [
  {
    name: 'YatriCare+',
    subtitle: 'Real-Time Crowd & Vehicle Detection and Monitoring System',
    date: 'March 2026',
    type: 'Final Year Project',
    description:
      'Built a Python and OpenCV-based detection model to identify and count people and vehicles in real time using YOLOv8, generating heatmaps and density graphs with automated alert triggers. Deployed as an interactive Streamlit web application for live detection, monitoring, and visualization of crowd behavior analytics.',
    technologies: ['Python', 'OpenCV', 'YOLOv8', 'Streamlit', 'NumPy', 'Pandas', 'Matplotlib'],
    github: '',
    demo: 'YOUR_PROJECT_URL',
    featured: true,
  },
  {
    name: 'Lost and Found',
    subtitle: 'Full Stack Web Application',
    date: 'March 2026',
    type: 'Project',
    description:
      'Developed a full-stack Lost & Found management platform using React, Node.js, and MySQL. Designed secure REST APIs and optimized database queries for fast item search and management, with a responsive UI for reporting and tracking.',
    technologies: ['React', 'Node.js', 'MySQL', 'REST APIs'],
    github: 'https://github.com/jananirajalakshmi',
    demo: 'YOUR_PROJECT_URL',
    featured: true,
  },
  {
    name: 'Gaze-Controlled Virtual Keyboard',
    subtitle: 'Real-time eye tracking for keystroke simulation',
    date: 'April 2025',
    type: 'Mini Project',
    description:
      'Built a gaze-controlled virtual keyboard using Python, OpenCV, and Dlib with real-time eye tracking and blink detection for keystroke simulation.',
    technologies: ['Python', 'OpenCV', 'Dlib'],
    github: 'https://github.com/jananirajalakshmi',
    demo: 'YOUR_PROJECT_URL',
    featured: false,
  },
]

export const certifications = [
  { name: 'Artificial Intelligence Fundamentals', org: 'IBM SkillsBuild', link: null },
  { name: 'Python Programming', org: 'CodSoft', link: null },
  { name: 'Full Stack Web Development', org: 'Octanet Solutions Pvt Ltd', link: null },
  { name: 'HTML & CSS', org: 'Infosys Springboard', link: null },
  { name: 'Artificial Intelligence for All', org: 'Infosys Springboard', link: null },
  { name: 'Generative AI for Data Analytics', org: 'Udemy', link: null },
]

export const education = [
  {
    degree: 'B.E. Computer Science Engineering',
    school: 'Jerusalem College of Engineering',
    duration: '2022 – 2026',
    detail: 'CGPA: 8.3/10',
  },
  {
    degree: 'HSC',
    school: "St Antony's Mat Hr Sec School",
    duration: '2021 – 2022',
    detail: '77.3%',
  },
  {
    degree: 'SSLC',
    school: "St Antony's Mat Hr Sec School",
    duration: '2019 – 2020',
    detail: '89.2%',
  },
]

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Education', href: '#education' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
]
