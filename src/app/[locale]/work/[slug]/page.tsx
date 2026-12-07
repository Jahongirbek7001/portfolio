import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { getDictionary } from "@/i18n/dictionary";
import { getNextProject, getProject, projects, type Project, type Shot } from "@/content/projects";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { BrowserFrame, DeviceStage, PhoneFrame } from "@/components/device-stage";
import { FadeUp, LineReveal } from "@/components/line-reveal";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const { locale } = await getDictionary();
  const copy = project.copy[locale];
  return {
    title: project.name,
    description: copy.summary,
    alternates: {
      canonical: `/${locale}/work/${slug}`,
      languages: { en: `/en/work/${slug}`, uz: `/uz/work/${slug}` },
    },
  };
}

export default async function CaseStudyPage({ params }: PageProps<"/[locale]/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { locale, dict } = await getDictionary();
  const copy = project.copy[locale];
  const labels = dict.caseStudy;
  const next = getNextProject(slug);

  return (
    <article className="pt-28 md:pt-36">
      <header className="container-page">
        <FadeUp>
          <Link
            href={`/${locale}#work`}
            className="text-muted-foreground hover:text-foreground inline-flex items-center gap-2 font-mono text-xs transition-colors"
          >
            <ArrowLeft className="size-3.5" />
            {labels.back}
          </Link>
          <p className="text-kicker text-muted-foreground mt-10">
            {dict.work.platform[project.platform]} · {project.year}
          </p>
        </FadeUp>
        <h1 className={hasLongWord(project.name) ? "text-display-long mt-5" : "text-display mt-5"}>
          <LineReveal lines={[project.name]} startMs={80} />
        </h1>
        <FadeUp delayMs={240}>
          <p className="text-foreground/90 mt-6 max-w-2xl text-xl text-balance md:text-2xl">{copy.tagline}</p>
        </FadeUp>
      </header>

      <div className="container-page mt-12 md:mt-16">
        <DeviceStage project={project} locale={locale} preload size="hero" className="aspect-[4/3] md:aspect-[16/9]" />
      </div>

      <FactStrip project={project} locale={locale} labels={labels} platform={dict.work.platform[project.platform]} />

      <div className="container-page grid gap-y-20 py-24 md:grid-cols-12 md:py-32">
        <Section title={labels.problem}>
          <p className="text-foreground/90 text-xl leading-relaxed">{copy.problem}</p>
        </Section>

        <Section title={labels.contributions}>
          <ul className="max-w-[62ch] space-y-5">
            {copy.contributions.map((item, index) => (
              <li key={item} className="reveal text-foreground/85 grid grid-cols-[2.5rem_1fr] text-lg">
                <span className="text-primary pt-1 font-mono text-xs">{String(index + 1).padStart(2, "0")}</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section title={labels.decisions}>
          <div className="border-border bg-border grid gap-px overflow-hidden rounded-2xl border sm:grid-cols-2 sm:[&>*:last-child:nth-child(odd)]:col-span-2">
            {copy.decisions.map((decision) => (
              <div key={decision.title} className="reveal bg-background p-6 md:p-8">
                <h3 className="text-lg font-semibold tracking-tight">{decision.title}</h3>
                <p className="text-muted-foreground mt-3">{decision.body}</p>
              </div>
            ))}
          </div>
        </Section>
      </div>

      <Gallery title={labels.gallery} shots={project.gallery} locale={locale} />

      <NextProject project={next} locale={locale} label={labels.next} />
    </article>
  );
}

/** Names with a long unbreakable word (e.g. "DOCTR.EXPERT") overflow the display sizes, so they get a smaller scale. */
function hasLongWord(name: string): boolean {
  return name.split(" ").some((word) => word.length > 11);
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-6 md:col-span-12 md:grid-cols-12">
      <h2 className="text-kicker reveal text-muted-foreground md:col-span-3 md:pt-1.5">{title}</h2>
      <div className="md:col-span-9">{children}</div>
    </section>
  );
}

function FactStrip({
  project,
  locale,
  labels,
  platform,
}: {
  project: Project;
  locale: Locale;
  labels: Dictionary["caseStudy"];
  platform: string;
}) {
  const copy = project.copy[locale];
  const facts = [
    { term: labels.role, value: copy.role },
    { term: labels.period, value: copy.period },
    { term: labels.platform, value: platform },
  ];

  return (
    <dl className="container-page border-border mt-10 grid gap-8 border-b pb-10 sm:grid-cols-2 lg:grid-cols-4">
      {facts.map((fact) => (
        <div key={fact.term}>
          <dt className="text-kicker text-muted-foreground">{fact.term}</dt>
          <dd className="mt-2">{fact.value}</dd>
        </div>
      ))}
      <div>
        <dt className="text-kicker text-muted-foreground">{labels.links}</dt>
        <dd className="mt-2">
          {project.links.length > 0 ? (
            project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="text-primary inline-flex items-center gap-1 underline-offset-4 hover:underline"
              >
                {link.label}
                <ArrowUpRight className="size-3.5" />
              </a>
            ))
          ) : (
            <span className="text-muted-foreground">{labels.noPublicLink}</span>
          )}
        </dd>
      </div>
      <div className="sm:col-span-2 lg:col-span-4">
        <dt className="text-kicker text-muted-foreground">{labels.stack}</dt>
        <dd className="mt-3 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="border-border text-muted-foreground rounded-full border px-3 py-1 font-mono text-xs"
            >
              {tech}
            </span>
          ))}
        </dd>
      </div>
    </dl>
  );
}

function Gallery({ title, shots, locale }: { title: string; shots: Shot[]; locale: Locale }) {
  const phones = shots.filter((shot) => shot.kind === "phone");
  const wide = shots.filter((shot) => shot.kind !== "phone");

  return (
    <section aria-label={title} className="border-border border-t py-24 md:py-32">
      <h2 className="text-kicker container-page reveal text-muted-foreground">{title}</h2>

      {wide.length > 0 ? (
        <div className="container-page mt-10 grid gap-6 md:grid-cols-2">
          {wide.map((shot) =>
            shot.kind === "browser" ? (
              <BrowserFrame
                key={shot.src}
                shot={shot}
                locale={locale}
                sizes="(min-width: 768px) 560px, 92vw"
                className="reveal"
              />
            ) : (
              <figure key={shot.src} className="reveal border-border overflow-hidden rounded-xl border">
                <Image
                  src={shot.src}
                  width={shot.width}
                  height={shot.height}
                  alt={shot.alt[locale]}
                  sizes="(min-width: 768px) 600px, 100vw"
                  className="h-auto w-full"
                />
              </figure>
            ),
          )}
        </div>
      ) : null}

      {phones.length > 0 ? (
        <div
          role="region"
          aria-label={title}
          tabIndex={0}
          className="md:container-page focus-visible:ring-ring mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 outline-none focus-visible:ring-2 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible"
        >
          {phones.map((shot) => (
            <PhoneFrame
              key={shot.src}
              shot={shot}
              locale={locale}
              className="reveal w-[62vw] shrink-0 snap-center sm:w-[40vw] md:w-full"
            />
          ))}
        </div>
      ) : null}
    </section>
  );
}

function NextProject({ project, locale, label }: { project: Project; locale: Locale; label: string }) {
  return (
    <Link
      href={`/${locale}/work/${project.slug}`}
      prefetch
      className="group border-border hover:bg-card block border-t transition-colors"
    >
      <div className="container-page flex items-end justify-between gap-6 py-16 md:py-24">
        <div>
          <p className="text-kicker text-muted-foreground">{label}</p>
          <p
            className={`${hasLongWord(project.name) ? "text-display-sm-long" : "text-display-sm"} group-hover:text-primary mt-4 transition-colors`}
          >
            {project.name}
          </p>
          <p className="text-muted-foreground mt-3">{project.copy[locale].tagline}</p>
        </div>
        <ArrowRight className="text-muted-foreground ease-out-expo group-hover:text-primary mb-4 size-10 shrink-0 transition-transform duration-500 group-hover:translate-x-2" />
      </div>
    </Link>
  );
}
