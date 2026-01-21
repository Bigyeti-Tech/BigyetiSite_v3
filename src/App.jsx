import { useState } from 'react';
import Header from './components/layout/Header';
import MobileHeader from './components/layout/MobileHeader';
import MobileMenu from './components/layout/MobileMenu';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import Introduction from './components/sections/Introduction';
import Services from './components/sections/Services';
import Skills from './components/sections/Skills';
import Portfolio from './components/sections/Portfolio';
import ScrollToTop from './components/ui/ScrollToTop';

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleMenuToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleMenuClose = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <main className="main-wrapper">
      <Header />
      <MobileHeader onMenuToggle={handleMenuToggle} />
      <MobileMenu isOpen={isMobileMenuOpen} onClose={handleMenuClose} />

      <Hero />
      <Introduction />
      <Services />
      <Skills />
      <Portfolio />
      <Footer />

      <ScrollToTop />
    </main>
  );
}

export default App;
