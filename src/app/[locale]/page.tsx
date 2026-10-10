import { getDictionary } from "@/i18n/dictionary";
import { projects } from "@/content/projects";
import { Hero } from "@/components/home/hero";
import { About } from "@/components/home/about";
import { Experience } from "@/components/home/experience";
import { Contact } from "@/components/home/contact";
import { ProjectRow } from "@/components/project-row";
import { SectionHeading } from "@/components/section-heading";

export default async function HomePage() {
  const { locale, dict } = await getDictionary();

  return (
    <>
      <Hero locale={locale} dict={dict.hero} />

      <section
        id="work"
        aria-labelledby="work-title"
        className="container-page scroll-mt-24 pt-24 pb-16 md:pt-32 md:pb-24"
      >
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <SectionHeading
            id="work-title"
            kicker={dict.work.kicker}
            before={dict.work.titleBefore}
            accent={dict.work.titleAccent}
            after={dict.work.titleAfter}
            className="md:col-span-7"
          />
          <p className="reveal text-muted-foreground max-w-md md:col-span-5 md:justify-self-end">{dict.work.intro}</p>
        </div>

        <div className="divide-border border-border mt-12 divide-y border-y md:mt-16">
          {projects.map((project, index) => (
            <ProjectRow key={project.slug} project={project} index={index} locale={locale} labels={dict.work} />
          ))}
        </div>
      </section>

      <About dict={dict.about} />
      <Experience dict={dict.experience} />
      <Contact dict={dict.contact} />
    </>
  );
}
