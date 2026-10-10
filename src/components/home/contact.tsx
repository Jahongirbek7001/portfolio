import { ArrowUpRight, Copy, FileDown } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionary";
import { profile } from "@/content/profile";
import { CopyEmailButton } from "@/components/copy-email";
import { Magnetic } from "@/components/magnetic";
import { Accent } from "@/components/section-heading";

export function Contact({ dict }: { dict: Dictionary["contact"] }) {
  return (
    <section id="contact" aria-labelledby="contact-title" className="container-page scroll-mt-24 py-24 md:py-48">
      <div className="reveal">
        <p className="text-kicker text-muted-foreground mb-6">{dict.kicker}</p>
        <h2 id="contact-title" className="text-display-sm max-w-5xl text-balance">
          {dict.titleBefore} <Accent>{dict.titleAccent}</Accent> {dict.titleAfter}
        </h2>
        <p className="text-muted-foreground mt-8 max-w-lg text-lg">{dict.body}</p>
      </div>

      <div className="reveal mt-12 flex flex-wrap items-center gap-3">
        <Magnetic>
          <a
            href={`mailto:${profile.email}`}
            className="bg-primary text-primary-foreground inline-flex h-12 items-center gap-2 rounded-full px-6 font-medium transition-[filter] hover:brightness-110"
          >
            {profile.email}
            <ArrowUpRight className="size-4" />
          </a>
        </Magnetic>
        <CopyEmailButton
          email={profile.email}
          copied={dict.copied}
          failed={dict.copyFailed}
          className="border-border hover:bg-secondary inline-flex h-12 items-center gap-2 rounded-full border px-5 text-sm font-medium transition-colors"
        >
          <Copy className="size-4" />
          {dict.copyEmail}
        </CopyEmailButton>
        <a
          href={profile.resume}
          download="Jahongir_Xannazarov_CV.pdf"
          className="border-border hover:bg-secondary inline-flex h-12 items-center gap-2 rounded-full border px-5 text-sm font-medium transition-colors"
        >
          <FileDown className="size-4" />
          {dict.downloadCv}
        </a>
      </div>

      <ul className="reveal border-border mt-16 flex flex-wrap gap-x-10 gap-y-4 border-t pt-8">
        {profile.socials.map((social) => (
          <li key={social.label}>
            <a
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="group hover:text-primary inline-flex items-baseline gap-3 transition-colors"
            >
              <span className="text-kicker text-muted-foreground">{social.label}</span>
              <span className="font-medium">{social.handle}</span>
              <ArrowUpRight className="size-3.5 self-center opacity-50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
