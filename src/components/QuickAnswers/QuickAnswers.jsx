import { useState } from 'react';
import './QuickAnswers.css';

const answers = [
  {
    question: 'What do you build?',
    answer: 'Multi-agent systems, RAG applications and LLM products, plus LSTM and Autoencoder anomaly detection for industrial equipment.',
  },
  {
    question: 'Which project should I see first?',
    answer: 'AIVAgrowth: a multi-tenant platform of 10+ AI agents behind a LangGraph SuperAgent gateway.',
  },
  {
    question: 'Where do you work now?',
    answer: 'I am an AI Engineer at Visibility Bots in Faisalabad. I joined as an intern in March 2026 and became AI Engineer in August 2026.',
  },
  {
    question: 'What is your tech stack?',
    answer: 'Python, FastAPI, LangGraph, LangChain, Pinecone, PostgreSQL, MongoDB, n8n and React JS.',
  },
  {
    question: 'How can I reach you?',
    answer: 'Email muhammadzaheerafzal004@gmail.com, call +92 344 2780076, or use the contact form below.',
  },
];

const QuickAnswers = () => {
  const [active, setActive] = useState(0);

  return (
    <section className="quick-answers section-padding" id="quick-answers">
      <div className="container">
        <h2 className="section-title">Quick Answers for Recruiters</h2>
        <div className="qa-questions">
          {answers.map((item, index) => (
            <button
              type="button"
              key={item.question}
              className={index === active ? 'qa-chip active' : 'qa-chip'}
              aria-pressed={index === active}
              onClick={() => setActive(index)}
            >
              {item.question}
            </button>
          ))}
        </div>
        <p className="qa-answer glass-panel" aria-live="polite">{answers[active].answer}</p>
      </div>
    </section>
  );
};

export default QuickAnswers;
