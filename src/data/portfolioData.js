export const profile = {
  name: 'Tamanna Suthar',
  title: 'Aspiring Software Developer.',
  kicker: 'SOFTWARE DEVELOPER | FULL-STACK DEVELOPMENT',
  hero_headline: 'Aspiring Software Developer.',
  hero_bio:
    "I'm passionate about building modern web applications and exploring full-stack development. I work with technologies like HTML, CSS, JavaScript, Node.js and React, while expanding my knowledge of the MERN Stack to develop practical and user-friendly software solutions.",
  about_kicker: 'ABOUT ME',
  about_title: 'Hello!',
  about_bio_p1:
    "I'm a BSc IT student passionate about software development and building modern web applications. I have a foundation in frontend and backend technologies and am currently expanding my expertise in full-stack development with the MERN Stack — MongoDB, Express.js, React.js, and Node.js.",
  about_bio_p2:
    'Through academic and personal projects, I have gained practical exposure to web application development, backend functionality, database management, and API integration. I enjoy creating responsive applications, writing structured code, and turning ideas into functional software solutions.',
  about_script_quote: 'Learning, building, and improving one project at a time.',
  strengths: [
    'Curious Learner & Tech Enthusiast',
    'Hands-on Project Experience',
    'Teamwork & Communication',
    'Attention to Detail',
    'Open to Feedback & Improvement',
  ],
  email: 'tamannasuthar23@gmail.com',
  location: 'Ahmedabad | Gujarat',
  linkedin_url: 'https://www.linkedin.com/in/tamanna-suthar-6917a9423',
  github_url: 'https://github.com/tamannasuthar23',
  resume_url: '/files/Tamanna_Suthar_Resume.pdf',
  profile_image: '/images/tamanna_profile.png',
  about_image: '/images/workspace_about.jpg',
};

export const services = [
  {
    id: 7,
    title: 'Frontend Development',
    description:
      'Creating responsive and user-friendly web interfaces using HTML, CSS, and JavaScript.',
  },
  {
    id: 8,
    title: 'Backend Development',
    description:
      'Learning to develop server-side applications, handle business logic, and build backend functionality using Python and Django.',
  },
  {
    id: 9,
    title: 'Database Management',
    description:
      'Working with SQL and MongoDB to understand data organization, storage, and database operations.',
  },
  {
    id: 10,
    title: 'Full-Stack Web Development',
    description:
      'Exploring how frontend, backend, and databases work together to build complete web applications.',
  },
  {
    id: 11,
    title: 'Problem Solving',
    description:
      'Improving logical thinking, debugging issues, and developing practical solutions through coding exercises and project work.',
  },
];

export const experiences = [
  {
    id: 9,
    title: 'Full-Stack Development Intern',
    organization: 'Saiket Systems',
    exp_type: 'internship',
    period: 'September 2026 – October 2026',
    location: 'Remote',
    description:
      'Worked on practical full-stack development tasks involving responsive user interfaces, JavaScript interactions, and REST API integration. Gained exposure to modern development workflows and server-side application concepts.',
    technologies: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'Node.js',
      'Express.js',
      'React',
      'RESTful APIs',
      'Postman',
    ],
    github_url: '',
    live_url: '',
  },
  {
    id: 10,
    title: 'ShopTrack – Inventory Management System',
    organization: 'Academic Project',
    exp_type: 'project',
    period: 'Academic Project',
    location: '',
    description:
      'A full-stack inventory management application designed to manage products, stock levels, sales, purchases, and supplier records. Developed using Django with a structured database to understand real-world inventory workflows and backend operations.',
    technologies: ['Python', 'Django', 'HTML5', 'CSS3', 'JavaScript', 'PostgreSQL'],
    github_url: 'https://github.com/tamannasuthar23/Inventory_Management_System',
    live_url: 'https://inventory-management-system-g167.onrender.com/',
  },
  {
    id: 11,
    title: 'AI Video Studio – AI-Native Video Creation & Editing Platform',
    organization: 'Personal Project',
    exp_type: 'project',
    period: 'In Development',
    location: '',
    description:
      'Exploring the development of an AI-powered video editing platform that aims to convert natural language instructions into editable video timeline operations. The project focuses on understanding AI integration, video processing, automated captions, scene detection, and multi-track editing workflows.',
    technologies: [
      'React',
      'TypeScript',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Redis',
      'BullMQ',
      'FFmpeg',
      'AI APIs',
    ],
    github_url: '',
    live_url: '',
  },
  {
    id: 12,
    title: 'Bachelor of Science in Information Technology (BSc IT)',
    organization: 'Centre for Professional Courses • Gujarat University',
    exp_type: 'education',
    period: '2024 – Present',
    location: '',
    description:
      'Currently pursuing BSc IT with a focus on software development, programming, database management, web technologies, and operating systems. Continuously strengthening technical knowledge through academic learning and practical projects.',
    technologies: [
      'Python',
      'Java',
      'JavaScript',
      'SQL',
      'MongoDB',
      'Web Technologies',
      'Software Engineering',
      'Database Management',
    ],
    github_url: '',
    live_url: '',
  },
];

export const skillCategories = [
  {
    id: 11,
    name: 'Programming Languages',
    skills: [
      { id: 34, name: 'Python', proficiency: 70 },
      { id: 35, name: 'JavaScript', proficiency: 75 },
      { id: 36, name: 'TypeScript', proficiency: 60 },
    ],
  },
  {
    id: 12,
    name: 'Frontend Development',
    skills: [
      { id: 37, name: 'HTML5', proficiency: 80 },
      { id: 38, name: 'CSS3', proficiency: 70 },
      { id: 39, name: 'React', proficiency: 49 },
    ],
  },
  {
    id: 13,
    name: 'Backend Development',
    skills: [
      { id: 40, name: 'Django', proficiency: 75 },
      { id: 41, name: 'Node.js', proficiency: 80 },
      { id: 42, name: 'Express.js', proficiency: 80 },
    ],
  },
  {
    id: 14,
    name: 'Database Management',
    skills: [
      { id: 43, name: 'SQL', proficiency: 75 },
      { id: 44, name: 'MongoDB', proficiency: 80 },
    ],
  },
  {
    id: 15,
    name: 'Developer Tools & Workflow',
    skills: [
      { id: 45, name: 'Git', proficiency: 75 },
      { id: 46, name: 'GitHub', proficiency: 75 },
      { id: 47, name: 'Postman', proficiency: 80 },
      { id: 48, name: 'VS Code', proficiency: 85 },
    ],
  },
];

export const engineeringPractices = [
  'Writing Clean & Readable Code',
  'Responsive Web Development',
  'REST API Integration',
  'Database Design & Management',
  'Git & GitHub',
  'Debugging & Troubleshooting',
  'Team Collaboration',
  'Continuous Learning',
];

export const certificates = [
  {
    id: 1,
    title: 'Full Stack Development Internship',
    issuer: 'SaiKet Systems',
    issue_date: 'Oct 2026',
    credential_type: 'Internship Completion',
    description:
      'Completed a one-month Full Stack Development internship (Intern ID: SKS/A2/C165905), building practical frontend and backend web features with strong attention to detail.',
    image: '/images/certificates/saiket_internship.jpg',
  },
  {
    id: 2,
    title: 'JavaScript Course: Unlocking the Power of JavaScript',
    issuer: 'Scaler Topics',
    issue_date: 'Aug 2026',
    credential_type: 'Certificate of Excellence',
    description:
      'Earned a Certificate of Excellence after completing 70 video tutorials, 9 structured modules, and 8 hands-on coding challenges in modern JavaScript.',
    image: '/images/certificates/scaler_javascript.jpg',
  },
  {
    id: 3,
    title: 'Understanding Prompt Engineering',
    issuer: 'DataCamp',
    issue_date: 'Aug 2026',
    credential_type: 'Statement of Accomplishment',
    description:
      'Learned foundational prompt engineering techniques (#49,602,563) for designing clear, structured prompts and guiding large language models effectively.',
    image: '/images/certificates/datacamp_prompt_engineering.jpg',
  },
  {
    id: 4,
    title: 'Gemini in Action: Building Agentic AI Agents with MCP',
    issuer: 'Gujarat University (GUCPC) & Google Student Ambassador',
    issue_date: 'Sept 2025',
    credential_type: 'Certificate of Participation',
    description:
      'Participated in a technical seminar exploring agentic AI workflows with Gemini and the Model Context Protocol (MCP) for tool-connected AI applications.',
    image: '/images/certificates/gucpc_gemini_mcp.jpg',
  },
  {
    id: 5,
    title: 'Gen-AI & Prompt Engineering Bootcamp',
    issuer: 'Adani Institute of Digital Technology Management (AIDTM)',
    issue_date: 'Sept 2026',
    credential_type: 'Certificate of Participation',
    description:
      'Completed a 1-day on-campus bootcamp covering generative AI fundamentals, practical workflows, and hands-on prompt engineering.',
    image: '/images/certificates/aidtm_genai_bootcamp.jpg',
  },
];
