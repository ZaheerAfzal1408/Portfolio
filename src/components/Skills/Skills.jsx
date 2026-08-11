import React from 'react';
import { Code, Database, Server, Settings, Cpu } from 'lucide-react';
import './Skills.css';

const Skills = () => {
  return (
    <section className="skills section-padding" id="skills">
      <div className="container">
        <h2 className="section-title">Skills & Expertise</h2>
        
        <div className="skills-container">
          <div className="skills-column">
            <div className="skill-category glass-panel">
              <div className="category-header">
                <Code className="category-icon" />
                <h3>Languages & Frameworks</h3>
              </div>
              <ul className="skill-list">
                <li>Python Programming</li>
                <li>FastAPI</li>
                <li>React / Vite</li>
                <li>Flutter</li>
              </ul>
            </div>

            <div className="skill-category glass-panel">
              <div className="category-header">
                <Cpu className="category-icon" />
                <h3>AI & Machine Learning</h3>
              </div>
              <ul className="skill-list">
                <li>Computer Vision (CNNs)</li>
                <li>LSTM Autoencoders</li>
                <li>LangGraph (Multi-Agent Systems)</li>
                <li>NLP & RAG Systems</li>
                <li>OpenAI APIs & Prompt Engineering</li>
              </ul>
            </div>
          </div>

          <div className="skills-column">
            <div className="skill-category glass-panel">
              <div className="category-header">
                <Database className="category-icon" />
                <h3>Databases & Cloud</h3>
              </div>
              <ul className="skill-list">
                <li>Pinecone (Vector DB)</li>
                <li>PostgreSQL</li>
                <li>Supabase</li>
              </ul>
            </div>

            <div className="skill-category glass-panel">
              <div className="category-header">
                <Settings className="category-icon" />
                <h3>Tools & Automation</h3>
              </div>
              <ul className="skill-list">
                <li>n8n (Workflow Automation)</li>
                <li>IoT Sensor Data Processing</li>
                <li>HuggingFace</li>
                <li>GitHub</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
