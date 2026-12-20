import { createBrowserRouter, Navigate } from 'react-router-dom';

import MainLayout from '../layouts/MainLayout';

import { LocalizedLegalPage } from '../pages/legal/LocalizedLegalPage';

import CopyrightPolicyEn from '../pages/legal/en/CopyrightPolicyPage';
import LegalNoticeEn from '../pages/legal/en/LegalNoticePage';
import PrivacyPolicyEn from '../pages/legal/en/PrivacyPolicyPage';
import SoftwareLicenseEn from '../pages/legal/en/SoftwareLicensePage';
import TermsOfUseEn from '../pages/legal/en/TermsOfUsePage';

import CopyrightPolicyFr from '../pages/legal/fr/CopyrightPolicyPage';
import LegalNoticeFr from '../pages/legal/fr/LegalNoticePage';
import PrivacyPolicyFr from '../pages/legal/fr/PrivacyPolicyPage';
import SoftwareLicenseFr from '../pages/legal/fr/SoftwareLicensePage';
import TermsOfUseFr from '../pages/legal/fr/TermsOfUsePage';

import LoginPage from '../pages/auth/LoginPage';
import RegisterPage from '../pages/auth/RegisterPage';
import MePage from '../pages/users/MePage';
import RegisterPendingPage from '../pages/auth/RegisterPendingPage';

import ProtectedRoute from '../components/protected/ProtectedRoute';
import RegisterConfirmPage from '../pages/auth/RegisterConfirmPage';
import MainPage from '../pages/main/MainPage';
import PendingPage from '../pages/PendingPage';
import ComposersPage from '../pages/composers/ComposersPage';
import ComposerEditPage from '../pages/composers/ComposerEditPage';
import ComposerCreatePage from '../pages/composers/ComposerCreatePage';
import ScoresPage from '../pages/scores/ScoresPage';
import ScoreSinglePage from '../pages/scores/ScoreSinglePage';
import { config } from './../config/config';
import ScoreCreatePage from '../pages/scores/ScoreCreatePage';
import OrchestrasPage from '../pages/orchestras/orchestrasPage';

// Public routes
// Accessible without authentication.

// Controlled routes
// Accessible to everyone.
// Services automatically use the public or authenticated API
// depending on whether a token is available.

// Protected routes
// Authentication required.

export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      // Pending
      { path: '/pending', element: <PendingPage /> },

      // Public routes
      { path: '/', element: <MainPage /> },
      { path: '/login', element: <LoginPage /> },

      {
        path: '/copyright',
        element: (
          <LocalizedLegalPage
            en={CopyrightPolicyEn}
            fr={CopyrightPolicyFr}
          />
        ),
      },

      {
        path: '/legal',
        element: (
          <LocalizedLegalPage
            en={LegalNoticeEn}
            fr={LegalNoticeFr}
          />
        ),
      },
      {
        path: '/privacy',
        element: (
          <LocalizedLegalPage
            en={PrivacyPolicyEn}
            fr={PrivacyPolicyFr}
          />
        ),
      },
      {
        path: '/license',
        element: (
          <LocalizedLegalPage
            en={SoftwareLicenseEn}
            fr={SoftwareLicenseFr}
          />
        ),
      },
      {
        path: '/terms',
        element: (
          <LocalizedLegalPage
            en={TermsOfUseEn}
            fr={TermsOfUseFr}
          />
        ),
      },

      // Preferable to use <Navigate to="/login" replace /> to avoid a false url
      {
        path: '/register',
        element: config.registerAllowed ? (
          <RegisterPage />
        ) : (
          <Navigate
            to="/login"
            replace
          />
        ),
      },
      {
        path: '/register/confirm',
        element: config.registerAllowed ? (
          <RegisterConfirmPage />
        ) : (
          <Navigate
            to="/login"
            replace
          />
        ),
      },
      {
        path: '/register/pending',
        element: config.registerAllowed ? (
          <RegisterPendingPage />
        ) : (
          <Navigate
            to="/login"
            replace
          />
        ),
      },

      // Controlled routes
      // Accessible with or without a token
      { path: '/composers', element: <ComposersPage /> },
      { path: '/scores', element: <ScoresPage /> },
      { path: '/scores/:id', element: <ScoreSinglePage /> },
      { path: '/orchestras', element: <OrchestrasPage /> },

      {
        // Protected routes
        // Token mandatory
        element: <ProtectedRoute />,
        children: [
          { path: '/me', element: <MePage /> },

          { path: '/composers/create', element: <ComposerCreatePage /> },
          { path: '/composers/:id/edit', element: <ComposerEditPage /> },

          { path: '/scores/create/:cid', element: <ScoreCreatePage /> },
        ],
      },
    ],
  },

  {
    path: '*',
    element: <div>404</div>,
  },
]);
