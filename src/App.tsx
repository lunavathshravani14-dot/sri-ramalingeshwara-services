import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Link } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingContact } from './components/FloatingContact';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { PlumbingServicesPage } from './pages/PlumbingServicesPage';
import { ElectricalServicesPage } from './pages/ElectricalServicesPage';
import { OurWorkPage } from './pages/OurWorkPage';
import { BookServicePage } from './pages/BookServicePage';
import { ContactPage } from './pages/ContactPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
}

const NotFoundPage: React.FC = () => (
  <div className="py-24 px-4 text-center max-w-xl mx-auto">
    <h1 className="text-4xl font-extrabold text-[#071D62]">Page Not Found</h1>
    <p className="mt-3 text-slate-600">
      The page you are looking for does not exist or has been moved.
    </p>
    <Link
      to="/"
      className="mt-6 inline-block px-6 py-3 rounded-xl bg-[#F36B21] text-white font-bold text-sm"
    >
      Return to Home
    </Link>
  </div>
);

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-white text-[#172033]">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/plumbing-services" element={<PlumbingServicesPage />} />
            <Route path="/electrical-services" element={<ElectricalServicesPage />} />
            <Route path="/our-work" element={<OurWorkPage />} />
            <Route path="/book" element={<BookServicePage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
        <FloatingContact />
      </div>
    </BrowserRouter>
  );
}

export default App;
