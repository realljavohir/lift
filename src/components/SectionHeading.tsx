import { TextReveal } from "../motion";

export function SectionHeading({
  tag,
  title,
  align = "center",
  dark = false,
}: {
  tag: string;
  title: string;
  align?: "center" | "left";
  dark?: boolean;
}) {
  return (
    <div
      className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      <TextReveal
        as="p"
        text={tag}
        className="text-gold-600 uppercase tracking-[0.35em] text-xs font-medium mb-5"
      />
      <TextReveal
        as="h2"
        text={title}
        className={`font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.12] tracking-tight ${
          dark ? "text-white" : "text-neutral-900"
        }`}
      />
    </div>
  );
}
