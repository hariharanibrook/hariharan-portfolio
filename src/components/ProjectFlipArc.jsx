import React, { useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import ProjectVisual from './ProjectVisual';

function FlipProjectCard({ project, index, total, onSelect, parallaxX }) {
  const mid = (total - 1) / 2;
  const offset = index - mid;
  const rotateDeg = offset * 4.5;
  const translateY = Math.abs(offset) * 14;

  return (
    <motion.div
      className="flip-card-wrap"
      initial={{ opacity: 0, y: 28, rotate: rotateDeg }}
      whileInView={{ opacity: 1, y: translateY, rotate: rotateDeg }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ type: 'spring', stiffness: 120, damping: 18, delay: index * 0.06 }}
      style={{ x: parallaxX }}
      onClick={() => onSelect(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(project);
        }
      }}
      aria-label={`View details for ${project.title}`}
    >
      <motion.div
        className="flip-card-inner"
        whileHover={{ rotateY: 180, scale: 1.03 }}
        transition={{ duration: 0.55, type: 'spring', stiffness: 220, damping: 20 }}
      >
        {/* Front Face */}
        <div className="flip-card-face flip-card-front">
          <ProjectVisual type={project.visual} />
          <div className="flip-front-body">
            <span className="flip-kicker">
              {project.no} / {project.type}
            </span>
            <h3>{project.title}</h3>
            <div className="tag-list">
              {project.stack.slice(0, 3).map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Back Face */}
        <div className="flip-card-face flip-card-back">
          <span className="flip-kicker">
            {project.no} / {project.role}
          </span>
          <h3>{project.title}</h3>
          <p className="flip-back-desc">{project.description}</p>
          <span className="flip-back-cta">
            View Details <ArrowUpRight size={15} />
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function ProjectFlipArc({ projects, onSelect }) {
  const [hovered, setHovered] = useState(false);
  const mouseX = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 45, damping: 20 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const norm = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    mouseX.set(norm * -24);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    mouseX.set(0);
  };

  return (
    <div
      className={`flip-arc-stage ${hovered ? 'is-active' : ''}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      <div className="flip-arc-row">
        {projects.map((project, index) => (
          <FlipProjectCard
            key={project.no}
            project={project}
            index={index}
            total={projects.length}
            onSelect={onSelect}
            parallaxX={smoothX}
          />
        ))}
      </div>
    </div>
  );
}
