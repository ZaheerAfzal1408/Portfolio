import './Experience.css';

const roles = [
  {
    period: 'Aug 2026 to present',
    title: 'AI Engineer',
    company: 'Visibility Bots, Faisalabad',
    points: [
      'Architected AIVAgrowth, a multi-tenant platform of 10+ AI agents behind a LangGraph SuperAgent gateway.',
      'Built a multilingual Voice Agent for calls and chats, and a hybrid RAG Knowledge Agent that grounds its answers.',
      'Exposed platform tools to LLM assistants through MCP servers with key-based access and rate limits.',
    ],
    stack: ['LangGraph', 'MCP', 'RAG', 'FastAPI', 'Next.js', 'MongoDB', 'Pinecone', 'Twilio', 'Deepgram', 'ElevenLabs', 'n8n'],
  },
  {
    period: 'Mar 2026 to Aug 2026',
    title: 'AI Engineer Intern',
    company: 'Visibility Bots, Faisalabad',
    points: [
      'Built Factory Floor RAG, so technicians can ask equipment manuals questions in plain language.',
      'Architected the VizBot gateway that routes queries to Live, Analysis, Anomaly and Report agents.',
      'Built LSTM and Autoencoder anomaly models for coldroom, tank and smoke-alarm diagnostics.',
    ],
    stack: ['Python', 'FastAPI', 'LangGraph', 'Pinecone', 'FlashRank', 'LSTM', 'PostgreSQL', 'OpenRemote'],
  },
];

const Experience = () => (
  <section className="experience section-padding" id="experience">
    <div className="container">
      <h2 className="section-title">Experience</h2>
      <p className="section-lead">From intern to AI Engineer in six months.</p>

      <div className="role-list">
        {roles.map((role) => (
          <article className="role" key={role.title}>
            <span className="role-period">{role.period}</span>
            <div>
              <h3>{role.title}</h3>
              <span className="role-company">{role.company}</span>
              <ul className="role-points">
                {role.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <ul className="chips">
                {role.stack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Experience;
