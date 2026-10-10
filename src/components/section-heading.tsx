import { cn } from "cn";

interface SectionHeadingProps {
  id?: string;
  kicker: string;
  before: string;
  accent: string;
  after?: string;
  className?: string;
}

/** Kicker + heading with a single serif-italic accent word. */
export function SectionHeading({ id, kicker, before, accent, after, className }: SectionHeadingProps) {
  return (
    <div className={cn("reveal", className)}>
      <p className="text-kicker text-muted-foreground mb-5">{kicker}</p>
      <h2 id={id} className="text-h1 max-w-3xl text-balance">
        {before} <Accent>{accent}</Accent>
        {after ? ` ${after}` : null}
      </h2>
    </div>
  );
}

export function Accent({ children }: { children: React.ReactNode }) {
  return <em className="text-primary font-serif font-normal tracking-normal">{children}</em>;
}
