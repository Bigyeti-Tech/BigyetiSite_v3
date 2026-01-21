import { heroContent, siteConfig } from '../../data/content';
import SocialLinks from '../common/SocialLinks';

const Hero = () => {
  return (
    <div className="hero-section section-dark-blue-bg">
      <div className="hero-wrapper">
        <div className="container">
          <div className="row">
            <div className="col-xxl-7">
              <div className="hero-content">
                <h3 className="title-big">{heroContent.greeting}</h3>
                <h2 className="title-large">
                  {heroContent.name} <span className="shape-mark">{heroContent.highlightedName}</span>
                </h2>
                <p>{heroContent.tagline}</p>

                <a
                  href={siteConfig.cvLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-xl btn-outline-one icon-space-left"
                >
                  Get CV <i className="fas fa-download"></i>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-shape hero-top-shape">
          <span></span>
          <span></span>
          <span></span>
        </div>
        <div className="hero-shape hero-bottom-shape">
          <span></span>
          <span></span>
          <span></span>
        </div>

        <div className="hero-portrait">
          <div className="image">
            <img
              className="img-fluid"
              src="/images/portrait/profile3.png"
              alt="Mark Oglesby"
            />

            <div className="image-half-round-shape"></div>
            <div className="social-link">
              <a href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer">
                <i className="fab fa-linkedin"></i>
              </a>
              <a href={siteConfig.social.twitter} target="_blank" rel="noopener noreferrer">
                <i className="fab fa-twitter"></i>
              </a>
              <a href={siteConfig.social.github} target="_blank" rel="noopener noreferrer">
                <i className="fab fa-github"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
