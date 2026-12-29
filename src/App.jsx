
import { lazy, Suspense } from 'react';
import {
  Navigate,
  Route,
  Routes,
  useLocation,
  useParams,
} from 'react-router-dom';

import {
  AnimatePresence,
  MotionConfig,
  motion,
} from 'framer-motion';

import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import WhatsAppButton from './components/common/WhatsAppButton';
import ScrollToTop from './components/common/ScrollToTop';
import Preloader from './components/common/Preloader';

// Direct import for Privacy Policy
import PrivacyPolicy from './pages/PrivacyPolicy.jsx';

// Route-based code splitting
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Factors = lazy(() => import('./pages/Factors'));
const FactorCategory = lazy(() => import('./pages/FactorCategory'));
const FactorProductDetail = lazy(() => import('./pages/FactorProductDetail'));
const Projects = lazy(() => import('./pages/Projects'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));

// Backward-compatible redirect helper for legacy /services/:slug URLs
const LEGACY_SERVICE_REDIRECTS = {
  'bridges-flyovers': '/factors/bridges',
  bridges: '/factors/bridges',
  'roads-highways': '/factors/roads-highways',
  buildings: '/factors/buildings',
  tunnels: '/factors/tunnels',
  industrial: '/factors/industrial',
  dams: '/factors',
};

function LegacyServiceRedirect() {
  const { slug } = useParams();

  const target =
    LEGACY_SERVICE_REDIRECTS[slug] || '/factors';

  return <Navigate to={target} replace />;
}

function PageLoader() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-[#0B1424]">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/15 border-t-[#F97316]" />
    </div>
  );
}

function PageWrapper({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{
        duration: 0.28,
        ease: 'easeOut',
      }}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  const location = useLocation();

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#0B1424] text-white">

        {/* Website Preloader */}
        <Preloader />

        {/* Navigation Bar */}
        <Navbar />

        {/* Main Website Content */}
        <main className="flex-1">

          <Suspense fallback={<PageLoader />}>

            <AnimatePresence mode="wait">

              <Routes
                location={location}
                key={location.pathname}
              >

                {/* Home Page */}
                <Route
                  path="/"
                  element={
                    <PageWrapper>
                      <Home />
                    </PageWrapper>
                  }
                />

                {/* About Us Page */}
                <Route
                  path="/about"
                  element={
                    <PageWrapper>
                      <About />
                    </PageWrapper>
                  }
                />

                {/* Factors Page */}
                <Route
                  path="/factors"
                  element={
                    <PageWrapper>
                      <Factors />
                    </PageWrapper>
                  }
                />

                {/* Factor Category Page */}
                <Route
                  path="/factors/:categorySlug"
                  element={
                    <PageWrapper>
                      <FactorCategory />
                    </PageWrapper>
                  }
                />

                {/* Factor Product Details Page */}
                <Route
                  path="/factors/:categorySlug/:productSlug"
                  element={
                    <PageWrapper>
                      <FactorProductDetail />
                    </PageWrapper>
                  }
                />

                {/* Legacy Services Redirect */}
                <Route
                  path="/services"
                  element={
                    <Navigate to="/factors" replace />
                  }
                />

                <Route
                  path="/services/:slug"
                  element={<LegacyServiceRedirect />}
                />

                {/* Projects Page */}
                <Route
                  path="/projects"
                  element={
                    <PageWrapper>
                      <Projects />
                    </PageWrapper>
                  }
                />

                {/* Contact Us Page */}
                <Route
                  path="/contact"
                  element={
                    <PageWrapper>
                      <Contact />
                    </PageWrapper>
                  }
                />

                {/* Privacy Policy Page */}
                <Route
                  path="/privacy-policy"
                  element={
                    <PageWrapper>
                      <PrivacyPolicy />
                    </PageWrapper>
                  }
                />

                {/* 404 Page */}
                <Route
                  path="*"
                  element={
                    <PageWrapper>
                      <NotFound />
                    </PageWrapper>
                  }
                />

              </Routes>

            </AnimatePresence>

          </Suspense>

        </main>

        {/* Website Footer */}
        <Footer />

        {/* Scroll To Top */}
        <ScrollToTop />

        {/* Floating WhatsApp Button */}
        <WhatsAppButton />

      </div>
    </MotionConfig>
  );
}
