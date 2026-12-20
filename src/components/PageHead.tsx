import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import Gebaeude, { type Gewerk } from './zeichnungen/Gebaeude';

interface PageHeadProps {
  titel: string;
  children?: ReactNode;
  /** Ausschnitt des Gebäudeschnitts rechts im Seitenkopf */
  ausschnitt?: string;
  gewerk?: Gewerk;
  zurueck?: { name: string; pfad: string };
}

const PageHead = ({ titel, children, ausschnitt, gewerk, zurueck }: PageHeadProps) => (
  <section className="overflow-hidden bg-himmel">
    <div className="wrap grid lg:grid-cols-[minmax(0,1fr)_minmax(0,27rem)] lg:gap-14">
      <div className="pb-12 pt-8 lg:pb-20 lg:pt-14">
        {zurueck && (
          <nav aria-label="Brotkrumen" className="mb-5">
            <Link to={zurueck.pfad} className="textlink">{zurueck.name}</Link>
          </nav>
        )}
        <h1 className="h-xl max-w-[18ch] hyphens-manual">{titel}</h1>
        {children && <div className="lead mt-6 max-w-2xl">{children}</div>}
      </div>
      {ausschnitt && (
        <div className="relative hidden lg:block" aria-hidden="true">
          <div className="absolute inset-0 overflow-hidden">
            <Gebaeude viewBox={ausschnitt} aktiv={gewerk} className="h-full w-full [&_.schilder]:hidden" />
          </div>
        </div>
      )}
    </div>
  </section>
);

export default PageHead;
