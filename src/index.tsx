import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './fonts';
import './index.css';

const wurzel = document.getElementById('app')!;
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Vorgerenderte Seiten übernehmen, sonst (Entwicklung, Detailseiten, Verwaltung) neu aufbauen.
if (wurzel.firstElementChild) hydrateRoot(wurzel, app);
else createRoot(wurzel).render(app);
