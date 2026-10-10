"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ArrowRight, Copy, FileDown, Home, Languages, Mail, SunMoon, User } from "lucide-react";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { localizedPath } from "@/i18n/routing";
import { useCommandMenu } from "@/components/providers";
import { useCopyEmail } from "@/components/copy-email";
import { useThemeSwitch } from "@/components/theme-toggle";

interface CommandMenuProps {
  locale: Locale;
  otherLocale: Locale;
  labels: Dictionary["command"];
  nav: Dictionary["nav"];
  projects: { slug: string; name: string }[];
  email: string;
  resume: string;
  copiedMessage: string;
  copyFailedMessage: string;
}

export function CommandMenu(props: CommandMenuProps) {
  const { locale, otherLocale, labels, nav, projects, email, resume } = props;
  const { open, setOpen } = useCommandMenu();
  const router = useRouter();
  const pathname = usePathname();
  const copyEmail = useCopyEmail(email, { copied: props.copiedMessage, failed: props.copyFailedMessage });
  const switchTheme = useThemeSwitch();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOpen(!open);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, setOpen]);

  const run = (action: () => void) => {
    setOpen(false);
    action();
  };

  return (
    <CommandDialog open={open} onOpenChange={setOpen} title={nav.search} description={labels.placeholder}>
      <Command>
        <CommandInput placeholder={labels.placeholder} />
        <CommandList>
          <CommandEmpty>{labels.empty}</CommandEmpty>

          <CommandGroup heading={labels.navigation}>
            <CommandItem onSelect={() => run(() => router.push(`/${locale}`))}>
              <Home />
              {nav.home}
            </CommandItem>
            <CommandItem onSelect={() => run(() => router.push(`/${locale}#about`))}>
              <User />
              {nav.about}
            </CommandItem>
            <CommandItem onSelect={() => run(() => router.push(`/${locale}#contact`))}>
              <Mail />
              {nav.contact}
            </CommandItem>
          </CommandGroup>

          <CommandSeparator />

          <CommandGroup heading={labels.projects}>
            {projects.map((project) => (
              <CommandItem
                key={project.slug}
                value={`project ${project.name}`}
                onSelect={() => run(() => router.push(`/${locale}/work/${project.slug}`))}
              >
                <ArrowRight />
                {project.name}
              </CommandItem>
            ))}
          </CommandGroup>

          <CommandSeparator />

          <CommandGroup heading={labels.actions}>
            <CommandItem onSelect={() => run(copyEmail)}>
              <Copy />
              {labels.copyEmail}
              <CommandShortcut>{email}</CommandShortcut>
            </CommandItem>
            <CommandItem onSelect={() => run(() => window.open(resume, "_blank", "noopener"))}>
              <FileDown />
              {labels.downloadCv}
            </CommandItem>
            <CommandItem onSelect={() => run(() => switchTheme())}>
              <SunMoon />
              {labels.toggleTheme}
            </CommandItem>
            <CommandItem onSelect={() => run(() => router.push(localizedPath(pathname, otherLocale)))}>
              <Languages />
              {labels.switchLanguage}
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    </CommandDialog>
  );
}
