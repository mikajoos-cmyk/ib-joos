import { Plus } from 'lucide-react';
import type { Frage } from '../content/leistungen';

const Fragen = ({ titel = 'Häufige Fragen', fragen }: { titel?: string; fragen: Frage[] }) => (
  <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
    <h2 className="h-lg">{titel}</h2>
    <div className="border-b border-tusche/20">
      {fragen.map((f, i) => (
        <details key={f.frage} open={i === 0} className="group border-t border-tusche/20">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
            <h3 className="font-sans text-xl font-semibold leading-snug">{f.frage}</h3>
            <Plus size={24} className="mt-0.5 shrink-0 text-vorlauf transition-transform group-open:rotate-45" aria-hidden="true" />
          </summary>
          <p className="max-w-2xl pb-7">{f.antwort}</p>
        </details>
      ))}
    </div>
  </div>
);

export default Fragen;
