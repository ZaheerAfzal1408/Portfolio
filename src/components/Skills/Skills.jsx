import './Skills.css';

const specializations = [
  {
    title: 'Generative AI and LLM engineering',
    text: 'LLM applications, prompt engineering and model integration.',
    items: ['LangChain', 'Groq', 'Llama 3.3', 'Hugging Face', 'Prompt Engineering'],
  },
  {
    title: 'RAG and semantic search',
    text: 'Ingestion, OCR, hybrid retrieval and reranking that keep answers grounded in your data.',
    items: ['Pinecone', 'BM25 + dense retrieval', 'FlashRank', 'OCR'],
  },
  {
    title: 'AI agents and multi-agent systems',
    text: 'Agents that classify, route and act, coordinated by a gateway agent.',
    items: ['LangGraph', 'MCP', 'Intent routing', 'NL-to-SQL'],
  },
  {
    title: 'AI automation',
    text: 'Workflows that connect LLMs, APIs and business systems.',
    items: ['n8n', 'GA4', 'Shopify', 'Meta Ads', 'Twilio'],
  },
];

const supporting = [
  { title: 'Anomaly detection', text: 'LSTM and Autoencoder models for industrial IoT sensor data.' },
  { title: 'Computer vision', text: 'CNNs, image processing and image captioning.' },
  { title: 'NLP', text: 'Text generation, classification and natural-language querying.' },
];

const delivery = [
  { title: 'Backend', text: 'Python, FastAPI, REST APIs' },
  { title: 'Databases', text: 'PostgreSQL, MongoDB, Supabase' },
  { title: 'Front end and mobile', text: 'React JS, Flutter' },
  { title: 'Tools', text: 'GitHub, OpenRemote' },
];

const Skills = () => (
  <section className="skills section-padding" id="skills">
    <div className="container">
      <h2 className="section-title">Skills & Expertise</h2>

      <div className="spec-grid">
        {specializations.map((spec) => (
          <article className="spec-card glass-panel" key={spec.title}>
            <h3>{spec.title}</h3>
            <p>{spec.text}</p>
            <ul className="chips">
              {spec.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <h3 className="skills-subtitle">Supporting skills</h3>
      <div className="support-grid">
        {supporting.map((skill) => (
          <div className="support-item" key={skill.title}>
            <h4>{skill.title}</h4>
            <p>{skill.text}</p>
          </div>
        ))}
      </div>

      <h3 className="skills-subtitle">Delivery</h3>
      <dl className="delivery">
        {delivery.map((row) => (
          <div key={row.title}>
            <dt>{row.title}</dt>
            <dd>{row.text}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default Skills;
