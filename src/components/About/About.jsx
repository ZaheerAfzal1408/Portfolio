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
              I am an AI Engineer specializing in industrial IoT monitoring and multi-agent systems. 
              With a strong foundation in Artificial Intelligence, I focus on deploying real-world AI 
              in safety-critical environments. My expertise spans building production-grade anomaly 
              detection platforms using advanced deep learning architectures like LSTM Autoencoders.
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
                  <p>Developed Predictive Maintenance baselines using LSTM Autoencoders to achieve total operational visibility and detect sensor faults across hierarchical industrial networks.</p>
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
