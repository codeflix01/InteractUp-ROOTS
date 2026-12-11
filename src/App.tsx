/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense, lazy } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/layout/Navbar';
import { DiscoveryMenu } from './components/layout/DiscoveryMenu';
import { RouteTransition } from './components/layout/RouteTransition';
import { InteractUpNavigator } from './components/layout/InteractUpNavigator';
import { Footer } from './components/layout/Footer';
import { ErrorBoundary } from './components/shared/ErrorBoundary';
import { HomePage } from './pages/HomePage';

const InitiativesPage = lazy(() =>
  import('./pages/InitiativesPage').then((m) => ({ default: m.InitiativesPage }))
);
const CommunicationPage = lazy(() =>
  import('./pages/CommunicationPage').then((m) => ({ default: m.CommunicationPage }))
);
const OpportunitiesPage = lazy(() =>
  import('./pages/OpportunitiesPage').then((m) => ({ default: m.OpportunitiesPage }))
);
const StudentsPage = lazy(() =>
  import('./pages/StudentsPage').then((m) => ({ default: m.StudentsPage }))
);
const MindNutrientsPage = lazy(() =>
  import('./pages/MindNutrientsPage').then((m) => ({ default: m.MindNutrientsPage }))
);
const EntrepreneurshipPage = lazy(() =>
  import('./pages/EntrepreneurshipPage').then((m) => ({ default: m.EntrepreneurshipPage }))
);
const CollegesPage = lazy(() =>
  import('./pages/CollegesPage').then((m) => ({ default: m.CollegesPage }))
);
const CompaniesPage = lazy(() =>
  import('./pages/CompaniesPage').then((m) => ({ default: m.CompaniesPage }))
);
const ProfessionalsPage = lazy(() =>
  import('./pages/ProfessionalsPage').then((m) => ({ default: m.ProfessionalsPage }))
);
const InternationalPage = lazy(() =>
  import('./pages/InternationalPage').then((m) => ({ default: m.InternationalPage }))
);
const SocialImpactPage = lazy(() =>
  import('./pages/SocialImpactPage').then((m) => ({ default: m.SocialImpactPage }))
);
const CommunityPage = lazy(() =>
  import('./pages/CommunityAndGalleryPages').then((m) => ({ default: m.CommunityPage }))
);
const GalleryPage = lazy(() =>
  import('./pages/CommunityAndGalleryPages').then((m) => ({ default: m.GalleryPage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutAndCommitteePages').then((m) => ({ default: m.AboutPage }))
);
const CommitteePage = lazy(() =>
  import('./pages/AboutAndCommitteePages').then((m) => ({ default: m.CommitteePage }))
);
const ApplyPage = lazy(() =>
  import('./pages/ApplyAndPortalPages').then((m) => ({ default: m.ApplyPage }))
);
const MemberPortalPage = lazy(() =>
  import('./pages/ApplyAndPortalPages').then((m) => ({ default: m.MemberPortalPage }))
);

const RouteFallback: React.FC = () => (
  <div className="flex min-h-[70vh] items-center justify-center bg-[#F6F1E7] text-xs font-medium tracking-[0.2em] uppercase text-[#596344]">
    Loading Destination…
  </div>
);

const AppShell: React.FC = () => {
  const { route } = useApp();

  const renderPage = () => {
    switch (route) {
      case '/':
        return <HomePage />;
      case '/initiatives':
        return <InitiativesPage />;
      case '/communication':
        return <CommunicationPage />;
      case '/opportunities':
        return <OpportunitiesPage />;
      case '/students':
        return <StudentsPage />;
      case '/mind-nutrients':
        return <MindNutrientsPage />;
      case '/entrepreneurship':
        return <EntrepreneurshipPage />;
      case '/colleges':
        return <CollegesPage />;
      case '/companies':
        return <CompaniesPage />;
      case '/professionals':
        return <ProfessionalsPage />;
      case '/international':
        return <InternationalPage />;
      case '/social-impact':
        return <SocialImpactPage />;
      case '/community':
        return <CommunityPage />;
      case '/gallery':
        return <GalleryPage />;
      case '/about':
        return <AboutPage />;
      case '/committee':
        return <CommitteePage />;
      case '/apply':
        return <ApplyPage />;
      case '/portal':
        return <MemberPortalPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F1E7] text-[#191916]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#343D2B] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#F6F1E7]"
      >
        Skip to Main Content
      </a>
      <Navbar />
      <DiscoveryMenu />
      <RouteTransition />
      <main id="main-content">
        <Suspense fallback={<RouteFallback />}>{renderPage()}</Suspense>
      </main>
      <InteractUpNavigator />
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <AppShell />
      </AppProvider>
    </ErrorBoundary>
  );
}
