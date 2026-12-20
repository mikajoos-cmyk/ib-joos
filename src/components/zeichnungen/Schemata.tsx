import { useState, type ReactNode } from 'react';
import Leitung, { FARBE as F } from './Leitung';

const Blatt = ({ titel, children }: { titel: string; children: ReactNode }) => (
  <svg viewBox="0 0 600 430" role="img" aria-label={titel} className="block h-auto w-full">
    {children}
  </svg>
);

const T = ({ x, y, a = 'start', children }: {
  x: number; y: number; a?: 'start' | 'middle' | 'end'; children: ReactNode;
}) => (
  <text x={x} y={y} textAnchor={a} className="plantext" fontSize="20" fill={F.tusche}>
    {children}
  </text>
);

const Kasten = ({ x, y, b, h, fuellung = '#fff' }: {
  x: number; y: number; b: number; h: number; fuellung?: string;
}) => <rect x={x} y={y} width={b} height={h} rx="3" fill={fuellung} stroke={F.tusche} strokeWidth="2.5" />;

/** Absperrventil, wie es im Anlagenschema gezeichnet wird. */
const Ventil = ({ x, y, stehend }: { x: number; y: number; stehend?: boolean }) => (
  <path
    d="M-12 -8 L12 8 V-8 L-12 8 Z"
    transform={`translate(${x} ${y})${stehend ? ' rotate(90)' : ''}`}
    fill="#fff" stroke={F.tusche} strokeWidth="2.5" strokeLinejoin="round"
  />
);

const Pumpe = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r="16" fill="#fff" stroke={F.tusche} strokeWidth="2.5" />
    <path d="M-7 -11 L14 0 L-7 11" fill="none" stroke={F.tusche} strokeWidth="2.5" strokeLinejoin="round" />
  </g>
);

const Heizkoerper = ({ x, y, fuellung = '#F6D3CC' }: { x: number; y: number; fuellung?: string }) => (
  <g>
    <rect x={x} y={y} width="84" height="54" rx="3" fill={fuellung} stroke={F.tusche} strokeWidth="2.5" style={{ transition: 'fill .4s' }} />
    {[14, 28, 42, 56, 70].map((i) => (
      <path key={i} d={`M${x + i} ${y + 7} v40`} stroke={F.tusche} strokeWidth="2" />
    ))}
  </g>
);

export const HeizungSchema = () => (
  <Blatt titel="Hydraulikschema: Wärmepumpe, Pufferspeicher, Pumpe und zwei Heizkörper mit Vorlauf und Rücklauf">
    <defs>
      <linearGradient id="puffer" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0.1" stopColor="#EE8A7B" />
        <stop offset="0.9" stopColor="#8FB0F5" />
      </linearGradient>
    </defs>
    <Leitung d="M118 176 H196" farbe={F.vorlauf} breite={6} />
    <Leitung d="M196 246 H118" farbe={F.ruecklauf} breite={6} />
    <Leitung d="M268 130 H506 V206" farbe={F.vorlauf} breite={6} />
    <Leitung d="M390 130 V206" farbe={F.vorlauf} breite={6} />
    <Leitung d="M568 260 V330 H300 V276 H268" farbe={F.ruecklauf} breite={6} />
    <Leitung d="M452 260 V330" farbe={F.ruecklauf} breite={6} />
    <Kasten x={18} y={156} b={100} h={110} />
    <circle cx="68" cy="211" r="30" fill="none" stroke={F.tusche} strokeWidth="2.5" />
    <path d="M50 225 L68 187 L86 225 Z" fill={F.tusche} />
    <rect x="196" y="104" width="72" height="198" rx="22" fill="url(#puffer)" stroke={F.tusche} strokeWidth="2.5" />
    <Pumpe x={325} y={130} />
    <Ventil x={390} y={172} stehend />
    <Ventil x={506} y={172} stehend />
    <Heizkoerper x={376} y={206} />
    <Heizkoerper x={492} y={206} />
    <T x={68} y={298} a="middle">Wärmepumpe</T>
    <T x={232} y={332} a="middle">Speicher</T>
    <T x={325} y={98} a="middle">Pumpe</T>
    <T x={590} y={118} a="end">Vorlauf</T>
    <T x={590} y={358} a="end">Rücklauf</T>
  </Blatt>
);

export const LueftungSchema = () => (
  <Blatt titel="Lüftungsgerät mit Wärmerückgewinnung: Außenluft und Abluft kreuzen sich im Wärmetauscher, ohne sich zu mischen">
    <defs>
      <linearGradient id="frisch" gradientUnits="userSpaceOnUse" x1="240" x2="360" y1="0" y2="0">
        <stop offset="0" stopColor="#5E9FE0" />
        <stop offset="1" stopColor="#E9795F" />
      </linearGradient>
      <linearGradient id="verbraucht" gradientUnits="userSpaceOnUse" x1="240" x2="360" y1="0" y2="0">
        <stop offset="0" stopColor="#93A9B3" />
        <stop offset="1" stopColor="#E8A24C" />
      </linearGradient>
    </defs>
    <Kasten x={120} y={110} b={360} h={210} />
    <path d="M300 125 L390 215 L300 305 L210 215 Z" fill="#EEF3F4" stroke={F.tusche} strokeWidth="2.5" />
    {[-60, -40, -20, 0, 20, 40, 60].map((i) => (
      <path key={i} d={`M${300 + i} ${215 - (90 - Math.abs(i))} V${215 + (90 - Math.abs(i))}`} stroke="#B9C8CD" strokeWidth="1.5" />
    ))}
    <Leitung d="M10 162 H247 L353 268 H590" farbe="url(#frisch)" breite={22} />
    <Leitung d="M590 162 H353 L247 268 H10" farbe="url(#verbraucht)" breite={22} />
    {[[164, 162], [436, 162]].map(([x, y]) => (
      <path key={x} d={`M${x - 7} ${y - 26} l14 9 l-14 9 l14 9 l-14 9 l14 9 l-14 7`} fill="none" stroke={F.tusche} strokeWidth="2.5" />
    ))}
    {[[164, 268], [436, 268]].map(([x, y]) => (
      <g key={x} transform={`translate(${x} ${y})`}>
        <circle r="22" fill="#fff" stroke={F.tusche} strokeWidth="2.5" />
        <path d="M0 0 C-4 -16 12 -18 10 -10 Z M0 0 C16 4 10 18 4 14 Z M0 0 C-12 12 -20 0 -14 -4 Z" fill={F.tusche} />
      </g>
    ))}
    <T x={10} y={136}>Außenluft</T>
    <T x={10} y={312}>Fortluft</T>
    <T x={590} y={136} a="end">Abluft</T>
    <T x={590} y={312} a="end">Zuluft</T>
    <T x={300} y={92} a="middle">Wärmetauscher</T>
    <T x={300} y={360} a="middle">Filter oben, Ventilatoren unten</T>
  </Blatt>
);

export const SanitaerSchema = () => (
  <Blatt titel="Strangschema über drei Geschosse mit Trinkwasser kalt, warm, Zirkulation und Abwasser">
    <g fill={F.tusche}>
      {[140, 245, 350].map((y) => (
        <rect key={y} x="120" y={y} width="400" height="8" />
      ))}
    </g>
    <Leitung d="M10 400 H226 V92" farbe={F.kaltwasser} breite={6} />
    <Leitung d="M150 378 H248 V104" farbe={F.warmwasser} breite={6} />
    <path d="M248 104 H270 V392 H150" fill="none" stroke={F.warmwasser} strokeWidth="3" strokeDasharray="9 6" />
    <Leitung d="M420 112 V390 L590 408" farbe={F.abwasser} breite={10} />
    <path d="M420 112 V30" fill="none" stroke={F.abwasser} strokeWidth="4" strokeDasharray="9 6" />
    <Kasten x={86} y={362} b={64} h={46} fuellung="#FBE3D0" />
    {[0, 105, 210].map((d) => (
      <g key={d}>
        <Leitung d={`M226 ${92 + d} H310`} farbe={F.kaltwasser} breite={4} />
        <Leitung d={`M248 ${104 + d} H310`} farbe={F.warmwasser} breite={4} />
        <path d={`M338 ${116 + d} V${124 + d} H420 M486 ${130 + d} H420`} fill="none" stroke={F.abwasser} strokeWidth="6" />
        <g fill="#fff" stroke={F.tusche} strokeWidth="2.5" strokeLinejoin="round">
          <path d={`M308 ${88 + d} h60 c0 20 -14 28 -30 28 s-30 -8 -30 -28 z`} />
          <path d={`M452 ${130 + d} v-26 h46 c0 16 -10 22 -20 26 z M498 ${104 + d} v-22 h-12 v22`} />
        </g>
        <Ventil x={288} y={92 + d} />
      </g>
    ))}
    <T x={10} y={386}>kalt</T>
    <T x={118} y={392} a="middle">warm</T>
    <T x={286} y={384}>Zirkulation</T>
    <T x={590} y={392} a="end">Abwasser</T>
    <T x={436} y={46}>Entlüftung über Dach</T>
  </Blatt>
);

export const EnergieSchema = () => (
  <Blatt titel="Energieflüsse: Photovoltaik und Netz versorgen Haushalt, Batterie und Wärmepumpe; die Wärmepumpe nutzt zusätzlich Umweltwärme">
    <Leitung d="M140 92 H236" farbe={F.strom} breite={9} />
    <Leitung d="M360 92 H460" farbe={F.strom} breite={9} />
    <Leitung d="M298 138 V276" farbe={F.strom} breite={9} />
    <Leitung d="M140 204 H292" farbe={F.strom} breite={5} />
    <Leitung d="M140 320 H232" farbe={F.kaltwasser} breite={16} />
    <Leitung d="M364 320 H460" farbe={F.vorlauf} breite={22} />
    {([
      [14, 56, 126, 72, 'Photovoltaik'],
      [14, 168, 126, 72, 'Stromnetz'],
      [14, 284, 126, 72, 'Umweltwärme'],
      [232, 46, 132, 92, 'Speicher'],
      [232, 274, 132, 92, 'Wärmepumpe'],
      [460, 56, 126, 72, 'Haushalt'],
      [460, 284, 126, 72, 'Heizwärme'],
    ] as const).map(([x, y, b, h, name]) => (
      <g key={name}>
        <Kasten x={x} y={y} b={b} h={h} />
        <T x={x + b / 2} y={y + h / 2 + 7} a="middle">{name}</T>
      </g>
    ))}
    <T x={322} y={210}>eigener Strom zuerst</T>
  </Blatt>
);

export const HeizlastSchema = () => (
  <Blatt titel="Wärmeverluste eines Raums über Dach, Wand, Fenster, Boden und Lüftung">
    <rect x="150" y="110" width="300" height="216" fill="#FBE3DD" stroke={F.tusche} strokeWidth="16" />
    <rect x="441" y="166" width="18" height="86" fill="#BFE0E8" stroke={F.tusche} strokeWidth="2.5" />
    <g fill="none" stroke={F.vorlauf}>
      <path d="M300 92 V44" strokeWidth="16" />
      <path d="M134 236 H86" strokeWidth="12" />
      <path d="M470 194 H520" strokeWidth="26" />
      <path d="M300 344 V384" strokeWidth="9" />
      <path d="M470 290 H520" strokeWidth="18" />
    </g>
    <g fill={F.vorlauf}>
      <path d="M280 46 H320 L300 18 Z" />
      <path d="M88 219 V253 L62 236 Z" />
      <path d="M518 170 V218 L554 194 Z" />
      <path d="M286 382 H314 L300 402 Z" />
      <path d="M518 272 V308 L546 290 Z" />
    </g>
    <Heizkoerper x={208} y={254} fuellung="#fff" />
    <T x={300} y={196} a="middle">Soll: 20 °C</T>
    <T x={332} y={50}>Dach</T>
    <T x={98} y={208} a="middle">Wand</T>
    <T x={518} y={156} a="middle">Fenster</T>
    <T x={526} y={344} a="middle">Lüftung</T>
    <T x={332} y={392}>Boden</T>
  </Blatt>
);

/** Umschaltbare Darstellung: Heizungsnetz ohne und mit hydraulischem Abgleich. */
export const AbgleichSchema = () => {
  const [abgeglichen, setAbgeglichen] = useState(false);
  const raeume = abgeglichen
    ? [['passt', 6, '#F3B3A7'], ['passt', 6, '#F3B3A7'], ['passt', 6, '#F3B3A7']] as const
    : [['zu warm', 13, '#E2452F'], ['passt', 6, '#F3B3A7'], ['zu kühl', 2.5, '#D6E2F7']] as const;

  return (
    <div>
      <div className="mb-4 inline-flex rounded border-[1.5px] border-tusche p-1" role="group" aria-label="Zustand des Heizungsnetzes">
        {[false, true].map((wert) => (
          <button
            key={String(wert)}
            type="button"
            aria-pressed={abgeglichen === wert}
            onClick={() => setAbgeglichen(wert)}
            className={`min-h-11 rounded-sm px-4 font-sans font-semibold transition-colors ${
              abgeglichen === wert ? 'bg-tusche text-white' : 'text-tusche hover:bg-himmel'
            }`}
          >
            {wert ? 'Mit Abgleich' : 'Ohne Abgleich'}
          </button>
        ))}
      </div>
      <Blatt titel={`Heizungsnetz ${abgeglichen ? 'mit hydraulischem' : 'ohne hydraulischen'} Abgleich: ${raeume.map((r) => r[0]).join(', ')}`}>
        <Leitung d="M20 110 H548" farbe={F.vorlauf} breite={8} />
        <Leitung d="M580 330 H20" farbe={F.ruecklauf} breite={8} />
        {raeume.map(([text, breite, farbe], i) => {
          const x = 130 + i * 168;
          return (
            <g key={i}>
              <Leitung d={`M${x + 14} 110 V196`} farbe={F.vorlauf} breite={breite} />
              <Leitung d={`M${x + 70} 250 V330`} farbe={F.ruecklauf} breite={breite} />
              <Ventil x={x + 14} y={152} stehend />
              <Heizkoerper x={x} y={196} fuellung={farbe} />
              <T x={x + 42} y={368} a="middle">{`Raum ${i + 1}`}</T>
              <T x={x + 42} y={394} a="middle">{text}</T>
            </g>
          );
        })}
        <Pumpe x={62} y={110} />
        <T x={62} y={76} a="middle">Pumpe</T>
      </Blatt>
    </div>
  );
};

export const SCHEMA: Record<string, () => JSX.Element> = {
  heizungsplanung: HeizungSchema,
  lueftungsplanung: LueftungSchema,
  lueftungskonzept: LueftungSchema,
  sanitaerplanung: SanitaerSchema,
  energiekonzept: EnergieSchema,
  heizlastberechnung: HeizlastSchema,
  'hydraulischer-abgleich': AbgleichSchema,
};
