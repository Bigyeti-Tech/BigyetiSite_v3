const MobileHeader = ({ onMenuToggle }) => {
  return (
    <div className="mobile-header d-block d-lg-none">
      <div className="container">
        <div className="row align-items-center justify-content-between">
          <div className="col">
            <div className="mobile-logo">
              <a href="#">
                <img src="/images/logo/bigyeti_logo.png" alt="Bigyeti Logo" />
              </a>
            </div>
          </div>
          <div className="col">
            <div className="mobile-action-link text-end">
              <a
                href="#mobile-menu-offcanvas"
                className="offcanvas-toggle offside-menu"
                onClick={(e) => {
                  e.preventDefault();
                  onMenuToggle();
                }}
              >
                <i className="fas fa-bars"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileHeader;
