import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { CmsProvider } from './context/CmsContext';
import { Layout } from './components/Layout';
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

const RouteFallback: React.FC = () => (
  <div className="min-h-[65vh] bg-[#080808] flex items-center justify-center px-6">
    <div className="flex flex-col items-center gap-3">
      <span className="w-8 h-8 rounded-full border-2 border-[#e51b32]/30 border-t-[#e51b32] animate-spin" />
    </div>
  </div>
);

export default function App() {
  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <CmsProvider>
          <BrowserRouter>
            <Suspense fallback={<RouteFallback />}>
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
