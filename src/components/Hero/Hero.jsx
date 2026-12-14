import React from 'react';
import { Mail, Download } from 'lucide-react';
import './Hero.css';
import profileImg from '../../assets/picture.png';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="container hero-content animate-fade-in">
        <div className="hero-text-content">
          <span className="hero-badge">
            <span className="badge-dot" />
            Open to AI Engineer opportunities
          </span>
          <h1 className="hero-greeting">Hi, I'm</h1>
          <h1 className="hero-name">
            <span className="gradient-text animated-name">Zaheer Afzal</span>
          </h1>
          <h1 className="hero-role">AI Engineer</h1>

          <p className="hero-pitch">
            I build multi-agent systems and RAG applications that turn industrial data and
            business data into clear answers.
          </p>
          <ul className="hero-focus">
            <li>Multi-Agent Systems</li>
            <li>RAG</li>
            <li>LLM Applications</li>
            <li>Anomaly Detection</li>
          </ul>
          
          <div className="hero-cta">
            <a href="/Zaheer_Afzal_CV.pdf" download className="btn btn-primary">
              Resume <Download size={18} />
            </a>
            <a href="#projects" className="btn btn-secondary">
              View projects
            </a>
            <a href="#contact" className="btn btn-secondary">
              Contact
            </a>
          </div>

          <div className="hero-socials">
            <a href="https://linkedin.com/in/mzaheerafzal" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect width="4" height="12" x="2" y="9"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            </a>
            <a href="https://github.com/ZaheerAfzal1408" target="_blank" rel="noreferrer" aria-label="GitHub">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.03c3.15-.38 6.5-1.4 6.5-7.17A5.5 5.5 0 0 0 19 5.5A5.5 5.5 0 0 0 19 2c0 0-1.5-.5-5 2a16.1 16.1 0 0 0-4 0c-3.5-2.5-5-2-5-2a5.5 5.5 0 0 0 0 3.5A5.5 5.5 0 0 0 3 7.8c0 5.76 3.35 6.78 6.5 7.16A4.8 4.8 0 0 0 8 18v4"></path></svg>
            </a>
            <a href="mailto:muhammadzaheerafzal004@gmail.com" aria-label="Email">
              <Mail size={24} />
            </a>
          </div>
        </div>
        
        <div className="hero-visual">
          <div className="blob-container">
            <img src={profileImg} alt="Zaheer Afzal" className="profile-img" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
