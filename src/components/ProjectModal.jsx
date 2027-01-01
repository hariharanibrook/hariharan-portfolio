import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import ProjectVisual from './ProjectVisual';

export default function ProjectModal({ project, onClose }) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="project-modal-backdrop"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
        >
          <motion.section
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={(event) => event.stopPropagation()}
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25 }}
          >
            <button
              className="project-modal-close"
              onClick={onClose}
              aria-label="Close project details"
            >
              <X size={19} />
            </button>

            <ProjectVisual type={project.visual} />

            <div className="project-modal-content">
              <span className="eyebrow">
                {project.no} / {project.type}
              </span>
              <h2 id="project-modal-title">{project.title}</h2>
              {project.role && <p className="project-modal-role">Role: {project.role}</p>}
              <p className="project-modal-description">{project.description}</p>

              {project.outcome && (
                <div className="project-modal-outcome">
                  <small>KEY OUTCOME</small>
                  <p>{project.outcome}</p>
                </div>
              )}

              {project.highlights && (
                <div className="project-modal-block">
                  <h3>Application Scope &amp; Responsibilities</h3>
                  <ul>
                    {project.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="project-modal-block">
                <h3>Technologies</h3>
                <div className="tag-list">
                  {project.stack.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>

              {project.links && (
                <div className="project-modal-block">
                  <h3>Application Links</h3>
                  <div className="project-modal-links">
                    {project.links.map((link) => (
                      <a
                        href={link.href}
                        key={link.label}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {link.label}
                        <ArrowUpRight size={15} />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
