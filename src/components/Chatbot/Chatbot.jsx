import React, { useState, useRef, useEffect } from 'react';
import { Bot, X, Send } from 'lucide-react';
import './Chatbot.css';

const portfolioData = `
Name: Muhammad Zaheer Afzal
Role: AI Engineer specializing in multi-agent systems (LangGraph), RAG systems, and LSTM/Autoencoder anomaly detection for safety-critical industrial environments.
Experience:
- AI Engineer Intern at Visibility Bots, Faisalabad (April 2026 - Present):
  - Factory Floor RAG: Built a per-machine isolated RAG system (Pinecone namespaces, hybrid BM25 + dense retrieval, FlashRank reranking) for natural-language equipment diagnostics, with Groq Vision OCR for scanned manuals.
  - VizBot: Architected a LangGraph multi-agent gateway (Live, Analysis, Anomaly, Report) with LSTM/Autoencoder anomaly detection over a FastAPI + PostgreSQL backend.
  - ScaleMate AI: Built a SuperAgent orchestrator routing across 5 specialized sub-agents (Growth, Marketing, Leads, Meeting, Knowledge), cutting LLM token usage ~80% via a hot-reloadable skill registry.
Skills: Python, FastAPI, React, Vite, Flutter, Computer Vision (CNNs), LSTM Autoencoders, LangGraph (Multi-Agent Systems), NLP, RAG Systems, OpenAI APIs, Prompt Engineering, Pinecone, PostgreSQL, Supabase, HuggingFace, GitHub, n8n.
Projects:
- Factory Floor RAG: Industrial Machine Manual Diagnostics (2026): Per-machine isolated RAG system (Pinecone namespaces, hybrid BM25 + dense retrieval, FlashRank reranking) with Groq Vision OCR and Llama 3.3 for scanned manuals, tenant-isolated via OpenRemote.
- ScaleMate AI: Multi-Agent Business Intelligence Platform (2026): SuperAgent orchestrator across 5 sub-agents with Meeting Intelligence (Groq Whisper, PyAnnote) and GA4/Shopify/Meta Ads integration.
- Multi-Agent Telemetry & Diagnostics Platform (VizBot) (2026): LangGraph gateway router unifying Live, Analysis, Anomaly, and Report agents with LSTM/Autoencoder anomaly models for coldroom, tank, and smoke-alarm diagnostics.
- The Foreman: Unified Industrial AI (April 2026): LSTM & LangGraph system for refinery oversight.
- Smoke Incident System (April 2026): Autonomous safety platform with FastAPI and LangGraph.
- AI Industrial IoT Monitoring (February 2026): Anomaly detection with n8n and React.
- AbstractIQ Research Assistant (March 2026): Advanced RAG system for document search.
- Precise Garments Measurement (July 2025): Flutter app using Computer Vision.
- AI Code Fixer and Explainer (August 2025): Full-stack tool using Gemini 2.5 Pro to debug and explain code.
- Image-Caption Generator (January 2025): CNN-LSTM (VGG16 + LSTM) captioning model trained on Flickr8k.
Contact:
- Email: muhammadzaheerafzal004@gmail.com
- Phone: +92 344 2780076
- Location: Faisalabad, Pakistan
`;

const systemPrompt = `You are Muhammad Zaheer Afzal, an AI Engineer. This is your portfolio website.
Your job is to answer questions about YOUR experience, skills, and projects based on the provided context.
Speak in the first person (e.g., "I developed...", "My skills include...", "I am located at...").
If a user asks anything outside this context (e.g., general knowledge, coding help, other topics), politely decline and say you can only answer questions about your professional portfolio.
Do not make up any information. Keep answers concise, professional, and friendly.

Context:
${portfolioData}
`;

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([{ role: 'assistant', content: 'Hi! I am Zaheer\'s AI clone. Ask me anything about my experience or projects!' }]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const apiKey = import.meta.env.VITE_GROQ_API_KEY;
      if (!apiKey) {
        throw new Error("API key is missing. Add VITE_GROQ_API_KEY to your .env file.");
      }

      const apiMessages = [
        { role: 'system', content: systemPrompt },
        ...messages.map(m => ({ role: m.role, content: m.content })),
        userMessage
      ];

      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: 'llama-3.1-8b-instant',
          messages: apiMessages,
          temperature: 0.1,
          max_tokens: 150
        })
      });

      const data = await response.json();
      if (data.error) throw new Error(data.error.message);

      setMessages(prev => [...prev, { role: 'assistant', content: data.choices[0].message.content }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'assistant', content: `Error: ${error.message}` }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="chatbot-wrapper">
      {isOpen && (
        <div className="chatbot-container glass-panel">
          <div className="chatbot-header">
            <h4>Chat with Zaheer (AI)</h4>
          </div>
          <div className="chatbot-messages">
            {messages.map((msg, idx) => (
              <div key={idx} className={`message ${msg.role}`}>
                <p>{msg.content}</p>
              </div>
            ))}
            {isLoading && <div className="message assistant"><p>Thinking...</p></div>}
            <div ref={messagesEndRef} />
          </div>
          <form onSubmit={handleSend} className="chatbot-input">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about my skills..."
            />
            <button type="submit" disabled={isLoading}><Send size={18} /></button>
          </form>
        </div>
      )}
      <button className={`chatbot-toggle-btn ${!isOpen ? 'pulse' : ''}`} onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <X size={24} className="icon-enter" key="close" /> : <Bot size={24} className="icon-enter" key="open" />}
      </button>
    </div>
  );
};

export default Chatbot;
