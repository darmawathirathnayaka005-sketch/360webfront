import React, { Suspense, lazy, useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { CmsProvider } from './context/CmsContext';
import { Layout } from './components/Layout';
import { BrandLoader } from './components/BrandLoader';
import { HomePage } from './pages/HomePage';

// Route-level code splitting for faster mobile & desktop initial load
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const BrandsPage = lazy(() => import('./pages/BrandsPage').then((m) => ({ default: m.BrandsPage })));
const BrandDetailPage = lazy(() =>
  import('./pages/BrandDetailPage').then((m) => ({ default: m.BrandDetailPage }))
);
const PortfolioPage = lazy(() =>
  import('./pages/PortfolioPage').then((m) => ({ default: m.PortfolioPage }))
);
const ClientsPage = lazy(() =>
  import('./pages/ClientsPage').then((m) => ({ default: m.ClientsPage }))
);
const NewsPage = lazy(() => import('./pages/NewsPage').then((m) => ({ default: m.NewsPage })));
const NewsDetailPage = lazy(() =>
  import('./pages/NewsDetailPage').then((m) => ({ default: m.NewsDetailPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);

export default function App() {
  const [showIntroLoader, setShowIntroLoader] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShowIntroLoader(false);
    }, 620);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <CmsProvider>
          <AnimatePresence>
            {showIntroLoader && (
              <motion.div
                key="app-intro-loader"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                className="fixed inset-0 z-[80]"
              >
                <BrandLoader variant="splash" />
              </motion.div>
            )}
          </AnimatePresence>

          <BrowserRouter>
            <Suspense fallback={<BrandLoader variant="route" />}>
              <Routes>
                <Route path="/" element={<Layout />}>
                  <Route index element={<HomePage />} />
                  <Route path="about" element={<AboutPage />} />
                  <Route path="brands" element={<BrandsPage />} />
                  <Route path="brands/:brandSlug" element={<BrandDetailPage />} />
                  <Route path="services" element={<Navigate to="/brands" replace />} />
                  <Route path="portfolio" element={<PortfolioPage />} />
                  <Route path="clients" element={<ClientsPage />} />
                  <Route path="news" element={<NewsPage />} />
                  <Route path="news/:articleSlug" element={<NewsDetailPage />} />
                  <Route path="contact" element={<ContactPage />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Route>
              </Routes>
            </Suspense>
          </BrowserRouter>
        </CmsProvider>
      </MotionConfig>
    </ErrorBoundary>
  );
}
