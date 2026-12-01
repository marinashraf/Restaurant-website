import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { AppStateProvider } from '@/context/AppStateContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import BackToTop from '@/components/BackToTop';
import ToastHost from '@/components/ToastHost';
import Home from '@/pages/Home';
import Menu from '@/pages/Menu';
import Reviews from '@/pages/Reviews';
import Contact from '@/pages/Contact';

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.main
        key={location.pathname}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </motion.main>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <AppStateProvider>
      <BrowserRouter>
        <Navbar />
        <AnimatedRoutes />
        <Footer />
        <CartDrawer />
        <BackToTop />
        <ToastHost />
      </BrowserRouter>
    </AppStateProvider>
  );
}
