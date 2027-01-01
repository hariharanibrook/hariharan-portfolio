import React from 'react';

export default function ProjectVisual({ type }) {
  return (
    <div className={`project-visual ${type}`}>
      <div className="visual-grid-bg" aria-hidden="true" />
      <div className="visual-glow" aria-hidden="true" />
      {type === 'mobile' || type === 'audit' ? (
        <div className="phone-shape">
          <div className="phone-top" />
          <div className="phone-line wide" />
          <div className="phone-line" />
          <div className="phone-map" />
          <div className="phone-stats">
            <i />
            <i />
            <i />
          </div>
        </div>
      ) : type === 'desktop' ? (
        <div className="desktop-shape">
          <div className="desktop-bar" />
          <div className="desktop-grid">
            <i />
            <i />
            <i />
            <i />
          </div>
          <div className="desktop-base" />
        </div>
      ) : (
        <div className="dashboard-shape">
          <div className="dash-top" />
          <div className="dash-body">
            <div className="dash-side" />
            <div className="dash-main">
              <i />
              <i />
              <i />
              <i />
            </div>
          </div>
          <div className="dash-chart">
            <b />
            <b />
            <b />
            <b />
            <b />
            <b />
            <b />
          </div>
        </div>
      )}
      <span className="visual-caption">SYSTEM STUDY // {type.toUpperCase()}</span>
    </div>
  );
}
