import { config } from "@/data/config";
import { trainingSection } from "@/data/training";
import type { Link } from "@/types";

export const links: Link[] = [
  { title: "Home", href: "/", thumbnail: config.photo },
  { title: "Skills", href: "/#skills", thumbnail: "/assets/nav-link-previews/skills.png" },
  {
    title: "Training",
    label: trainingSection.title,
    href: `/#${trainingSection.id}`,
    thumbnail: "/assets/nav-link-previews/training.png",
  },
  { title: "Projects", href: "/#projects", thumbnail: "/assets/nav-link-previews/projects.png" },
  { title: "Blogs", href: "/blogs", thumbnail: "/assets/nav-link-previews/blog.png" },
  { title: "Contact", href: "/#contact", thumbnail: "/assets/nav-link-previews/contact.png" },
];
