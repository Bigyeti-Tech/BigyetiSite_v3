import { siteConfig } from '../../data/content';

const SocialLinks = () => {
  return (
    <ul className="social-link">
      <li>
        <a href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer">
          <i className="fab fa-linkedin"></i>
        </a>
      </li>
      <li>
        <a href={siteConfig.social.twitter} target="_blank" rel="noopener noreferrer">
          <i className="fab fa-twitter"></i>
        </a>
      </li>
      <li>
        <a href={siteConfig.social.github} target="_blank" rel="noopener noreferrer">
          <i className="fab fa-github"></i>
        </a>
      </li>
    </ul>
  );
};

export default SocialLinks;
