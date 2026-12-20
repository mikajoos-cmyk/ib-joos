import { PHASEN } from '../content/leistungen';

const TON = ['#C3D1D5', '#E6A79C', '#DD7361', '#C3D1D5', '#CF3A25', '#8FB0F5', '#5F8BEB', '#1F55C4', '#C3D1D5'];

/** Die neun Leistungsphasen, Balkenbreite entspricht dem Honoraranteil nach § 55 HOAI. */
const Phasen = ({ ausfuehrlich }: { ausfuehrlich?: boolean }) => (
  <figure>
    <div className="flex h-16 overflow-hidden rounded sm:h-20" aria-hidden="true">
      {PHASEN.map((p, i) => (
        <div
          key={p.nr}
          style={{ width: `${p.anteil}%`, background: TON[i] }}
          className={`flex items-end border-r-2 border-white p-2 font-plan text-lg font-medium leading-none last:border-r-0 sm:p-3 sm:text-xl ${
            [4, 7].includes(i) ? 'text-white' : 'text-tusche'
          }`}
        >
          {p.anteil >= 5 && <span className={`whitespace-nowrap ${p.anteil < 17 ? 'hidden sm:inline' : ''}`}>{p.anteil} %</span>}
        </div>
      ))}
    </div>
    <ol className={`mt-8 grid gap-x-10 ${ausfuehrlich ? 'md:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>
      {PHASEN.map((p, i) => (
        <li key={p.nr} className="flex gap-4 border-t border-tusche/15 py-4">
          <span className="mt-1.5 h-4 w-4 shrink-0 rounded-sm" style={{ background: TON[i] }} aria-hidden="true" />
          <div>
            <h3 className="font-sans text-lg font-semibold leading-snug">
              {p.nr}. {p.name}
              {ausfuehrlich && <span className="font-medium text-tusche/70">, {p.anteil} %</span>}
            </h3>
            <p className="mt-1 leading-normal">{p.text}</p>
          </div>
        </li>
      ))}
    </ol>
    <figcaption className="mt-4 text-[0.9375rem] text-tusche/75">
      Leistungsphasen der Technischen Ausrüstung. Die Breite zeigt den Honoraranteil nach § 55 HOAI.
    </figcaption>
  </figure>
);

export default Phasen;
