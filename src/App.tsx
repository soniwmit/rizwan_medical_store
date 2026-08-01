import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingButtons } from './components/FloatingButtons';
import { WhatsAppOrderModal } from './components/WhatsAppOrderModal';

import { Home } from './pages/Home';
import { About } from './pages/About';
import { Services } from './pages/Services';
import { Gallery } from './pages/Gallery';
import { Contact } from './pages/Contact';

export default function App() {
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [prefilledMedicine, setPrefilledMedicine] = useState('');

  const handleOpenOrderModal = (medicineName?: string) => {
    if (medicineName) {
      setPrefilledMedicine(medicineName);
    } else {
      setPrefilledMedicine('');
    }
    setIsOrderModalOpen(true);
  };

  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200 selection:bg-emerald-500 selection:text-white">
          {/* Main Navigation Header */}
          <Navbar onOpenOrderModal={() => handleOpenOrderModal()} />

          {/* Page Route Views */}
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home onOpenOrderModal={handleOpenOrderModal} />} />
              <Route path="/about" element={<About />} />
              <Route
                path="/services"
                element={<Services onOpenOrderModal={handleOpenOrderModal} />}
              />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/contact" element={<Contact onOpenOrderModal={handleOpenOrderModal} />} />
              <Route path="*" element={<Home onOpenOrderModal={handleOpenOrderModal} />} />
            </Routes>
          </main>

          {/* Floating Call & WhatsApp Buttons */}
          <FloatingButtons onOpenOrderModal={() => handleOpenOrderModal()} />

          {/* Global WhatsApp Order Modal */}
          <WhatsAppOrderModal
            isOpen={isOrderModalOpen}
            onClose={() => setIsOrderModalOpen(false)}
            prefilledMedicine={prefilledMedicine}
          />

          {/* Global Footer */}
          <Footer onOpenOrderModal={() => handleOpenOrderModal()} />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}
