export enum SkillNames {
  PYTHON = "python",
  HTML = "html",
  CSS = "css",
  SQL = "sql",
  JS = "js",
  TS = "ts",
  REACT = "react",
  NEXTJS = "nextjs",
  TAILWIND = "tailwind",
  NODEJS = "nodejs",
  FLUTTER = "flutter",
  DART = "dart",
  SQLITE = "sqlite",
}

export type Skill = {
  id: number;
  name: string;
  label: string;
  shortDescription: string;
  color: string;
  icon: string;
  /** Optional local artwork for the 3D key; falls back to icon. */
  keyboardIcon?: string;
  /** Plastic color of the 3D keycap; independent of the HTML brand accent. */
  keyboardColor?: string;
  /** Browser KeyboardEvent.code, e.g. KeyJ. Defaults to the displayed key order. */
  shortcut?: string;
};

const devicon = (name: string) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${name}/${name}-original.svg`;

// In display order for both the 3D keyboard and the accessible grid.
export const SKILLS: Record<SkillNames, Skill> = {
  [SkillNames.PYTHON]: {
    id: 1,
    name: SkillNames.PYTHON,
    label: "Python",
    shortDescription: "Foundations in Python programming",
    color: "#3776ab",
    icon: devicon("python"),
    keyboardIcon: "/assets/keyboard/logos/python.svg",
    keyboardColor: "#146888",
  },
  [SkillNames.HTML]: {
    id: 2,
    name: SkillNames.HTML,
    label: "HTML",
    shortDescription: "Foundations in web page structure",
    color: "#e34f26",
    icon: devicon("html5"),
    keyboardIcon: "/assets/keyboard/logos/html.svg",
    keyboardColor: "#ff4622",
  },
  [SkillNames.CSS]: {
    id: 3,
    name: SkillNames.CSS,
    label: "CSS",
    shortDescription: "Foundations in styling and layout",
    color: "#1572b6",
    icon: devicon("css3"),
    keyboardIcon: "/assets/keyboard/logos/css.svg",
    keyboardColor: "#008fd5",
  },
  [SkillNames.SQL]: {
    id: 4,
    name: SkillNames.SQL,
    label: "SQL",
    shortDescription: "Foundations in database queries",
    color: "#00b880",
    icon: "/assets/logos/database.svg",
    keyboardIcon: "/assets/keyboard/logos/sql.svg",
    keyboardColor: "#00b880",
  },
  [SkillNames.JS]: {
    id: 5,
    name: SkillNames.JS,
    label: "JavaScript",
    shortDescription: "Interactive web projects",
    color: "#f0db4f",
    icon: devicon("javascript"),
    keyboardIcon: "/assets/keyboard/logos/js.svg",
    keyboardColor: "#ff9408",
  },
  [SkillNames.TS]: {
    id: 6,
    name: SkillNames.TS,
    label: "TypeScript",
    shortDescription: "Typed components in FutureForge AI",
    color: "#007acc",
    icon: devicon("typescript"),
    keyboardIcon: "/assets/keyboard/logos/ts.svg",
    keyboardColor: "#008fd5",
  },
  [SkillNames.REACT]: {
    id: 7,
    name: SkillNames.REACT,
    label: "React",
    shortDescription: "Career exploration in FutureForge AI",
    color: "#61dafb",
    icon: devicon("react"),
    keyboardIcon: "/assets/keyboard/logos/react.svg",
    keyboardColor: "#00cce8",
  },
  [SkillNames.NEXTJS]: {
    id: 8,
    name: SkillNames.NEXTJS,
    label: "Next.js",
    shortDescription: "Pages and routing for this portfolio",
    color: "#fff",
    icon: devicon("nextjs"),
    keyboardIcon: "/assets/keyboard/logos/nextjs.svg",
    keyboardColor: "#333537",
  },
  [SkillNames.TAILWIND]: {
    id: 9,
    name: SkillNames.TAILWIND,
    label: "Tailwind CSS",
    shortDescription: "Responsive layouts in FutureForge AI",
    color: "#38bdf8",
    icon: devicon("tailwindcss"),
    keyboardIcon: "/assets/keyboard/logos/tailwind.svg",
    keyboardColor: "#00bfd8",
  },
  [SkillNames.NODEJS]: {
    id: 10,
    name: SkillNames.NODEJS,
    label: "Node.js",
    shortDescription: "Sensor data for Living Plant",
    color: "#68a063",
    icon: devicon("nodejs"),
    keyboardIcon: "/assets/keyboard/logos/nodejs.svg",
    keyboardColor: "#00952c",
  },
  [SkillNames.FLUTTER]: {
    id: 11,
    name: SkillNames.FLUTTER,
    label: "Flutter",
    shortDescription: "Fitness tracking screens in FitAlgo",
    color: "#54c5f8",
    icon: devicon("flutter"),
    keyboardIcon: "/assets/keyboard/logos/flutter.svg",
    keyboardColor: "#009fe8",
  },
  [SkillNames.DART]: {
    id: 12,
    name: SkillNames.DART,
    label: "Dart",
    shortDescription: "Workout and nutrition logic in FitAlgo",
    color: "#0175c2",
    icon: devicon("dart"),
    keyboardIcon: "/assets/keyboard/logos/dart.svg",
    keyboardColor: "#146888",
  },
  [SkillNames.SQLITE]: {
    id: 13,
    name: SkillNames.SQLITE,
    label: "SQLite",
    shortDescription: "Offline storage for FitAlgo",
    color: "#44b8e6",
    icon: devicon("sqlite"),
    keyboardIcon: "/assets/keyboard/logos/sqlite.svg",
    keyboardColor: "#03a9f4",
  },
};

export const themeDisclaimers = {
  light: [
    "Warning: Light mode emits a gazillion lumens of pure radiance!",
    "Caution: Light mode ahead! Please don't try this at home.",
    "Only trained professionals can handle this much brightness. Proceed with sunglasses!",
    "Brace yourself! Light mode is about to make everything shine brighter than your future.",
    "Flipping the switch to light mode... Are you sure your eyes are ready for this?",
  ],
  dark: [
    "Light mode? I thought you went insane... but welcome back to the dark side!",
    "Switching to dark mode... How was life on the bright side?",
    "Dark mode activated! Thanks you from the bottom of my heart, and my eyes too.",
    "Welcome back to the shadows. How was life out there in the light?",
    "Dark mode on! Finally, someone who understands true sophistication.",
  ],
};
