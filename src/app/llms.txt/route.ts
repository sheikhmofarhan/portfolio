import { config } from "@/data/config";
import { training, trainingSection } from "@/data/training";
import projects from "@/data/projects";
import { getBlogPosts } from "@/lib/mdx";

export function GET() {
  const projectLines = projects.map((p) => {
    const title = p.live ? `[${p.title}](${p.live})` : p.title;
    const source = p.github ? ` (source: ${p.github})` : "";
    return `- ${title}: ${p.category}${source}`;
  });

  const achievements = training.flatMap((entry) => [
    `### ${entry.title}`,
    `${entry.organizer} — ${entry.date}`,
    "",
    ...entry.details.map((detail) => `- ${detail}`),
    ...(entry.certificate ? [`- [${entry.badge}](${config.site}${entry.certificate})`] : []),
    "",
  ]);

  const posts = getBlogPosts().map(
    (post) => `- [${post.metadata.title}](${config.site}/blogs/${post.slug})`
  );

  const body = [
    `# ${config.author}`,
    "",
    `> ${config.tagline}`,
    "",
    `Site: ${config.site}`,
    "",
    "## Projects",
    "",
    ...projectLines,
    "",
    `## [${trainingSection.title}](${config.site}/#${trainingSection.id})`,
    "",
    ...achievements,
    ...(posts.length ? ["## Writing", "", ...posts] : []),
    ...(config.resumePath ? [`- [Resume](${config.site}/resume)`] : []),
    "",
    "## Contact",
    "",
    `- Email: ${config.email}`,
    `- Contact form: ${config.site}/#contact`,
    `- GitHub: ${config.social.github}`,
    `- LinkedIn: ${config.social.linkedin}`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
