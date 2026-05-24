import { cn } from "@/lib/utils";

type SectionTitleProps = {
  eyebrow?: string;
  title: string;
  text?: string;
  align?: "left" | "center";
};

export function SectionTitle({ eyebrow, title, text, align = "center" }: SectionTitleProps) {
  return (
    <div className={cn("mb-10", align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl")}>
      {eyebrow ? (
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-primary">{eyebrow}</p>
      ) : null}
      <h2 className="font-heading text-3xl font-semibold leading-tight text-foreground md:text-5xl">{title}</h2>
      {text ? <p className="mt-4 text-base leading-7 text-muted-foreground">{text}</p> : null}
    </div>
  );
}
