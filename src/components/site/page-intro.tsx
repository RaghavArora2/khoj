export function PageIntro({
  kicker,
  title,
  children,
}: {
  kicker: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16 md:px-16 md:py-24">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-saffron">{kicker}</p>
      <h1 className="font-display mt-4 text-4xl md:text-6xl">{title}</h1>
      {children ? <div className="mt-6 space-y-4 text-bone/70">{children}</div> : null}
    </div>
  );
}
