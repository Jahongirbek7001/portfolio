import Image from "next/image";
import type { Dictionary } from "@/i18n/dictionary";
import { profile, skillGroups, type SkillGroupKey } from "@/content/profile";
import { SectionHeading } from "@/components/section-heading";

const groupOrder: SkillGroupKey[] = ["web", "mobile", "backend", "tooling"];

export function About({ dict }: { dict: Dictionary["about"] }) {
  return (
    <section id="about" aria-labelledby="about-title" className="container-page scroll-mt-24 py-24 md:py-32">
      <SectionHeading
        id="about-title"
        kicker={dict.kicker}
        before={dict.titleBefore}
        accent={dict.titleAccent}
        after={dict.titleAfter}
      />

      <div className="mt-16 grid gap-12 md:grid-cols-12 md:gap-16">
        <div className="reveal text-muted-foreground space-y-5 text-lg leading-relaxed text-pretty md:col-span-7">
          {dict.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <figure className="reveal relative md:col-span-5">
          <div className="border-border bg-card relative aspect-[4/5] overflow-hidden rounded-2xl border">
            <Image
              src={profile.portrait}
              alt={dict.portraitAlt}
              fill
              sizes="(min-width: 768px) 400px, 100vw"
              className="object-cover contrast-110 grayscale transition-[filter] duration-700 hover:grayscale-0"
            />
            <div aria-hidden className="bg-primary/10 absolute inset-0 mix-blend-color" />
          </div>
        </figure>
      </div>

      <div className="border-border mt-20 grid gap-10 border-t pt-12 sm:grid-cols-2 lg:grid-cols-5">
        <h3 className="text-kicker text-muted-foreground lg:col-span-5">{dict.skillsTitle}</h3>
        {groupOrder.map((key) => (
          <SkillList key={key} title={dict.skillGroups[key]} items={skillGroups[key]} />
        ))}
        <SkillList title={dict.languagesTitle} items={dict.languages} />
      </div>
    </section>
  );
}

function SkillList({ title, items }: { title: string; items: readonly string[] }) {
  return (
    <div className="reveal">
      <h4 className="mb-4 text-sm font-medium">{title}</h4>
      <ul className="text-muted-foreground space-y-1.5 font-mono text-[13px]">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
