// Maßstäblich aus Koordinaten gezeichnet (Breite, Länge).
const punkt = (lat: number, lng: number): [number, number] => [
  Math.round((lng - 8.98) * 0.6626 * 1420),
  Math.round((48.82 - lat) * 1420),
];

const linie = (koordinaten: [number, number][]) => {
  const p = koordinaten.map(([a, b]) => punkt(a, b));
  return p.slice(1, -1).reduce(
    (d, [x, y], i) => `${d} Q${x} ${y} ${(x + p[i + 2][0]) / 2} ${(y + p[i + 2][1]) / 2}`,
    `M${p[0][0]} ${p[0][1]}`
  ) + ` L${p[p.length - 1][0]} ${p[p.length - 1][1]}`;
};

const NECKAR = linie([
  [48.485, 8.95], [48.5175, 9.055], [48.534, 9.148], [48.5903, 9.238], [48.6266, 9.335],
  [48.673, 9.378], [48.711, 9.419], [48.738, 9.305], [48.79, 9.235], [48.83, 9.21],
]);
const ERMS = linie([
  [48.462, 9.43], [48.4925, 9.3986], [48.512, 9.368], [48.5299, 9.3467], [48.5378, 9.283], [48.565, 9.255], [48.5903, 9.238],
]);

const ORTE: { name: string; lat: number; lng: number; links?: boolean; tief?: number }[] = [
  { name: 'Stuttgart', lat: 48.7758, lng: 9.1829, links: true },
  { name: 'Nürtingen', lat: 48.6266, lng: 9.342 },
  { name: 'Metzingen', lat: 48.5378, lng: 9.283, links: true },
  { name: 'Reutlingen', lat: 48.4914, lng: 9.2043 },
  { name: 'Tübingen', lat: 48.5216, lng: 9.0576, tief: 22 },
  { name: 'Bad Urach', lat: 48.4925, lng: 9.3986 },
];

const Lageplan = ({ className }: { className?: string }) => {
  const [bx, by] = punkt(48.5318, 9.3528);
  return (
    <svg
      viewBox="0 0 560 520" className={className} role="img"
      aria-label="Lageplan: Dettingen an der Erms zwischen Metzingen und Bad Urach, südlich von Stuttgart"
    >
      <path d={NECKAR} fill="none" stroke="#8FB9D9" strokeWidth="9" strokeLinecap="round" />
      <path d={ERMS} fill="none" stroke="#8FB9D9" strokeWidth="5" strokeLinecap="round" />
      <text x="150" y="338" className="plantext" fontSize="19" fill="#34647F" fontStyle="italic">Neckar</text>
      {ORTE.map((o) => {
        const [x, y] = punkt(o.lat, o.lng);
        return (
          <g key={o.name}>
            <circle cx={x} cy={y} r="5.5" fill="#fff" stroke="#12262E" strokeWidth="2.5" />
            <text x={x + (o.links ? -13 : 13)} y={y + 7 + (o.tief ?? 0)} textAnchor={o.links ? 'end' : 'start'} className="plantext" fontSize="21" fill="#12262E">
              {o.name}
            </text>
          </g>
        );
      })}
      <g transform={`translate(${bx} ${by})`}>
        <path d="M-17 -11 V11 L0 0 Z" fill="#E2452F" />
        <path d="M17 -11 V11 L0 0 Z" fill="#2F6BEA" />
        <text x="26" y="-2" className="font-sans" fontSize="25" fontWeight="600" fill="#12262E">Dettingen</text>
        <text x="26" y="21" className="plantext" fontSize="19" fill="#12262E">an der Erms</text>
      </g>
    </svg>
  );
};

export default Lageplan;
