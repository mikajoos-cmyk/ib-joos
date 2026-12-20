import type { ReactNode } from 'react';
import Leitung, { FARBE as F } from './Leitung';

export type Gewerk = 'heizung' | 'lueftung' | 'sanitaer' | 'energie';

interface GebaeudeProps {
  /** Hervorgehobenes Gewerk; ohne Angabe laufen alle Leitungen gleichwertig. */
  aktiv?: Gewerk | null;
  viewBox?: string;
  beschriftung?: boolean;
  className?: string;
}

const Schild = ({ x, y, zu, anker = 'start', hell, children }: {
  x: number; y: number; zu: [number, number]; anker?: 'start' | 'end'; hell?: boolean; children: string;
}) => (
  <g>
    <path
      d={`M${anker === 'start' ? x - 6 : x + 6} ${y - 5} L${zu[0]} ${zu[1]}`}
      stroke={hell ? '#fff' : F.tusche} strokeWidth="1.25" fill="none" opacity="0.75"
    />
    <circle cx={zu[0]} cy={zu[1]} r="3" fill={hell ? '#fff' : F.tusche} />
    <text x={x} y={y} textAnchor={anker} className="plantext" fontSize="17" fill={hell ? '#fff' : F.tusche}>
      {children}
    </text>
  </g>
);

const Heizkoerper = ({ x, y }: { x: number; y: number }) => (
  <g>
    <rect x={x} y={y} width="66" height="32" rx="2" fill="#F6D3CC" stroke={F.tusche} strokeWidth="2" />
    {[11, 22, 33, 44, 55].map((i) => (
      <path key={i} d={`M${x + i} ${y + 4} v24`} stroke={F.tusche} strokeWidth="1.5" />
    ))}
  </g>
);

const Ebene = ({ an, children }: { an: boolean; children: ReactNode }) => (
  <g style={{ opacity: an ? 1 : 0.13, transition: 'opacity .35s' }}>{children}</g>
);

/**
 * Gebäudeschnitt mit allen haustechnischen Gewerken. Himmel, Albtrauf und
 * Erdreich sind bewusst weit über die viewBox hinaus gezeichnet, damit sie bei
 * `overflow: visible` die ganze Sektion füllen.
 */
const Gebaeude = ({ aktiv = null, viewBox = '410 40 780 810', beschriftung, className }: GebaeudeProps) => {
  return (
    <svg
      viewBox={viewBox}
      className={className}
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Schnitt durch ein Wohngebäude mit Heizung, Lüftung, Sanitär- und Stromleitungen"
    >
      {/* Albtrauf */}
      <path
        d="M-3000 560 V452 C-2200 430 -1500 470 -900 440 C-640 428 -520 452 -380 448 L-250 452 C-190 456 -150 500 -70 512 C40 528 200 520 440 530 L1160 520 C1300 500 1400 470 1480 420 C1540 384 1600 380 1700 378 L2300 372 L4600 400 V560 Z"
        fill="#D3DEE1"
      />
      <path
        d="M-3000 560 V520 C-1400 500 -400 530 100 536 C500 540 1000 548 1240 528 C1500 506 1800 500 4600 520 V560 Z"
        fill="#C3D1D5"
      />
      {/* Erdreich */}
      <rect x="-3000" y="560" width="7600" height="1400" fill={F.tusche} />

      {/* Baukörper (geschnitten) */}
      <path d="M396 306 L800 116 L1204 306 L1198 320 L1160 302 V760 H440 V302 L402 320 Z" fill={F.tusche} />
      <g fill="#FFFFFF">
        <path d="M492 288 L800 143 L1108 288 Z" />
        <rect x="456" y="302" width="688" height="118" />
        <rect x="456" y="434" width="688" height="118" />
        <rect x="456" y="568" width="688" height="176" fill="#EEF3F4" />
      </g>
      {/* Innenwände */}
      <g fill={F.tusche}>
        <rect x="694" y="302" width="7" height="118" />
        <rect x="694" y="434" width="7" height="118" />
        <rect x="922" y="302" width="7" height="118" />
        <rect x="922" y="434" width="7" height="118" />
        <rect x="960" y="568" width="7" height="96" />
      </g>
      {/* Fenster */}
      <g fill="#BFE0E8">
        {[328, 460].map((y) => (
          <g key={y}>
            <rect x="440" y={y} width="16" height="52" />
            <rect x="1144" y={y} width="16" height="52" />
          </g>
        ))}
      </g>
      {/* Einrichtung */}
      <g fill="none" stroke="#9FB1B8" strokeWidth="2" strokeLinejoin="round">
        <path d="M590 418 V392 H682 V418 M590 404 H682 M590 392 V376" />
        <path d="M584 550 V526 H596 V514 H666 V526 H678 V550 Z M596 526 V536 H666 V526" />
        <path d="M968 550 V518 M1052 550 V518 M958 518 H1062 M984 518 V504 H1012 V518" />
        <path d="M980 418 V384 M1046 418 V384 M972 384 H1054 M1004 384 V362 H1034 V384" />
      </g>

      <Ebene an={!aktiv || aktiv === 'lueftung'}>
        <Leitung d="M776 92 V232" farbe={F.zuluft} breite={11} />
        <Leitung d="M824 92 V232" farbe={F.abluft} breite={11} zurueck />
        <Leitung d="M776 278 V318 H560" farbe={F.zuluft} breite={10} />
        <Leitung d="M776 318 H1044" farbe={F.zuluft} breite={10} />
        <Leitung d="M776 318 V476 H560" farbe={F.zuluft} breite={10} />
        <Leitung d="M776 476 H1044" farbe={F.zuluft} breite={10} />
        <Leitung d="M824 278 V354 H846" farbe={F.abluft} breite={10} zurueck />
        <Leitung d="M824 354 V500 H846" farbe={F.abluft} breite={10} zurueck />
        {[[560, 318], [1044, 318], [560, 476], [1044, 476]].map(([x, y]) => (
          <path key={`${x}${y}`} d={`M${x - 10} ${y - 5} h20 l8 20 h-36 z`} fill={F.zuluft} />
        ))}
        {[354, 500].map((y) => (
          <path key={y} d={`M846 ${y - 11} v22 l12 5 v-32 z`} fill={F.abluft} />
        ))}
        <path d="M760 78 H792 L776 94 Z" fill={F.zuluft} />
        <path d="M810 92 L824 78 L838 92 Z" fill={F.abluft} />
        <rect x="744" y="228" width="112" height="54" fill="#fff" stroke={F.tusche} strokeWidth="3" />
        <path d="M776 231 L824 279 M824 231 L776 279" stroke={F.tusche} strokeWidth="2" />
      </Ebene>

      <Ebene an={!aktiv || aktiv === 'heizung'}>
        <Leitung d="M526 744 V816 A12 12 0 0 1 514 828" farbe={F.vorlauf} zurueck />
        <Leitung d="M502 744 V816 A12 12 0 0 0 514 828" farbe={F.ruecklauf} />
        <Leitung d="M568 682 H612" farbe={F.vorlauf} />
        <Leitung d="M612 726 H568" farbe={F.ruecklauf} />
        <Leitung d="M672 634 H716 V450 H484 V384" farbe={F.vorlauf} />
        <Leitung d="M716 586 H484 V516" farbe={F.vorlauf} />
        <Leitung d="M716 450 H1076 V384" farbe={F.vorlauf} />
        <Leitung d="M716 586 H1076 V516" farbe={F.vorlauf} />
        <Leitung d="M530 412 V462 H732 V726 H672" farbe={F.ruecklauf} />
        <Leitung d="M530 544 V598 H732" farbe={F.ruecklauf} />
        <Leitung d="M1122 412 V462 H732" farbe={F.ruecklauf} />
        <Leitung d="M1122 544 V598 H732" farbe={F.ruecklauf} />
        <Heizkoerper x={474} y={380} />
        <Heizkoerper x={474} y={512} />
        <Heizkoerper x={1066} y={380} />
        <Heizkoerper x={1066} y={512} />
        <rect x="478" y="654" width="90" height="90" rx="3" fill="#fff" stroke={F.tusche} strokeWidth="3" />
        <circle cx="523" cy="699" r="25" fill="none" stroke={F.tusche} strokeWidth="2.5" />
        <path d="M508 711 L523 679 L538 711 Z" fill={F.tusche} />
        <linearGradient id="speicher" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.15" stopColor="#EE8A7B" />
          <stop offset="0.9" stopColor="#8FB0F5" />
        </linearGradient>
        <rect x="612" y="612" width="60" height="132" rx="16" fill="url(#speicher)" stroke={F.tusche} strokeWidth="3" />
      </Ebene>

      <Ebene an={!aktiv || aktiv === 'sanitaer'}>
        <Leitung d="M4600 640 H898 V388" farbe={F.kaltwasser} />
        <Leitung d="M642 612 V606 H884 V388" farbe={F.warmwasser} breite={4} />
        <Leitung d="M898 388 H872" farbe={F.kaltwasser} />
        <Leitung d="M898 518 H872" farbe={F.kaltwasser} />
        <Leitung d="M912 400 V772 L4600 852" farbe={F.abwasser} breite={7} />
        <g fill="#fff" stroke={F.tusche} strokeWidth="2.5" strokeLinejoin="round">
          <path d="M836 386 H876 C876 400 868 404 856 404 C844 404 836 400 836 386 Z M856 404 V420" />
          <path d="M836 516 H876 C876 530 868 534 856 534 C844 534 836 530 836 516 Z M856 534 V552" />
          <path d="M742 419 V400 H772 C772 412 766 415 760 419 Z M742 400 V382 H750 V400" />
          <path d="M742 551 V532 H772 C772 544 766 547 760 551 Z M742 532 V514 H750 V532" />
          <circle cx="1104" cy="640" r="15" />
        </g>
        <path d="M1104 640 l7 -8" stroke={F.tusche} strokeWidth="2.5" />
      </Ebene>

      <Ebene an={!aktiv || aktiv === 'energie'}>
        {[0, 1, 2, 3].map((i) => (
          <path
            key={i}
            d={`M${864 + i * 66} ${133 + i * 31} l58 27.3`}
            stroke={F.ruecklauf} strokeWidth="9" opacity="0.9"
          />
        ))}
        <Leitung d="M1122 252 L1132 262 V690 H1112" farbe={F.strom} breite={4} />
        <Leitung d="M1040 704 H980 V576 H544 V654" farbe={F.strom} breite={4} />
        <rect x="1040" y="672" width="72" height="72" rx="3" fill="#fff" stroke={F.tusche} strokeWidth="3" />
        <path d="M1080 682 L1062 712 H1076 L1070 734 L1092 702 H1077 Z" fill={F.strom} />
      </Ebene>

      {beschriftung && (
        <g className="schilder">
          <Schild x={664} y={118} anker="end" zu={[756, 240]}>Lüftungsgerät</Schild>
          <Schild x={1030} y={132} zu={[984, 186]}>Photovoltaik</Schild>
          <Schild x={458} y={800} anker="end" hell zu={[484, 738]}>Wärmepumpe</Schild>
          <Schild x={580} y={806} hell zu={[528, 800]}>Erdsonde</Schild>
          <Schild x={700} y={806} hell zu={[642, 738]}>Speicher</Schild>
        </g>
      )}
    </svg>
  );
};

export default Gebaeude;
