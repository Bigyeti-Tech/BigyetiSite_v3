import { useState, useEffect } from 'react';

const ScrollToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisible = () => {
      setVisible(window.scrollY > 200);
    };

    window.addEventListener('scroll', toggleVisible, { passive: true });

    return () => window.removeEventListener('scroll', toggleVisible);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      className={`material-scrolltop ${visible ? 'reveal' : ''}`}
      onClick={scrollToTop}
      type="button"
      style={{ display: visible ? 'block' : 'none' }}
    />
  );
};

export default ScrollToTop;
