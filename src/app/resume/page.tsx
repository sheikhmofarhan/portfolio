import { redirect } from "next/navigation";
import { config } from "@/data/config";
import ResumeView from "./resume-view";

export const metadata = {
  title: `Résumé | ${config.author}`,
  description: `Résumé of ${config.author}, ${config.tagline}.`,
};

export default function ResumePage() {
  if (!config.resumePath) redirect("/");
  return <ResumeView resumePath={config.resumePath} />;
}
