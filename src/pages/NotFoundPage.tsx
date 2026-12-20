import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import PageHead from '../components/PageHead';

const NotFoundPage = () => (
  <Layout noindex meta={{ titel: 'Seite nicht gefunden | Ingenieurbüro Joos', text: '' }}>
    <PageHead titel="Diese Leitung führt ins Leere" ausschnitt="440 290 560 340">
      <p>Die Seite gibt es nicht oder nicht mehr. Von hier aus geht es weiter:</p>
      <p className="mt-6 flex flex-wrap gap-3">
        <Link to="/" className="btn btn-vorlauf">Zur Startseite</Link>
        <Link to="/leistungen" className="btn btn-linie">Leistungen ansehen</Link>
      </p>
    </PageHead>
  </Layout>
);

export default NotFoundPage;
