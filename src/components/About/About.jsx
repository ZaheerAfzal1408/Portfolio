import React from 'react';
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
        </div>
      </div>
    </section>
  );
};

export default About;
