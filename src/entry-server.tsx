import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { StrictMode } from 'react';
import App from './App';

export { SEITEN, strukturierteDaten } from './content/seiten';
export { SITE } from './lib/site';

export const render = (pfad: string) =>
  renderToString(
    <StrictMode>
      <StaticRouter location={pfad}>
        <App />
      </StaticRouter>
    </StrictMode>
  );
