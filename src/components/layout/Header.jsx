import { useScrollPosition } from '../../hooks/useScrollPosition';
import { navigation } from '../../data/content';

const Header = () => {
  const { isScrolled } = useScrollPosition();

  const handleNavClick = (e, href) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const element = document.getElementById(href.substring(1));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header className={`header-section sticky-header d-none d-lg-block ${isScrolled ? 'sticky' : ''}`}>
      <div className="header-wrapper">
        <div className="container">
          <div className="row justify-content-between align-items-center">
            <div className="col">
              <a href="#" className="header-logo">
                <img src="/images/logo/bigyeti_logo.png" alt="Bigyeti Logo" />
              </a>
            </div>
            <div className="col-auto">
              <ul className="header-nav">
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
            <div className="col">
              <div className="header-btn-link text-end">
                <a
                  href="#Contact"
                  className="btn btn-sm btn-outline-one icon-space-left"
                  onClick={(e) => handleNavClick(e, '#Contact')}
                >
                  Hire Me <i className="fas fa-angle-double-right"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
