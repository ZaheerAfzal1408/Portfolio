import React from 'react';
import { Briefcase } from 'lucide-react';
import './About.css';

const About = () => {
  return (
    <section className="about section-padding" id="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        
        <div className="about-content">
          <div className="about-text glass-panel">
            <p>
              I am an AI Engineer focused on multi-agent systems, RAG, and LLM applications. I build
              intelligent agents, real-time IoT diagnostics, anomaly detection systems, and
              LangGraph-orchestrated business intelligence platforms for e-commerce growth and
              marketing optimization.
            </p>
          </div>
          
          <div className="about-grid">
            {/* Experience */}
            <div className="about-card glass-panel">
              <div className="card-header">
                <Briefcase className="card-icon" />
                <h3>Experience</h3>
              </div>
              <div className="timeline">
                <div className="timeline-item">
                  <h4>AI Engineer</h4>
                  <h5>Visibility Bots, Faisalabad</h5>
                  <span className="date">March 2026 – Present</span>
                  <span className="date">Intern (Mar – Aug 2026) → AI Engineer (Aug 2026 – Present)</span>
                  <ul className="timeline-highlights">
                    <li>
                      <strong>Factory Floor RAG:</strong> Built a per-machine isolated RAG system
                      (Pinecone namespaces, hybrid BM25 + dense retrieval, FlashRank reranking) for
                      natural-language equipment diagnostics, with vision-based OCR for scanned manuals.
                    </li>
                    <li>
                      <strong>VizBot:</strong> Architected a LangGraph gateway router (Live,
                      Analysis, Anomaly, Report agents) with LSTM/Autoencoder anomaly detection over a
                      FastAPI + OpenRemote/PostgreSQL backend, plus automated PDF/Excel reporting.
                    </li>
                    <li>
                      <strong>AIVAgrowth:</strong> Architected a multi-tenant platform of 10+ AI agents
                      (Next.js, Prisma, FastAPI, MongoDB) behind a LangGraph SuperAgent
                      gateway, exposed to LLM assistants through an MCP server with per-tenant access
                      and rate limits.
                    </li>
                  </ul>
                </div>
              </div>
            </div>


          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
