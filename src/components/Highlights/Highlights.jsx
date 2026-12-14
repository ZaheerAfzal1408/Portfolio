import './Highlights.css';

const highlights = [
  { value: '3', label: 'Flagship AI platforms built at Visibility Bots' },
  { value: '10+', label: 'AI agents in the AIVAgrowth platform' },
  { value: '6 months', label: 'From AI Engineer Intern to AI Engineer' },
  { value: '2 domains', label: 'Industrial IoT and e-commerce growth' },
];

const Highlights = () => (
  <section className="highlights" aria-label="Highlights">
    <div className="container highlights-grid">
      {highlights.map((item) => (
        <div className="highlight glass-panel" key={item.label}>
          <strong>{item.value}</strong>
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  </section>
);

export default Highlights;
