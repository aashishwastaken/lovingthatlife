import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { WaitlistModal } from './components/WaitlistModal';
import { trackPageView } from './lib/firebase';
import { AboutPage } from './pages/AboutPage';
import { AppsPage } from './pages/AppsPage';
import { BlogPage } from './pages/BlogPage';
import { HomePage } from './pages/HomePage';
import { PrivacyPage, TermsPage } from './pages/LegalPages';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    trackPageView(pathname);
  }, [pathname]);
  return null;
}

export function AppShell() {
  const location = useLocation();
  const [waitlistOpen, setWaitlistOpen] = useState(false);
  const [waitlistApp, setWaitlistApp] = useState<string | undefined>(undefined);

  const openWaitlist = (appName?: string) => {
    setWaitlistApp(appName);
    setWaitlistOpen(true);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#08080b] text-white">
      <ScrollToTop />
      <Navbar onOpenWaitlist={openWaitlist} />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<HomePage onOpenWaitlist={openWaitlist} />} />
            <Route path="/apps" element={<AppsPage onOpenWaitlist={openWaitlist} />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="*" element={<HomePage onOpenWaitlist={openWaitlist} />} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
      <WaitlistModal
        open={waitlistOpen}
        initialApp={waitlistApp}
        onClose={() => setWaitlistOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </MotionConfig>
  );
}
