import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { HelmetProvider } from 'react-helmet-async';
import App from './App.jsx';
import AppProviders from './AppProviders.jsx';

export { ROUTES, DISALLOW } from './routes.js';
export { SITE } from './seo/site.js';

const BASENAME = import.meta.env.BASE_URL.replace(/\/$/, '');

export function render(url) {
  const helmetContext = {};
  const html = renderToString(
    <HelmetProvider context={helmetContext}>
      <AppProviders>
      <StaticRouter basename={BASENAME} location={BASENAME + url} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <App />
      </StaticRouter>
      </AppProviders>
    </HelmetProvider>
  );
  const { helmet } = helmetContext;
  const head = [helmet.title, helmet.priority, helmet.meta, helmet.link, helmet.script]
    .map((t) => t.toString())
    .filter(Boolean)
    .join('\n    ');
  return { html, head };
}
