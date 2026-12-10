export function SectionHeader({
  eyebrow,
  title,
  description,
  as = "h1",
  align = "center",
  goldTitle = true,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  as?: "h1" | "h2";
  align?: "center" | "right";
  goldTitle?: boolean;
}) {
  const Heading = as;
  const alignClass = align === "center" ? "text-center max-w-3xl mx-auto" : "text-right";

  return (
    <div className={`${alignClass} mb-12 md:mb-16`}>
      {eyebrow && (
        <span className="text-[#00F0FF] text-xs font-bold tracking-[.25em] block mb-3">{eyebrow}</span>
      )}
      <Heading
        className={`text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 ${
          goldTitle ? "gold-text" : "text-white"
        }`}
      >
        {title}
      </Heading>
      {description && (
        <p className="text-gray-400 text-sm sm:text-base md:text-lg leading-relaxed">{description}</p>
      )}
    </div>
  );
}
