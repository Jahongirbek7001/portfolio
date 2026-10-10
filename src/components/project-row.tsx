import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "cn";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import type { Project } from "@/content/projects";
import { DeviceStage } from "@/components/device-stage";
import { Tilt } from "@/components/tilt";

interface ProjectRowProps {
  project: Project;
  index: number;
  locale: Locale;
  labels: Dictionary["work"];
}

export function ProjectRow({ project, index, locale, labels }: ProjectRowProps) {
  const copy = project.copy[locale];
  const flipped = index % 2 === 1;

  return (
    <article className="reveal">
      <Link
        href={`/${locale}/work/${project.slug}`}
        prefetch
        className="group focus-visible:ring-ring grid items-center gap-8 rounded-3xl py-12 outline-none focus-visible:ring-2 md:grid-cols-12 md:gap-12 md:py-20"
      >
        <div className={cn("md:col-span-5", flipped && "md:order-2")}>
          <p className="text-kicker text-muted-foreground flex items-center gap-3">
            <span className="text-primary">{String(index + 1).padStart(2, "0")}</span>
            <span aria-hidden className="bg-border h-px w-8" />
            {labels.platform[project.platform]}
            <span aria-hidden>·</span>
            {project.year}
          </p>
          <h3 className="text-h1 decoration-primary/40 mt-5 decoration-2 underline-offset-[0.12em] group-hover:underline">
            {project.name}
          </h3>
          <p className="mt-3 text-xl font-medium text-balance">{copy.tagline}</p>
          <p className="text-muted-foreground mt-4 max-w-md text-[15px] leading-relaxed text-pretty">{copy.summary}</p>
          <ul className="text-muted-foreground/80 mt-6 flex flex-wrap gap-y-1 font-mono text-xs">
            {project.stack.slice(0, 5).map((tech) => (
              <li key={tech} className="after:mx-2 after:content-['·'] last:after:content-none">
                {tech}
              </li>
            ))}
          </ul>
          <span className="text-primary mt-8 inline-flex items-center gap-2 text-sm font-medium">
            {labels.readCase}
            <ArrowUpRight className="ease-out-expo size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>

        <div className={cn("stage-scale md:col-span-7", flipped && "md:order-1")}>
          <Tilt>
            <DeviceStage
              project={project}
              locale={locale}
              className="transition-shadow duration-500 group-hover:shadow-2xl"
            />
          </Tilt>
        </div>
      </Link>
    </article>
  );
}
