export const FARBE = {
  vorlauf: '#E2452F',
  ruecklauf: '#2F6BEA',
  zuluft: '#17A2B8',
  abluft: '#8AA3AD',
  kaltwasser: '#1F9D63',
  warmwasser: '#E8833A',
  abwasser: '#9A6F44',
  strom: '#F2B01E',
  tusche: '#12262E',
} as const;

interface LeitungProps {
  d: string;
  farbe: string;
  breite?: number;
  /** Fließt das Medium entgegen der Zeichenrichtung? */
  zurueck?: boolean;
  still?: boolean;
}

/** Eine Leitung: farbiger Strang mit laufender Strömungsmarkierung. */
const Leitung = ({ d, farbe, breite = 5, zurueck, still }: LeitungProps) => (
  <>
    <path d={d} className="medium" stroke={farbe} strokeWidth={breite} />
    {!still && (
      <path
        d={d}
        className="stroemung"
        strokeWidth={Math.max(1.4, breite * 0.34)}
        style={zurueck ? { animationDirection: 'reverse' } : undefined}
      />
    )}
  </>
);

export default Leitung;
