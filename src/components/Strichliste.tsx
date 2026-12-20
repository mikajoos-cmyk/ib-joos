const Strichliste = ({ punkte, className = '' }: { punkte: string[]; className?: string }) => (
  <ul className={`space-y-2 ${className}`}>
    {punkte.map((p) => (
      <li key={p} className="flex gap-3">
        <span className="mt-[0.75em] h-[3px] w-4 shrink-0 bg-vorlauf" aria-hidden="true" />
        {p}
      </li>
    ))}
  </ul>
);

export default Strichliste;
