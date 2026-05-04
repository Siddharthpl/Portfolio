
export const heroContent = {
    title: "SOFTWARE DEVELOPER",
    description: "I build digital products that refuse to be boring.",
    status: "SYSTEM STATUS: ONLINE",
    languages: "Node • JavaScript • C++ • Python"
}

export const aboutContent = {
    title: "Who am I?",
    description: "I am a software engineer passionate about building scalable products, secure enterprise systems, and AI-powered applications. From implementing enterprise authentication and access control at ToolJet to developing full-stack platforms used by real users, I focus on creating production-ready solutions that combine strong engineering with meaningful user impact.",

    highlights: [
        "Software Engineer",
        "Full-Stack Development",
        "AI Integrations",
        "Enterprise Security",
        "Scalable Systems",
        "Open Source Contributor",
        "1000+ DSA Problems",
        "Knight on LeetCode",
        "Top 2% Tata Imagination Challenge",
        "Cloud & DevOps",
        "RAG",
        "LLMs"
    ],

    location: "Jaipur, India",
    status: "Available for work",
    avatar_tag: "AVATAR.JPG",
    avatar: "Assets/images/drawing2.jpeg",

    whatIBring: [
        {
            heading: "Enterprise-Grade Engineering",
            description: "Built secure authentication systems, RBAC, and domain-based access control for enterprise users at ToolJet."
        },
        {
            heading: "Full-Stack Product Development",
            description: "Experienced in building scalable web applications with clean architecture, optimized performance, and seamless user experiences."
        },
        {
            heading: "AI & Modern Integrations",
            description: "Integrated OpenAI, Claude, and Gemini APIs while working on production-ready AI-powered solutions."
        },
        {
            heading: "Open Source Contributor",
            description: "Active contributor to open-source products, building production-grade features that create impact for developers and teams worldwide."
        },
        {
            heading: "Problem Solving Excellence",
            description: "Solved 1000+ DSA problems, Knight on LeetCode, and achieved Top 2% in Tata Imagination Challenge."
        }
    ]
}

export const skillsContent = {
    title: "domains.shell",
    tagline: "/// domain expertise ///",
    domains: [
        {
            name: "Languages",
            skills : [
                { name: "C++", proficiency: 95 },
                { name: "JavaScript", proficiency: 90 },
                { name: "TypeScript", proficiency: 88 },
                { name: "SQL", proficiency: 85 },
                { name: "Python", proficiency: 85 },
            ]
        },
        {
            name: "Frontend",
            skills : [
                { name: "React.js", proficiency: 90 },
                { name: "Next.js", proficiency: 86 },
                { name: "Redux"},
                { name: "Tailwind CSS"}
            ]
        },
        {
            name: "Backend",
            skills : [
                { name: "Node.js", proficiency: 88 },
                { name: "Express.js", proficiency: 85 },
                { name: "FastAPI", proficiency: 80 },
                { name: "Git", proficiency: 90 },
                { name: "Docker", proficiency: 85 },
            ]
        },
        {
            name: "Databases",
            skills : [
                { name: "MongoDB", proficiency: 88 },
                { name: "PostgreSQL", proficiency: 85 },
                { name: "SQL Server", proficiency: 85 },
                { name: "Redis", proficiency: 80 },
            ]
        },
        {
            name: "Architecture & Design",
            skills : [
                { name: "Algorithmic Problem Solving" },
                { name: "Microservices"},
                { name: "Pub/Sub Systems" },
                { name: "Real-time Collaboration Systems"}
            ]
        }

    ]
}

export const journeyContent = {
    title: "Journey Timeline",
    experiences: [
        {
            company: "ToolJet",
            role: "Software Developer Intern",
            duration: "Oct 2025 - Present",
            location: "Bangalore",
            description: [
                "Implemented OpenID Connect (OIDC) authentication for enterprise identity providers including Azure AD, Okta, and Google Workspace.",
                "Designed role-based access control (RBAC) and domain restriction systems to strengthen enterprise security.",
                "Built AI plugin integrations for OpenAI, Claude, and Gemini with unified API workflows.",
                "Enhanced database plugins with SSL/TLS, SSH tunneling, and auto-fill configurations for secure deployments."
            ]
        },
        {
            company: "Fluencer Digital",
            role: "Full Stack Developer Intern",
            duration: "Mar 2025 - June 2025",
            location: "Jaipur",
            description: [
                "Developed and scaled a multi-module platform including HMS, e-commerce, and cloud kitchen systems used by 500+ users.",
                "Integrated secure payment systems and inventory workflows, improving operational efficiency and API response times by 30%.",
                "Implemented premium plan-based features for 150+ users, increasing adoption by 40%."
            ]
        },
        {
            company: "Legabyte Innovation",
            role: "Software Engineer Intern",
            duration: "Jan 2025 - Feb 2025",
            location: "Kolkata",
            description: [
                "Developed responsive student-tutor features including scheduling and live session monitoring for 200+ students, improving usability and engagement.",
                "Built reusable frontend components and optimized rendering logic, improving UI responsiveness by 30%.",
                "Enhanced maintainability by creating scalable and structured interfaces for future feature expansion."
            ]
        }
    ]
}


export const projectContent = {
    title: "Selected Works",
    repoLink: "https://github.com/Siddharthpl?tab=repositories",
    projects: [
        {
            name: "PromptStack",
            description: "A dynamic AI prompt-sharing platform enabling users to create, remix, discover, and share prompts with social and media-rich features.",
            techStack: ["Next.js", "Node.js", "PostgreSQL", "Prisma", "GraphQL", "Redis", "RabbitMQ", "Docker", "AWS EC2"],
            highlights: [
                "Engineered high-performance GraphQL APIs for prompts, user profiles, and feedback systems, consistently achieving sub-200ms response times.",
                "Integrated Redis for intelligent caching, session management, and API rate limiting, significantly improving scalability and backend responsiveness.",
                "Implemented Cloudinary-based media upload pipeline enabling secure image attachments with average upload times under 5 seconds.",
                "Built asynchronous email processing with RabbitMQ (AMQP), reducing application server load by ~40% and improving average email delivery time to 2 seconds.",
                "Deployed containerized infrastructure on   using Docker with  reverse proxy and  Actions CI/CD, reducing cold starts by ~50% while maintaining 99% uptime."
            ],
            imageUrl: "/Assets/projects/promptstack.png",
            codeLink: "https://github.com/Siddharthpl/Prompt-Stack",
            liveLink: "https://prompt-stack-silk.vercel.app/"
        },
        {
            name: "Clean Hood",
            description: "A community-driven waste management platform designed to report cleanliness issues, organize clean-up drives, and encourage civic participation.",
            techStack: ["Node.js", "Express.js", "MongoDB", "React.js", "Razorpay", "NodeMailer", "JavaScript"],
            highlights: [
                "Developed a full-stack civic engagement platform allowing users to report waste issues and coordinate community clean-up initiatives.",
                "Implemented secure CRUD workflows for complaint management, volunteer drives, and issue tracking across multiple user roles.",
                "Integrated  donation gateway to streamline fundraising and improve campaign participation.",
                "Automated transactional communication using  and Mailgen for notifications, updates, and campaign outreach."
            ],
            imageUrl: "/Assets/projects/cleanhood.png",
            codeLink: "https://github.com/Siddharthpl/CleanHood",
            liveLink: "https://cleanhood-frontend.onrender.com/"
        }
    ]
}


export const contactContent = {
    description: "I am currently available for freelance work and open to full-time opportunities.",
    email: "siddharthpundir73@gmail.com",
    location: "Jaipur, Rajasthan, India",
    whatsapp: "+91 81020 51183",
    github: "https://github.com/siddharthpl",
    linkedin: "https://www.linkedin.com/in/siddharth-pundir-267799250/",
    leetcode: "https://leetcode.com/decimal_point/",
}

export const reportEntries = [
  {
    id: "001",
    from: "Engineering Leadership",
    when: "2025",
    role: "Software Developer Intern",
    organization: "ToolJet",
    content: "Consistently delivered production-critical features with high ownership, leading the implementation of enterprise authentication (OIDC) and RBAC systems. Demonstrated strong system design skills and attention to security, earning trust to work on core platform capabilities used by enterprise customers."
  },
  {
    id: "002",
    from: "Product & Engineering",
    when: "2025",
    role: "Full Stack Developer",
    organization: "Fluencer Digital",
    content: "Played a key role in scaling multi-module platforms to 500+ users, independently handling end-to-end feature delivery. Improved system performance by 30% through efficient API design and optimization, while consistently meeting tight deadlines in a fast-paced environment."
  },
  {
    id: "003",
    from: "Development Team",
    when: "2025",
    role: "Software Engineer",
    organization: "Legabyte Innovation",
    content: "Quickly adapted to new systems and contributed high-quality frontend solutions, improving UI performance by 30%. Recognized for writing clean, maintainable code and proactively enhancing user experience beyond assigned tasks."
  }
];


export const educationContent = {
    title: "Education",
    institutions: [
        {
            name: "Indian Institute of Information Technology, Una",
            degree: "B.Tech in Computer Science and Engineering",
            duration: "2022 - 2026",
            location: "Una, Himachal Pradesh",
            percentage: "8.90/10"
        },
        {
            name: "Rawat Public School, Jaipur",
            degree: "Intermediate (Class 12)",
            duration: "2019 - 2021",
            location: "Jaipur, Rajasthan",
            percentage: "96.2%"
        },
        {
            name: "Oxford Public School, Jaipur",
            degree: "High School (Class 10)",
            duration: "2017 - 2019",
            location: "Jaipur, Rajasthan",
            percentage: "97.2%"
        }
    ]
}


export const achievementContent = {
    title: "Achievements",
    achievements: [
        {
            title: "Open Source Contributor - ToolJet",
            description: "Recognized open-source contributor at ToolJet, delivering impactful feature enhancements, resolving critical UI issues, and contributing production-grade code to a widely used low-code platform."
        },
        {
            title: "National Semifinalist - Tata Imagination Challenge 2024",
            description: "Ranked among the Top 2% participants, securing a place in the top 7,000 out of 350,000+ participants nationwide."
        },
        {
            title: "Competitive Programmer",
            description: "Solved 1000+ DSA problems across coding platforms, ranked in the Top 4% on LeetCode with a maximum rating of 1882."
        },
        {
            title: "Knight on LeetCode",
            description: "Achieved Knight status on LeetCode and secured a Top-500 rank in a global contest among 35,000+ participants."
        }
    ]
}
