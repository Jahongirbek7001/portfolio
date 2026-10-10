import type { Dictionary } from "@/i18n/dictionary";
import { SectionHeading } from "@/components/section-heading";

export function Experience({ dict }: { dict: Dictionary["experience"] }) {
  return (
    <section id="experience" aria-labelledby="experience-title" className="container-page scroll-mt-24 py-24 md:py-32">
      <SectionHeading
        id="experience-title"
        kicker={dict.kicker}
        before={dict.titleBefore}
        accent={dict.titleAccent}
        after={dict.titleAfter}
      />

      <ol className="timeline-track relative mt-16 max-w-3xl md:ml-auto">
        <span aria-hidden className="bg-border absolute top-2 bottom-2 left-0 w-px" />
        <span aria-hidden className="timeline-fill bg-primary absolute top-2 bottom-2 left-0 w-px" />
        {dict.items.map((item) => (
          <li key={item.org} className="reveal relative pb-14 pl-8 last:pb-0 md:pl-12">
            <span
              aria-hidden
              className="border-background bg-primary absolute top-1.5 -left-[4.5px] size-2.5 rounded-full border-2"
            />
            <p className="text-muted-foreground font-mono text-xs">{item.period}</p>
            <h3 className="mt-3 text-xl font-semibold tracking-tight md:text-2xl">{item.role}</h3>
            <p className="text-primary mt-1">{item.org}</p>
            <p className="text-muted-foreground mt-3 max-w-xl text-pretty">{item.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
