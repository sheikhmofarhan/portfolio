import SlideShow from "@/components/slide-show";
import { Button } from "@/components/ui/button";
import { ResponsiveDialogDescription } from "@/components/ui/responsive-dialog";
import { TypographyP } from "@/components/ui/typography";
import { config } from "@/data/config";
import { ArrowLeftRight, ArrowUpRight, Database } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { SiCplusplus, SiDart, SiEspressif, SiFlutter, SiThreedotjs } from "react-icons/si";

const BASE_PATH = "/assets/projects-screenshots";

// Match the floating dock's current color for local brand artwork.
const MaskIcon = ({ src, title }: { src: string; title?: string }) => (
  <span
    role="img"
    aria-label={title}
    className="block bg-current"
    style={{
      width: "1em",
      height: "1em",
      WebkitMaskImage: `url(${src})`,
      maskImage: `url(${src})`,
      WebkitMaskRepeat: "no-repeat",
      maskRepeat: "no-repeat",
      WebkitMaskPosition: "center",
      maskPosition: "center",
      WebkitMaskSize: "contain",
      maskSize: "contain",
    }}
  />
);

const ProjectsLinks = ({ live, repo }: { live?: string; repo?: string }) => {
  if (!live && !repo) return null;
  return (
    <div className="flex flex-col md:flex-row items-center justify-start gap-3 my-3 mb-8">
      {live && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_blank"
          href={live}
        >
          <Button variant={"default"} size={"sm"}>
            Visit Website
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
      {repo && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_blank"
          href={repo}
        >
          <Button variant={"default"} size={"sm"}>
            GitHub
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
    </div>
  );
};

type Skill = { title: string; icon: ReactNode };

const brand = (title: string, file: string): Skill => ({
  title,
  icon: <MaskIcon src={`/assets/logos/${file}`} title={title} />,
});

const react = brand("React", "react-mono.svg");
const typescript = brand("TypeScript", "typescript-mono.svg");
const three = { title: "Three.js", icon: <SiThreedotjs role="img" aria-label="Three.js" /> };

export type Project = {
  id: string;
  category: string;
  title: string;
  summary: string;
  description: string;
  src: string;
  screenshots: string[];
  skills: { label: string; items: Skill[] }[];
  github?: string;
  live?: string;
};

const projects: Project[] = [
  {
    id: "futureforge-ai",
    title: "FutureForge AI",
    category: "Careers",
    summary: "Career guidance for students",
    description:
      "Students can assess their interests, explore careers and compare paths. Each selection highlights relevant skills and a step-by-step learning roadmap.",
    src: `${BASE_PATH}/futureforge-ai/preview.png`,
    screenshots: ["home.png", "careers.png", "roadmaps.png"],
    skills: [
      {
        label: "Frontend",
        items: [
          react,
          typescript,
          brand("Tailwind CSS", "tailwind-css-mono.svg"),
          brand("Framer Motion", "motion.svg"),
          brand("Vite", "vite-mono.svg"),
        ],
      },
    ],
    github: "https://github.com/sheikhmofarhan/futureforge-ai",
    live: "https://futureforge-ai-phi.vercel.app/",
  },
  {
    id: "fitalgo",
    title: "FitAlgo",
    category: "Fitness",
    summary: "Offline-first fitness and nutrition tracking",
    description:
      "Log workouts and meals, monitor progress and check muscle recovery. Optional AI meal capture helps record food from a photo.",
    src: `${BASE_PATH}/fitalgo/training.png`,
    screenshots: ["training.png", "progress.png"],
    skills: [
      {
        label: "Mobile",
        items: [
          { title: "Flutter", icon: <SiFlutter role="img" aria-label="Flutter" /> },
          { title: "Dart", icon: <SiDart role="img" aria-label="Dart" /> },
        ],
      },
      {
        label: "Storage",
        items: [
          brand("SQLite", "sqlite-mono.svg"),
          { title: "Drift", icon: <Database size="1em" role="img" aria-label="Drift" /> },
        ],
      },
    ],
    github: "https://github.com/sheikhmofarhan/FitAlgo",
  },
  {
    id: "portfolio",
    title: "3D Interactive Portfolio",
    category: "Portfolio",
    summary: "An interactive developer portfolio",
    description:
      "Explore my skills on a 3D keyboard, browse project galleries and play Zombie Survival. Animated transitions connect the sections on desktop and mobile.",
    src: `${BASE_PATH}/portfolio/home.png`,
    screenshots: ["home.png", "keyboard.png"],
    skills: [
      {
        label: "Frontend",
        items: [
          brand("Next.js", "nextdotjs-mono.svg"),
          react,
          typescript,
          three,
          brand("GSAP", "gsap-mono.svg"),
        ],
      },
    ],
    github: "https://github.com/sheikhmofarhan/portfolio",
    live: `${config.site}/`,
  },
  {
    id: "living-plant",
    title: "Living Plant",
    category: "IoT",
    summary: "Collaborative plant health monitoring",
    description:
      "In this collaborative academic IoT project, an ESP32 streams soil moisture, water level, temperature and humidity readings to an interactive 3D dashboard. Automated alerts flag dry soil and low water levels. The preview uses the project’s sensor simulator.",
    src: `${BASE_PATH}/living-plant/dashboard.png`,
    screenshots: ["dashboard.png"],
    skills: [
      {
        label: "Device",
        items: [
          { title: "ESP32", icon: <SiEspressif role="img" aria-label="ESP32" /> },
          { title: "C++", icon: <SiCplusplus role="img" aria-label="C++" /> },
        ],
      },
      {
        label: "Web",
        items: [
          brand("Node.js", "nodedotjs-mono.svg"),
          { title: "WebSockets", icon: <ArrowLeftRight size="1em" role="img" aria-label="WebSockets" /> },
          three,
        ],
      },
    ],
    github: "https://github.com/sheikhmofarhan/living-plant",
  },
];

export function ProjectContent({ project }: { project: Project }) {
  return (
    <div>
      <ResponsiveDialogDescription className="font-mono text-2xl text-center text-inherit leading-7">
        {project.summary}
      </ResponsiveDialogDescription>
      <TypographyP className="font-mono">{project.description}</TypographyP>
      <ProjectsLinks live={project.live} repo={project.github} />
      <SlideShow images={project.screenshots.map((image) => `${BASE_PATH}/${project.id}/${image}`)} />
    </div>
  );
}

export default projects;
