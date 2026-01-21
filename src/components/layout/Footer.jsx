import SocialLinks from '../common/SocialLinks';
import { siteConfig } from '../../data/content';

const Footer = () => {
  return (
    <footer id="Contact" className="footer-section section-bg overflow-hidden pos-relative">
      <div className="footer-inner-shape-top-left"></div>
      <div className="footer-inner-shape-top-right"></div>

      <div className="footer-center section-gap-tb-165">
        <div className="container">
          <div className="row justify-content-between align-items-center mb-n5">
            <div className="col-auto mb-5">
              <div className="footer-single-info">
                <a href="#" className="info-box">
                  <span className="icon"><i className="fas fa-phone"></i></span>
                  <span className="text">{siteConfig.phone}</span>
                </a>
              </div>
            </div>
            <div className="col-auto mb-5">
              <div className="footer-single-info">
                <a href="#" className="info-box">
                  <span className="icon"><i className="fas fa-envelope-open-text"></i></span>
                  <span className="text">{siteConfig.email}</span>
                </a>
              </div>
            </div>
            <div className="col-auto mb-5">
              <div className="footer-single-info">
                <SocialLinks />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <div className="row justify-content-center justify-content-md-between align-items-center flex-column-reverse flex-md-row">
            <div className="col-auto">
              <div className="footer-copyright">
                <p className="copyright-text">
                  &copy; 2022 Bigyeti Technologies - v3.0.2 Build 29
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
