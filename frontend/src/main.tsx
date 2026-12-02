// If a module imports `logger` and uses it at top-level
// (or initializes something) before `config.ts` has been evaluated,
// `moduleLevels.get('api')` is still `undefined` at the time
// of the call — which falls back to `defaultLevel` (`LogLevel.INFO`).
// Make sure that `config.ts` is imported right at the top of
// the entry point
// See file logger/config.ts to activate the logs
import '../logger/config';
import { StrictMode, Suspense } from 'react';
import ReactDOM from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import { router } from './router/router';
import { AuthProvider } from './auth/AuthProvider';
import { DevProvider } from './dev/DevProvider';

// <-- Essential for initializing i18next
import './i18n/i18n';
// -------------------------------------------
// REACT MECHANICS NOTE:
// -------------------------------------------
// Layer 1: <React.StrictMode>
//    This is a development aid(Note: It is automatically disabled in production.)
// Layer 2: <AuthProvider> (The Authentication Context)
//    It encompasses the entire application. As it is at the very top,
//    all pages and components on the site will have access to login information
//    (e.g. determining whether the user is an admin or retrieving their token).
// Layer 3: <RouterProvider router={router} />
//    This is the engine of your application. It checks the browser’s current URL and decides which component (which page) to display.
//    For example, if the URL is /, it will display the Home page.
// -------------------------------------------

ReactDOM.createRoot(document.getElementById('root')!).render(
  // StrictMode is automatically ignored in the production build.
  <StrictMode>
    <Suspense fallback={<div>Loading...</div>}>
      <DevProvider>
        <AuthProvider>
          <RouterProvider router={router} />
        </AuthProvider>
      </DevProvider>
    </Suspense>
  </StrictMode>
);
