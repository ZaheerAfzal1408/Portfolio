import React from 'react';
import { Analytics } from "@vercel/analytics/react";
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Highlights from './components/Highlights/Highlights';
import About from './components/About/About';
import Experience from './components/Experience/Experience';
import Projects from './components/Projects/Projects';
import Skills from './components/Skills/Skills';
import QuickAnswers from './components/QuickAnswers/QuickAnswers';
import Contact from './components/Contact/Contact';
import Chatbot from './components/Chatbot/Chatbot';

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <Highlights />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <QuickAnswers />
        <Contact />
      </main>
      <Chatbot />
      <Analytics />
    </div>
  );
}

export default App;
