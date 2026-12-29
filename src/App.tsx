import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { PageRoute } from './types';
import { buildPath, parsePath } from './lib/router';
import { Header } from './components/common/Header';
import { Footer } from './components/common/Footer';
import { Intro } from './components/common/Intro';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { PageLoader } from './components/common/PageLoader';

const ComingSoonPage = lazy(() =>
  import('./pages/coming-soon').then((m) => ({ default: m.ComingSoonPage })),
);
const HomePage = lazy(() =>
  import('./pages/home').then((m) => ({ default: m.HomePage })),
);
const AboutPage = lazy(() =>
  import('./pages/about').then((m) => ({ default: m.AboutPage })),
);
const ResumePage = lazy(() =>
  import('./pages/resume').then((m) => ({ default: m.ResumePage })),
);
const CaseStudyListPage = lazy(() =>
  import('./pages/portfolio').then((m) => ({ default: m.CaseStudyListPage })),
);
const CaseStudyDetailPage = lazy(() =>
  import('./pages/portfolio-details').then((m) => ({ default: m.CaseStudyDetailPage })),
);
const JournalListPage = lazy(() =>
  import('./pages/case-study').then((m) => ({ default: m.JournalListPage })),
);
const JournalDetailPage = lazy(() =>
  import('./pages/case-study-details').then((m) => ({ default: m.JournalDetailPage })),
);
const ContactPage = lazy(() =>
  import('./pages/contact').then((m) => ({ default: m.ContactPage })),
);
const PrivacyPolicyPage = lazy(() =>
  import('./pages/privacy-policy').then((m) => ({ default: m.PrivacyPolicyPage })),
);
const TermsOfServicePage = lazy(() =>
  import('./pages/terms-of-service').then((m) => ({ default: m.TermsOfServicePage })),
);
const NotFoundPage = lazy(() =>
  import('./pages/404').then((m) => ({ default: m.NotFoundPage })),
);

const SCROLL_KEY = 'portfolio-scroll';

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(
    () => parsePath(window.location.pathname).route,
  );
  const [detailId, setDetailId] = useState<string | undefined>(
    () => parsePath(window.location.pathname).detailId,
  );
  const [showIntro, setShowIntro] = useState<boolean>(() => {
    const navType = (
      performance.getEntriesByType('navigation')[0] as
        | PerformanceNavigationTiming
        | undefined
    )?.type;
    return navType === undefined || navType === 'navigate';
  });

  useEffect(() => {
    document.body.style.overflow = showIntro ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [showIntro]);

  useEffect(() => {
    const saveScroll = () => {
      sessionStorage.setItem(SCROLL_KEY, String(window.scrollY));
    };
    window.addEventListener('beforeunload', saveScroll);
    return () => window.removeEventListener('beforeunload', saveScroll);
  }, []);

  useEffect(() => {
    if (showIntro) return;
    const saved = sessionStorage.getItem(SCROLL_KEY);
    if (saved) {
      sessionStorage.removeItem(SCROLL_KEY);
      requestAnimationFrame(() => window.scrollTo(0, parseInt(saved, 10)));
    }
  }, [showIntro]);

  useEffect(() => {
    const handlePopState = () => {
      const { route, detailId: id } = parsePath(window.location.pathname);
      setCurrentRoute(route);
      setDetailId(id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = useCallback((route: PageRoute, id?: string) => {
    const path = buildPath(route, id);
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setCurrentRoute(route);
    setDetailId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  const renderCurrentPage = () => {
    switch (currentRoute) {
      case 'coming-soon':
        return <ComingSoonPage />;
      case 'home':
        return <HomePage onNavigate={handleNavigate} />;
      case 'about':
        return <AboutPage onNavigate={handleNavigate} />;
      case 'resume':
        return <ResumePage onNavigate={handleNavigate} />;
      case 'portfolio':
        return <CaseStudyListPage onNavigate={handleNavigate} />;
      case 'portfolio-detail':
        return (
          <CaseStudyDetailPage projectId={detailId} onNavigate={handleNavigate} />
        );
      case 'case-study':
        return <JournalListPage onNavigate={handleNavigate} />;
      case 'case-study-detail':
        return (
          <JournalDetailPage articleId={detailId} onNavigate={handleNavigate} />
        );
      case 'contact':
        return <ContactPage onNavigate={handleNavigate} />;
      case 'privacy-policy':
        return <PrivacyPolicyPage onNavigate={handleNavigate} />;
      case 'terms-of-service':
        return <TermsOfServicePage onNavigate={handleNavigate} />;
      case '404':
        return <NotFoundPage onNavigate={handleNavigate} />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  const isComingSoon = currentRoute === 'coming-soon';

  return (
    <ErrorBoundary>
      <MotionConfig
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        reducedMotion="user"
      >
        <div className="min-h-screen flex flex-col bg-[#f5f5f5] text-[#0d130d] font-sans antialiased selection:bg-[#e74723] selection:text-white">
          {showIntro && <Intro onComplete={handleIntroComplete} />}

          {!showIntro && (
            <>
              {!isComingSoon && (
                <Header activeRoute={currentRoute} onNavigate={handleNavigate} />
              )}

              <main className="flex-grow">
                <Suspense fallback={<PageLoader />}>
                  {renderCurrentPage()}
                </Suspense>
              </main>

              {!isComingSoon && (
                <Footer activeRoute={currentRoute} onNavigate={handleNavigate} />
              )}
            </>
          )}
        </div>
      </MotionConfig>
    </ErrorBoundary>
  );
}
