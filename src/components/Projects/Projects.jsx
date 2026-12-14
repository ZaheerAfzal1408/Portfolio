import React from 'react';
import { ExternalLink, Code, Bot } from 'lucide-react';
import './Projects.css';

const projectsData = [
  {
    title: "AIVAgrowth: Multi-Agent Business Growth Platform",
    date: "August 2026",
    description: "A multi-tenant growth platform where AI agents find leads, run campaigns, answer customers and report on growth. A LangGraph SuperAgent routes each request to the right agent, asks a follow-up when it is unclear, and returns one answer.",
    tags: ["LangGraph", "MCP", "RAG", "FastAPI", "Next.js", "MongoDB", "Pinecone"],
    featured: true,
    areas: [
      {
        title: "Sales",
        features: ["Lead generation", "Lead enrichment and scoring", "Qualification pipeline", "Proposals", "Booking pages"],
      },
      {
        title: "Marketing",
        features: ["Email marketing", "WhatsApp marketing", "Social content and campaigns", "Meta and Google Ads", "Competitor research", "Website traffic analytics"],
      },
      {
        title: "Customer support",
        features: ["AI voice agent for calls", "Inbox for WhatsApp, Instagram and Messenger", "Answers from company knowledge"],
      },
      {
        title: "Leadership",
        features: ["Executive dashboard", "Growth reports", "Meeting notes and action items"],
      },
    ],
    points: [
      "Hybrid RAG with dense and BM25 retrieval, rank fusion and FlashRank reranking.",
      "MCP servers that let LLM assistants use platform tools, with key-based access and rate limits.",
    ],
  },
  {
    title: "Multi-Agent Telemetry & Diagnostics Platform (VizBot)",
    date: "June 2026",
    description: "Ask questions about an industrial site in English or Roman Urdu. A LangGraph gateway finds the equipment you mean, asks back when a question is unclear, and routes it to live, analysis, anomaly or report agents.",
    tags: ["LangGraph", "Knowledge Graph", "LSTM", "Autoencoder", "FastAPI", "PostgreSQL", "React"],
    featured: true,
    areas: [
      {
        title: "Live monitoring",
        features: ["Current sensor readings", "Storage tank alarms", "Smoke alarm status", "Energy, flow meters and batteries", "Production by shift"],
      },
      {
        title: "Analysis",
        features: ["Trends and charts over any period", "Plant-wide questions", "Tank filling and draining", "Cooling cycles"],
      },
      {
        title: "Diagnostics",
        features: ["LSTM and Autoencoder anomaly detection", "Fire incident checks", "Assets, limits and faults in a knowledge graph", "Learning from engineer feedback, with review"],
      },
      {
        title: "Reports",
        features: ["PDF and Excel reports", "Daily, weekly and monthly schedules", "Email delivery"],
      },
    ],
  },
  {
    title: "Factory Floor RAG: Industrial Machine Manual Diagnostics",
    date: "July 2026",
    description: "Technicians ask machine manuals about maintenance and faults. Each machine has its own isolated index, with OCR for scanned pages.",
    tags: ["RAG", "Pinecone", "Hybrid Search", "FlashRank", "OCR"],
    featured: true,
    flow: ["Scanned manual", "Vision OCR", "Per-machine Pinecone namespace", "BM25 and dense retrieval", "FlashRank reranking", "Grounded answer"],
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
    title: "MeasureMate: Garment Size Measurement Application",
    date: "July 2025",
    description: "BS Final Year Project. Flutter application using real-time image processing to measure finished garment dimensions for denim jeans and sweatshirts, with Python for automated edge detection, labeling, and accuracy comparison.",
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

const ProjectCard = ({ project }) => (
  <div className={project.featured ? 'project-card featured glass-panel' : 'project-card glass-panel'}>
    <div className="project-content">
      <div className="project-head">
        <div>
          <span className="project-date">{project.date}</span>
          <h3 className="project-title">{project.title}</h3>
        </div>
        <p className="project-desc">{project.description}</p>
      </div>

      {project.areas && (
        <div className="project-areas">
          {project.areas.map((area) => (
            <div className="project-area" key={area.title}>
              <h4>{area.title}</h4>
              <ul>
                {area.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {project.flow && (
        <ol className="project-flow" aria-label="How it works">
          {project.flow.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      )}

      {project.points && (
        <ul className="project-points">
          {project.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      )}

      {project.agents && (
        <div className="project-agents">
          <span className="agents-label">Agents</span>
          <div className="agent-badges">
            {project.agents.map((agent) => (
              <span className="agent-badge" key={agent}>
                <Bot size={12} />
                {agent}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="project-tags">
        {project.tags.map((tag) => (
          <span className="tag" key={tag}>{tag}</span>
        ))}
      </div>
    </div>
    {(project.github || project.live) && (
      <div className="project-actions">
        {project.github && (
          <a href={project.github} target="_blank" rel="noreferrer" className="icon-link" aria-label="Source Code">
            <Code size={18} />
            Source on GitHub
          </a>
        )}
        {project.live && (
          <a href={project.live} target="_blank" rel="noreferrer" className="icon-link" aria-label="Live Demo">
            <ExternalLink size={18} />
            Live demo
          </a>
        )}
      </div>
    )}
  </div>
);

const Projects = () => {
  return (
    <section className="projects section-padding" id="projects">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>

        <div className="featured-list">
          {projectsData.filter((project) => project.featured).map((project) => (
            <ProjectCard project={project} key={project.title} />
          ))}
        </div>

        <h3 className="more-title">More work</h3>
        <div className="projects-grid">
          {projectsData.filter((project) => !project.featured).map((project) => (
            <ProjectCard project={project} key={project.title} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
