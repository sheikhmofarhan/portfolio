const config = {
  title: "Farhan Sheikh | Aspiring AI Engineer",
  description: {
    long: "Explore Farhan Sheikh’s projects, technical skills, training and achievements, including the SSIP Project Exhibition and IBM SkillsBuild.",
    short: "Farhan Sheikh | Aspiring AI Engineer",
  },
  keywords: [
    "Farhan Sheikh",
    "portfolio",
    "Aspiring AI Engineer",
    "Training & Achievements",
    "IBM SkillsBuild",
    "SSIP Project Exhibition",
    "web development",
    "3D animations",
    "interactive websites",
    "FutureForge AI",
    "FitAlgo",
    "3D Interactive Portfolio",
    "Living Plant",
    "web design",
    "GSAP",
    "React",
    "Next.js",
    "Framer Motion",
  ],
  author: "Farhan Sheikh",
  photo: "/assets/farhan-profile.webp",
  // hero line; reused as Person.description + llms.txt summary
  tagline: "Aspiring AI Engineer",
  email: "farhansheikh007yt@gmail.com",
  site: new URL(process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL : "http://localhost:3000")).origin,
  resumePath: process.env.NEXT_PUBLIC_RESUME_PATH,
  social: {
    linkedin: "https://www.linkedin.com/in/farhan-sheikh-749649377/",
    github: "https://github.com/sheikhmofarhan",
  },
};
export { config };
