import React from 'react';
import { ExternalLink, Code, Bot } from 'lucide-react';
import './Projects.css';

const projectsData = [
  {
    title: "ScaleMate AI: Multi-Agent Business Intelligence Platform",
    date: "August 2026",
    description: "Executive SuperAgent orchestrator (FastAPI, intent-classification state graph) that routes queries across specialized sub-agents and integrates their outputs into a single response. Integrates GA4, Shopify, and Meta Ads, a Groq Whisper + PyAnnote Meeting Intelligence agent, and a hot-reloadable skill registry that cut LLM token usage per ingestion by ~80%.",
    tags: ["LangGraph", "RAG", "Multi-Agent System", "FastAPI", "Pinecone"],
    agents: ["Growth", "Marketing", "Leads", "Meeting", "Knowledge"],
  },
  {
    title: "Multi-Agent Telemetry & Diagnostics Platform (VizBot)",
    date: "June 2026",
    description: "Architected a LangGraph gateway router (rule-based + LLM intent classification, session-scoped context caching) unifying diagnostic agents as FastAPI sub-applications over a PostgreSQL backend. Built LSTM and Autoencoder anomaly models for coldroom, tank, and smoke-alarm diagnostics, plus NL-to-SQL domain agents sharing a centralized skill-loader and scheduled PDF/Excel reporting.",
    tags: ["LangGraph", "LSTM", "Autoencoder", "FastAPI", "PostgreSQL"],
    agents: ["Live", "Analysis", "Anomaly", "Report"],
  },
  {
    title: "Factory Floor RAG: Industrial Machine Manual Diagnostics",
    date: "July 2026",
    description: "Built a per-machine isolated RAG system (Pinecone namespaces, hybrid BM25 + dense retrieval, FlashRank reranking) enabling technicians to query maintenance procedures and fault diagnostics in natural language across multiple pieces of equipment. Implemented adaptive Groq Vision OCR for scanned manual pages and automated maintenance checklist/safety-warning extraction using Llama 3.3, with OpenRemote tenant-isolated equipment access.",
    tags: ["RAG", "Pinecone", "Hybrid Search", "FlashRank", "OCR"],
  },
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
  },
  {
    title: "Image-Caption Generator",
    date: "January 2025",
    description: "Built an image caption generator using a CNN-LSTM architecture, combining VGG16 for image feature extraction and LSTM for text generation. Trained on the Flickr8k dataset to produce accurate, descriptive captions.",
    tags: ["CNN-LSTM", "Computer Vision", "VGG16"],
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

                {project.agents && (
                  <div className="project-agents">
                    <span className="agents-label">Agents</span>
                    <div className="agent-badges">
                      {project.agents.map((agent, agentIndex) => (
                        <span className="agent-badge" key={agentIndex}>
                          <Bot size={12} />
                          {agent}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="project-tags">
                  {project.tags.map((tag, tagIndex) => (
                    <span className="tag" key={tagIndex}>{tag}</span>
                  ))}
                </div>
              </div>
              {(project.github || project.live) && (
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
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
