import React from 'react';

const CircularProgress = ({ percentage }) => {
  return (
    <div className="circular-progress" style={{ '--progress': `${percentage}%` }}>
      <div className="circular-progress-inner">
        <span>{percentage}%</span>
      </div>
    </div>
  );
};

export default CircularProgress;
