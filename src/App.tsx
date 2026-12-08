import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { WhatsAppProvider } from '@/src/components/WhatsAppContext';
import { Navbar } from '@/src/components/Navbar';
import { Footer } from '@/src/components/Footer';
import { WhatsAppModal } from '@/src/components/WhatsAppModal';
import { FloatingWhatsAppButton } from '@/src/components/FloatingWhatsAppButton';
import { HomePage } from '@/src/pages/HomePage';
import { AboutPage } from '@/src/pages/AboutPage';
import { ServicesPage } from '@/src/pages/ServicesPage';
import { ServiceDetailPage } from '@/src/pages/ServiceDetailPage';
import { ProductsPage } from '@/src/pages/ProductsPage';
import { ProductDetailPage } from '@/src/pages/ProductDetailPage';
import { ProjectsPage } from '@/src/pages/ProjectsPage';
import { ProjectDetailPage } from '@/src/pages/ProjectDetailPage';
import { TrainingPage } from '@/src/pages/TrainingPage';
import { BlogsPage } from '@/src/pages/BlogsPage';
import { BlogDetailPage } from '@/src/pages/BlogDetailPage';
import { ContactPage } from '@/src/pages/ContactPage';
import { NotFoundPage } from '@/src/pages/NotFoundPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AnimatedRoutes() {
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();

  return (
    <AnimatePresence mode="wait">
      <motion.main
        id="main-content"
        key={location.pathname}
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={shouldReduceMotion ? undefined : { opacity: 0 }}
        transition={{ duration: 0.16, ease: 'easeOut' }}
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/:slug" element={<ProductDetailPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />
          <Route path="/training" element={<TrainingPage />} />
          <Route path="/blogs" element={<BlogsPage />} />
          <Route path="/blogs/:slug" element={<BlogDetailPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </motion.main>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <WhatsAppProvider>
        <ScrollToTop />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-[#1C1F24] focus:text-white focus:px-4 focus:py-2"
        >
          Skip to main content
        </a>
        <div className="min-h-screen flex flex-col bg-white text-[#1C1F24]">
          <Navbar />
          <div className="flex-1">
            <AnimatedRoutes />
          </div>
          <Footer />
        </div>
        <WhatsAppModal />
        <FloatingWhatsAppButton />
      </WhatsAppProvider>
    </BrowserRouter>
  );
}
