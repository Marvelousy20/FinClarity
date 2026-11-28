export function SectionIntro({
  index,
  label,
  title,
  description,
}: {
  index: string;
  label: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="eyebrow">
        {index}
        <span className="mx-2 text-foreground/25">/</span>
        {label}
      </p>
      <h2 className="mt-4 text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.05] tracking-[-0.03em] text-balance">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-muted-foreground">{description}</p>
      ) : null}
    </div>
  );
}
