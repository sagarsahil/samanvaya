type TermLineProps = {
  sanskrit: string;
  iast: string;
  english?: string;
};

export function TermLine({ sanskrit, iast, english }: TermLineProps) {
  return (
    <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm text-ink-soft">
      <span lang="sa" className="font-devanagari text-lg text-ink">
        {sanskrit}
      </span>
      <span className="italic tracking-wide">{iast}</span>
      {english ? <span>{english}</span> : null}
    </p>
  );
}
