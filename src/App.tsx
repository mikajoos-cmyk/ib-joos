import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import LeistungenPage from './pages/LeistungenPage';
import LeistungDetailPage from './pages/LeistungDetailPage';
import TgaPlanerPage from './pages/TgaPlanerPage';
import ProjektePage from './pages/ProjektePage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import UeberUnsPage from './pages/UeberUnsPage';
import KarrierePage from './pages/KarrierePage';
import JobDetailPage from './pages/JobDetailPage';
import KontaktPage from './pages/KontaktPage';
import ImpressumPage from './pages/ImpressumPage';
import DatenschutzPage from './pages/DatenschutzPage';
import NotFoundPage from './pages/NotFoundPage';

// Der Verwaltungsbereich wird nur bei Bedarf geladen.
const AdminLoginPage = lazy(() => import('./pages/AdminLoginPage'));
const AdminDashboardPage = lazy(() => import('./pages/AdminDashboardPage'));

/** Ohne Router, damit Browser und Prerendering jeweils ihren eigenen verwenden. */
const App = () => (
  <Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/leistungen" element={<LeistungenPage />} />
    <Route path="/leistungen/:slug" element={<LeistungDetailPage />} />
    <Route path="/tga-planer" element={<TgaPlanerPage />} />
    <Route path="/projekte" element={<ProjektePage />} />
    <Route path="/projekte/:id" element={<ProjectDetailPage />} />
    <Route path="/ueber-uns" element={<UeberUnsPage />} />
    <Route path="/karriere" element={<KarrierePage />} />
    <Route path="/karriere/:id" element={<JobDetailPage />} />
    <Route path="/kontakt" element={<KontaktPage />} />
    <Route path="/impressum" element={<ImpressumPage />} />
    <Route path="/datenschutz" element={<DatenschutzPage />} />
    <Route path="/admin/login" element={<Suspense fallback={null}><AdminLoginPage /></Suspense>} />
    <Route path="/admin/dashboard" element={<Suspense fallback={null}><AdminDashboardPage /></Suspense>} />
    <Route path="/admin/*" element={<Navigate to="/admin/login" replace />} />
    <Route path="*" element={<NotFoundPage />} />
  </Routes>
);

export default App;
