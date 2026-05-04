import Reveal from './Reveal.jsx';

export default function About() {
  return (
    <section id="about">
      <div className="container">
        <div className="about-layout">
          <Reveal className="about-text">
            <span className="eyebrow">About</span>
            <h2>I don't think in tasks.<br /><em>I think in problems.</em></h2>
            <p>I go deep until I understand something better than anyone else in the room. Then I fix it.</p>
            <p>I've run operations for an AI data business, restructured a small company's entire go-to-market in Ranchi, and spent three days gossiping with women in a village just to get them government money they were owed. The problem is never what it looks like on paper.</p>
            <p>I build things on the side too. AI agents, automation systems, research tools. Because interesting problems deserve better than manual work.</p>
            <div className="about-chips">
              <span>🐱 Cat person</span>
              <span>⏰ Alarm enthusiast</span>
              <span>🥬 Anti-spinach</span>
              <span>📚 IIM Ranchi</span>
            </div>
          </Reveal>

          <Reveal className="about-visual">
            <figure className="about-portrait">
              <img
                src="/assets/images/aditi.jpg"
                alt="Aditi Agrawal"
                onError={e => { e.target.style.display = 'none'; }}
              />
            </figure>
            <blockquote className="about-quote">
              "Knowledge is not what's in your head but what can be shared."
            </blockquote>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
