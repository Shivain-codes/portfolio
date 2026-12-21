import { Reveal, HeadingReveal } from "./reveal";
export function SectionHeading({
  title,
  subtitle,
  align = "left",
  dark = false,
}: {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  dark?: boolean;
}) {
  return (
    <div
      className={`section-heading ${align === "center" ? "center" : ""} ${dark ? "light" : ""}`}
    >
      <HeadingReveal text={title} />
      {subtitle && (
        <Reveal delay={0.1}>
          <p>{subtitle}</p>
        </Reveal>
      )}
    </div>
  );
}
