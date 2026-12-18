import { training, trainingSection } from "@/data/training";
import { SectionHeader } from "./section-header";
import { Badge } from "../ui/badge";
import { cn } from "@/lib/utils";
import SectionWrapper from "../ui/section-wrapper";
import { motion } from "motion/react";
import { usePreloader } from "../preloader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const TrainingSection = () => {
  return (
    <SectionWrapper
      id={trainingSection.id}
      className="flex flex-col items-center justify-center min-h-[120vh] py-20"
    >
      <div className="w-full max-w-4xl px-4 md:px-8 mx-auto">
        <SectionHeader
          id={trainingSection.id}
          title={trainingSection.title}
          className="mb-12 md:mb-20 mt-0 max-[355px]:[&_h2]:text-[9.8vw]"
        />

        <div className="flex flex-col gap-8 md:gap-12 relative">
          {/* Connector Line - simplified to a subtle border */}
          <div className="absolute left-8 md:left-1/2 top-4 bottom-4 w-px bg-border hidden md:block -translate-x-1/2" />

          {training.map((entry, index) => (
            <div key={entry.title} className="relative">
              <TrainingCard entry={entry} index={index} />
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

const TrainingCard = ({
  entry,
  index,
}: {
  entry: (typeof training)[number];
  index: number;
}) => {
  const { isLoading } = usePreloader();
  return (
    // under preloader: no hidden start style so server html shows the text; remount -> reveal as before
    <motion.div
      key={isLoading ? "static" : "reveal"}
      initial={isLoading ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay: index * 0.1,
        ease: "easeOut",
      }}
      viewport={{ once: true, margin: "-50px" }}
    >
      <Card
        className={cn(
          "group bg-card text-card-foreground border-border",
          "hover:border-primary/20 transition-colors duration-300",
          "shadow-sm hover:shadow-md"
        )}
      >
        <CardHeader className="pb-3">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div className="space-y-1">
              <CardTitle className="text-xl font-bold tracking-tight">
                {entry.title}
              </CardTitle>
              <div className="text-base font-medium text-muted-foreground">
                {entry.organizer}
              </div>
            </div>
            <time
              dateTime={entry.dateISO}
              className="relative flex shrink-0 items-center gap-2.5 md:flex-row-reverse font-mono text-xs text-muted-foreground"
            >
              <span className="relative size-2 rounded-full border border-muted-foreground/50 bg-card" />
              {entry.date}
            </time>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <ul className="list-disc list-outside ml-4 space-y-2 text-base text-muted-foreground leading-relaxed">
            {entry.details.map((point, i) => (
              <li key={i}>{point}</li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2">
            <Badge
              variant="outline"
              className="gap-1.5 text-xs font-normal text-muted-foreground bg-secondary/30 border-transparent"
            >
              {entry.badge}
            </Badge>
            {entry.certificate && (
              <a
                className="text-xs text-muted-foreground hover:text-foreground transition-colors underline underline-offset-2 self-center"
                href={entry.certificate}
                target="_blank"
                rel="noopener noreferrer"
              >
                View Certificate
              </a>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default TrainingSection;
