import { useState, useEffect } from 'react';
import { useInViewport } from '../../hooks/useInViewport';

const ProgressBar = ({ label, percentage, displayText }) => {
  const [ref, isVisible] = useInViewport();
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (isVisible) {
      setWidth(percentage);
    }
  }, [isVisible, percentage]);

  return (
    <div className="skill-progress-single-item" ref={ref}>
      <span className="tag">{label}</span>
      <div className="skill-box">
        <div
          className="progress-line"
          style={{
            width: `${width}%`,
            transition: 'width 1s ease-out'
          }}
        >
          <span className="skill-percentage">{displayText}</span>
        </div>
      </div>
    </div>
  );
};

export default ProgressBar;
