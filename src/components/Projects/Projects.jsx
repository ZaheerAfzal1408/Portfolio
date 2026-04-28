import React from 'react';
import { ExternalLink, Code } from 'lucide-react';
import './Projects.css';

const projectsData = [
  {
    title: "The Foreman: Unified Industrial AI",
    date: "April 2026",
    description: "Consolidated industrial monitoring platform using LSTM Autoencoders and a LangGraph multi-agent system to oversee refinery tanks, cold storage, and fire/smoke networks in real time.",
    tags: ["LSTM", "LangGraph", "Multi-Agent System", "IoT"],
    github: "https://github.com/ZaheerAfzal1408/FinalChatbot"
  },
  {
    title: "Smoke Incident System",
    date: "April 2026",
    description: "Autonomous safety platform using LSTM models and LangGraph to detect anomalies in IoT sensor data. Generates real-time incident insights with a scalable FastAPI backend.",
    tags: ["FastAPI", "LSTM", "LangGraph", "IoT"],
    github: "https://github.com/ZaheerAfzal1408/SmokeIncidentSystem"
  },
  {
    title: "AI Industrial IoT Monitoring",
    date: "February 2026",
    description: "AI-driven monitoring using autoencoder models and n8n automation pipelines to detect sensor anomalies. Features interactive React dashboards and scalable PostreSQL backends.",
    tags: ["React", "n8n", "PostgreSQL", "Autoencoder"],
    github: "https://github.com/ZaheerAfzal1408/AnomalyChatbot"
  },
  {
    title: "AbstractIQ Research Assistant",
    date: "March 2026",
    description: "Advanced RAG system designed to transform static research papers and PDF documents into interactive, searchable knowledge bases with hybrid search and direct citations.",
    tags: ["RAG", "Hybrid Search", "NLP"],
    github: "https://github.com/ZaheerAfzal1408/AbstractIQ_RAG_Agent"
  },
  {
    title: "Precise Garments Measurement",
    date: "July 2025",
    description: "Flutter application using real-time image processing to measure garment sizes precisely. Integrated Python for automated edge detection and labeling.",
    tags: ["Flutter", "Python", "Computer Vision"],
    github: "https://github.com/ZaheerAfzal1408/Measurment-main"
  },
  {
    title: "AI Code Fixer and Explainer",
    date: "August 2025",
    description: "An AI-powered tool designed to automatically analyze, debug, and explain programming code to assist developers.",
    tags: ["AI", "LLM", "Code Analysis"],
    github: "https://github.com/ZaheerAfzal1408/AICode-Fixer-and-Explainer"
  }
];

const Projects = () => {
  return (
    <section className="projects section-padding" id="projects">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        
        <div className="projects-grid">
          {projectsData.map((project, index) => (
            <div className="project-card glass-panel" key={index}>
              <div className="project-content">
                <span className="project-date">{project.date}</span>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>
                
                <div className="project-tags">
                  {project.tags.map((tag, tagIndex) => (
                    <span className="tag" key={tagIndex}>{tag}</span>
                  ))}
                </div>
              </div>
              <div className="project-actions">
                {project.github && (
                  <a href={project.github} target="_blank" rel="noreferrer" className="icon-link" aria-label="Source Code">
                    <Code size={20} />
                  </a>
                )}
                {project.live && (
                  <a href={project.live} target="_blank" rel="noreferrer" className="icon-link" aria-label="Live Demo">
                    <ExternalLink size={20} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
