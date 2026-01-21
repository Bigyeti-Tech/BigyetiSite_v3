import { useEffect } from 'react';
import { navigation } from '../../data/content';

const MobileMenu = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('offcanvas-open');
    } else {
      document.body.classList.remove('offcanvas-open');
    }

    return () => {
      document.body.classList.remove('offcanvas-open');
    };
  }, [isOpen]);

  const handleNavClick = (e, href) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const element = document.getElementById(href.substring(1));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
      onClose();
    }
  };

  return (
    <>
      <div
        id="mobile-menu-offcanvas"
        className={`offcanvas offcanvas-rightside offcanvas-mobile-menu-section ${isOpen ? 'offcanvas-open' : ''}`}
      >
        <div className="offcanvas-header text-end">
          <button className="offcanvas-close" onClick={onClose}>
            <i className="fas fa-times"></i>
          </button>
        </div>
        <div className="offcanvas-mobile-menu-wrapper">
          <div className="mobile-menu-bottom">
            <div className="offcanvas-menu">
              <ul>
                {navigation.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div
        className={`offcanvas-overlay ${isOpen ? 'active' : ''}`}
        onClick={onClose}
        style={{ display: isOpen ? 'block' : 'none', opacity: isOpen ? 1 : 0 }}
      />
    </>
  );
};

export default MobileMenu;
