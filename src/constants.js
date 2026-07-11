// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import nextjsLogo from './assets/tech_logo/nextjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import mcLogo from './assets/tech_logo/mc.png';
import figmaLogo from './assets/tech_logo/figma.png';
import netlifyLogo from './assets/tech_logo/netlify.png';
import vercelLogo from './assets/tech_logo/vercel.png';
import postgreLogo from './assets/tech_logo/postgre.png';

// CP Platform Logos
import codeforcesLogo from './assets/tech_logo/codeforces.png';
import leetcodeLogo from './assets/tech_logo/leetcode.png';
import codechefLogo from './assets/tech_logo/codechef.png';

// Experience Section Logo's
import gloryLogo from './assets/company_logo/glory_logo.png';

// Education Section Logo's
import pictLogo from './assets/education_logo/pict.png';
import creativeLogo from './assets/education_logo/creative.png';
import ravishankarLogo from './assets/education_logo/ravishankar.png';

// Project Section Logo's
import imagesearchLogo from './assets/work_logo/image_search.png';
import removebgLogo from './assets/work_logo/remove_bg.png';
import codedeckLogo from './assets/work_logo/codedeck.png';
import withmeLogo from './assets/work_logo/withme.png';

export const SkillsInfo = [
  {
    title: 'Programming Languages',
    skills: [
      { name: 'C++', logo: cppLogo },
      { name: 'Java', logo: javaLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'Python', logo: pythonLogo },
    ],
  },
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'React.js', logo: reactjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      { name: 'DaisyUI', logo: cssLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node.js', logo: nodejsLogo },
      { name: 'Express.js', logo: expressjsLogo },
    ],
  },
  {
    title: 'Database',
    skills: [
      { name: 'MongoDB', logo: mongodbLogo },
      { name: 'MySQL', logo: mysqlLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
    ],
  },
  {
    title: 'AI/ML',
    skills: [
      { name: 'Prompt Engineering', logo: pythonLogo },
      { name: 'OCR', logo: pythonLogo },
      { name: 'NLP', logo: pythonLogo },
      { name: 'Gemini API', logo: javascriptLogo },
      { name: 'OpenAI API', logo: javascriptLogo },
    ],
  },
];

  export const experiences = [
    {
      id: 0,
      img: gloryLogo,
      role: "Backend Development and Backend Operations",
      company: "Glory Quick IT Solutions",
      date: "Present",
      desc: "Handling Backend Development and Backend Operations.",
      skills: [
        "Node.js",
        "Express.js",
        "MongoDB",
        "Backend Operations",
      ],
    },
  ];
  
  export const education = [
    {
      id: 0,
      img: pictLogo,
      degree: "Pune Institute of Computer Technology (PICT), Pune",
      date: "2023 - 2027 ",
      grade: "9.62 CGPA",
      desc: "I am currently pursuing Bachelor of Engineering in Computer Engineering from Pune Institute of Computer Technology (PICT), Pune. Secured 99.50%ile in MHT-CET and 97.15%ile in JEE Mains.",
    },
    {
      id: 1,
      img: creativeLogo,
      school: "Creative International & Junior College, Baramati",
      date: "2021 - 2023",
      grade: "81%",
      desc:"I completed my class 12 education.",
      degree: "Class XII",
    },
    {
      id: 2,
      img: ravishankarLogo,
      school: "Shri Ravishankar Vidyamandir, Karjat",
      date: "2019 - 2021",
      grade: "97.80%",
      desc: "I completed my class 10 education.",      
      degree: "Class X",
    },
  ];
  
// Projects Section
export const projects = [
  {
    id: 0,
    title: "Civic Connect",
    description:
      "A robust, full-stack application built on a microservices architecture and containerized with Docker, designed for scalability and high performance.",
    image: codedeckLogo,
    tags: ["Microservices", "Docker", "Node.js", "React.js", "Express.js", "MongoDB"],
    github: "https://github.com/pushkar3872",
    webapp: "#",
  },
  {
    id: 1,
    title: "Senior-Junior Connect Platform",
    description:
      "A MERN-stack platform that connects seniors, juniors, classmates, and alumni through real-time communication and networking features.",
    image: withmeLogo,
    tags: ["MongoDB", "Express.js", "React.js", "Node.js", "Socket.io", "Tailwind CSS"],
    github: "https://github.com/pushkar3872",
    webapp: "#",
  },
  {
    id: 2,
    title: "Willify Healthcare System",
    description:
      "A healthcare platform connecting doctors and patients with appointment scheduling, medical history tracking, authentication, and role-based access.",
    image: codedeckLogo,
    tags: ["MongoDB", "Express.js", "React.js", "Node.js", "JWT", "Cloudinary", "Zustand"],
    github: "https://github.com/pushkar3872",
    webapp: "#",
  },
  {
    id: 3,
    title: "Agricultural Information System",
    description:
      "A web platform providing season-wise crop guidance, irrigation recommendations, and soil pH information for farmers.",
    image: removebgLogo,
    tags: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/pushkar3872",
    webapp: "#",
  },
];