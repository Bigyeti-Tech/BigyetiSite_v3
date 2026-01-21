import ProgressBar from '../ui/ProgressBar';
import { skills } from '../../data/content';

const Skills = () => {
  return (
    <div id="Skills" className="skill-display-section section-gap-tb-165 section-bg pos-relative">
      <div className="skill-display-section-box">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-xl-6 col-xxl-5">
              <div className="section-content">
                <span className="section-tag">Skills</span>
                <h2 className="section-title">Specific skills</h2>

                <a href="#" className="btn btn-xl btn-outline-one icon-space-left">
                  Get CV <i className="fas fa-download"></i>
                </a>
              </div>
            </div>

            <div className="col-xl-6 col-xxl-6 offset-xxl-1">
              <div className="skill-display-wrapper">
                {skills.map((skill, index) => (
                  <ProgressBar
                    key={index}
                    label={skill.label}
                    percentage={skill.percentage}
                    displayText={skill.years}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="skill-display-shape"></div>
    </div>
  );
};

export default Skills;
