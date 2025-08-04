import {
    mobile,
    backend,
    creator,
    web,
    javascript,
    typescript,
    reactjs,
    nodejs,
    mongodb,
    git,
    spring,
    docker,
    aws,
    mysql,
    next,
    postman,
    dxc,
    bcliq,
    sfu,
    justbike,
    smu,
    threejs,
    threeport,
    busstop,
    flavour
  } from "../assets";
  
  export const navLinks = [
    {
      id: "about",
      title: "About",
    },
    {
      id: "work",
      title: "Work",
    },
    {
      id: "contact",
      title: "Contact",
    },
  ];
  
  const services = [
    {
      title: "Full Stack Developer",
      icon: web,
    },
    {
      title: "Data Engineer",
      icon: mobile,
    },
    {
      title: "Java Developer",
      icon: backend,
    },
    {
      title: "Teaching Assistant",
      icon: creator,
    },
  ];
  
  const technologies = [
    {
      name: "JavaScript",
      icon: javascript,
    },
    {
      name: "TypeScript",
      icon: typescript,
    },
    {
      name: "React JS",
      icon: reactjs,
    },
    {
      name: "Next JS",
      icon: next,
    },
    {
      name: "Postman",
      icon: postman,
    },
    {
      name: "Node JS",
      icon: nodejs,
    },
    {
      name: "MongoDB",
      icon: mongodb,
    },
    {
      name: "Three JS",
      icon: threejs,
    },
    {
      name: "git",
      icon: git,
    },
    {
      name: "Spring",
      icon: spring,
    },
    {
      name: "docker",
      icon: docker,
    },
    {
      name: "aws",
      icon: aws,
    },
    {
      name: "mysql",
      icon: mysql,
    },
  ];
  
  const experiences = [
    {
      title: "Teaching Assistant - CMPT276 (Software Eng.) & CMPT300 (Operating Systems I)",
      company_name: "Dept. of Computing Science - Simon Fraser University, Canada",
      icon: sfu,
      iconBg: "#383E56",
      date: "January 2025 - Present",
      points: [
        "Mentored 100+ students in full-stack app development with ReactJS/NextJS, focusing on architecture, usability.",
        "Guided 10+ project teams in scalable API design, state management, and modular frontend/backend structure.",
        "Led weekly code reviews and debugging sessions, instilling best practices in Git workflows and Agile cycles.",
        "Collaborated on curriculum design to align real-world software development with course goals.",
        "Supported teams in breaking down requirements and managing milestones using project planning techniques.",
      ],
    },
    {
      title: "Software Developer Co-op (Full-Stack)",
      company_name: "BC Liquor Distribution Branch, Burnaby, Canada",
      icon: bcliq,
      iconBg: "#E6DEDD",
      date: "May 2024 - December 2024",
      points: [
        "Fixed promotion-period pricing bugs in Spring Boot apps, reducing errors by 30%.",
        "Deployed 3+ backend services with SOAP/Spring Boot/PostgreSQL, resolving concurrency and config issues.",
        "Migrated legacy Java apps to Java 17, ensuring stable operations with updated environments.",
        "Maintained app security by updating SiteMinder SSO metadata across environments.",
        "Completed Azure Data Engineering certification; applied skills in Synapse, Data Factory for data projects.",
      ],
    },
    {
      title: "Associate Professional Software Engineer",
      company_name: "DXC Technology-EIT Services India, Pvt. Ltd., Bangalore",
      icon: dxc,
      iconBg: "#383E56",
      date: "June 2022 - July 2023",
      points: [
        "Built backend modules for ERP/e-commerce platforms in Java/Spring, improving reliability for users.",
        "Optimized MySQL procedures and queries, reducing transaction times by 30%.",
        "Delivered finance dashboards and reports for strategic decision-making.",
        "Contributed to code reviews and knowledge-sharing sessions to accelerate onboarding and delivery.",
      ],
    },
    {
      title: "Web Developer Intern",
      company_name: "Justbike -Startup, India",
      icon: justbike,
      iconBg: "#E6DEDD",
      date: "January 2021 - March 2021",
      points: [
        "Built a responsive ReactJS frontend with 15+ reusable components and dynamic routing.",
        "Developed 10+ RESTful APIs in Node.js/Express to handle blog content and user auth.",
        "Implemented full-stack features like login, publishing, and admin control panel, improving efficiency by 40%.",
        "Boosted search visibility by 15% through SEO metadata injection and semantic HTML.",
      ],
    },
  ];

  const degrees = [
    {
      degree: "Masters",
      name: "Applied Computing Science - Big Data",
      university: "Simon Fraser University",
      location: "British Columbia, Canada",
      image: sfu,
      date: "September 2023 - June 2025"
    },
    {
      degree:"Bachelors",      
      name: "Computer Science and Engineering",
      university: "Sikkim Manipal University",
      location: "Sikkim, India",
      image: smu,
      date: "August 2018 - August 2022"
    },
  ];
  
  const projects = [
    {
      name: "Flavour Fusion",
      description:
        "Flavour Fusion is a big data-driven recipe recommendation platform that helps users find affordable meal options based on real-time grocery prices and personal dietary preferences. By integrating web scraping, Apache Spark, and data visualization tools like Tableau, the system performs large-scale data aggregation and analysis to suggest cost-effective recipes. The project aimed to reduce overall meal planning expenses while enhancing decision-making through interactive dashboards and comparative analytics.",
      tags: [
        {
          name: "Apache-Spark",
          color: "blue-text-gradient",
        },
        {
          name: "Python",
          color: "green-text-gradient",
        },
        {
          name: "SQL",
          color: "pink-text-gradient",
        },
        {
          name: "Web-Scraping",
          color: "blue-text-gradient",
        },
        {
          name: "Power-BI",
          color: "green-text-gradient",
        },
      ],
      image: flavour,
      source_code_link: "https://github.com/",
    },
    {
      name: "Bus Stop Analysis",
      description:
        "Analysis of Needed Bus Stops in NYC is a predictive analytics project that utilized Apache Spark, AWS (S3, Redshift), and Tableau to analyze large-scale public transit datasets from NYC’s taxi and bus services. The project involved performing ETL operations, geospatial analysis, and machine learning (GBTRegressor) to identify underserved areas and recommend optimal locations for new bus stops. The insights aimed to reduce service downtime and improve overall transit efficiency, supported by interactive dashboards for visualization.",
      tags: [
        {
          name: "Apache-Spark",
          color: "blue-text-gradient",
        },
        {
          name: "Python",
          color: "green-text-gradient",
        },
        {
          name: "SQL",
          color: "pink-text-gradient",
        },
        {
          name: "Tableau",
          color: "green-text-gradient",
        },
        {
          name: "AWS",
          color: "blue-text-gradient",
        },
      ],
      image: busstop,
      source_code_link: "https://github.com/",
    },
    {
      name: "This Portfolio :P",
      description:
        "This portfolio showcases my work and experience as a Full Stack Developer, highlighting a range of professional projects and personal contributions across web development, big data, and software engineering. It includes applications built with Java Spring Boot, React, Node.js, and cloud platforms like AWS and Azure. My work emphasizes real-world problem solving, from optimizing enterprise systems to developing data-driven tools and user-friendly interfaces. Each project reflects my ability to deliver scalable, efficient, and impactful software solutions.",
      tags: [
        {
          name: "react",
          color: "blue-text-gradient",
        },
        {
          name: "threejs",
          color: "green-text-gradient",
        },
        {
          name: "tailwind",
          color: "pink-text-gradient",
        },
      ],
      image: threeport,
      source_code_link: "https://github.com/",
    },
  ];
  
  export { services, technologies, experiences, projects, degrees };