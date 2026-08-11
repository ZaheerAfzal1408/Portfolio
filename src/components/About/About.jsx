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
              I am an AI Engineer specializing in multi-agent systems (LangGraph), RAG systems, and
              LSTM/Autoencoder anomaly detection. I build real-time IoT telemetry, diagnostics, and
              natural-language business intelligence platforms for safety-critical industrial
              environments  from Pinecone-backed retrieval pipelines to LLM-orchestrated agent
              networks running in production.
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
                  <h4>AI Engineer Intern</h4>
                  <h5>Visibility Bots, Faisalabad</h5>
                  <span className="date">April 2026 – Present</span>
                  <ul className="timeline-highlights">
                    <li>
                      <strong>Factory Floor RAG:</strong> Built a per-machine isolated RAG system
                      (Pinecone namespaces, hybrid BM25 + dense retrieval, FlashRank reranking) for
                      natural-language equipment diagnostics, with Groq Vision OCR for scanned manuals.
                    </li>
                    <li>
                      <strong>VizBot:</strong> Architected a LangGraph multi-agent gateway (Live,
                      Analysis, Anomaly, Report) with LSTM/Autoencoder anomaly detection over a
                      FastAPI + PostgreSQL backend, plus scheduled PDF/Excel reporting.
                    </li>
                    <li>
                      <strong>ScaleMate AI:</strong> Built a SuperAgent orchestrator routing across
                      5 specialized sub-agents (Growth, Marketing, Leads, Meeting, Knowledge),
                      cutting LLM token usage ~80% via a hot-reloadable skill registry.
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
