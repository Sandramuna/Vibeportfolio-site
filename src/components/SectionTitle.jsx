function SectionTitle({ eyebrow, title, description }) {
  return (
    <div className="max-w-2xl space-y-3">
      <p className="font-display text-sm uppercase tracking-[0.3em] text-accent">{eyebrow}</p>
      <h2 className="text-3xl font-semibold tracking-tight text-black sm:text-4xl">{title}</h2>
      {description ? <p className="text-base leading-7 text-black/70">{description}</p> : null}
    </div>
  );
}

export default SectionTitle;
