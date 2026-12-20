import { Link } from 'react-router-dom';
import type { Project } from '../lib/daten';

const Projektliste = ({ projekte }: { projekte: Project[] }) => (
  <ul className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
    {projekte.map((p) => (
      <li key={p.id}>
        <Link to={`/projekte/${p.id}`} className="group block">
          {p.image && (
            <img
              src={p.image}
              alt={`${p.title} in ${p.location}`}
              loading="lazy"
              className="aspect-[4/3] w-full rounded bg-himmel object-cover"
            />
          )}
          <h3 className="h-md mt-5 decoration-2 underline-offset-4 group-hover:underline">{p.title}</h3>
          <p className="mt-1 font-medium text-tusche/75">
            {[p.location, p.category, p.year].filter(Boolean).join(', ')}
          </p>
          <p className="mt-3">{p.description}</p>
        </Link>
      </li>
    ))}
  </ul>
);

export default Projektliste;
