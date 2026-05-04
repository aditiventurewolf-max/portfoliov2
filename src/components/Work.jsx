import { useState } from 'react';
import Reveal from './Reveal.jsx';

const CARDS = [
  // ─── OPERATIONS ────────────────────────────────────────────
  {
    key: 'scaler-ops', category: 'operations',
    tag: 'Operations · Scaler AI Labs',
    title: "Running an AI Data Business from the Director's Office",
    desc: 'Managed a cross-functional team of 8 and 15+ vendor relationships. Owned end-to-end delivery operations for an AI data infrastructure business. Built internal QA systems and reduced manual processing time by 30%.',
  },
  {
    key: 'agri-gtm', category: 'operations',
    tag: 'Operations · Consulting',
    title: 'Restructuring a Go-to-Market for an Agri-SME in Ranchi',
    desc: 'Diagnosed structural gaps across 4 distribution channels through field visits and stakeholder interviews. Delivered a phased go-to-market restructuring roadmap for a business with Rs. 40L in annual revenue.',
  },
  {
    key: 'rasabera', category: 'operations',
    tag: 'Operations · Field',
    title: 'Last-Mile Welfare Delivery in Rasabera Village',
    desc: 'Got 30 women access to Rs. 3,000/month in government welfare payments they were owed but not receiving. The bottleneck was not logistics. It was trust. Solved that first.',
  },
  // ─── EXISTING WRITING / ANALYSIS / STRATEGY ────────────────
  {
    key: 'petcare', category: 'writing',
    tag: 'Writing · The Daily Brief',
    title: 'Why Indian Startups Are Betting Big on Your Dog',
    desc: 'From ₹1.6B to ₹7B — the pandemic pet boom, premiumization, and the trust gap creating India\'s next unicorn opportunity.',
  },
  {
    key: 'linkedin', category: 'analysis',
    tag: 'Research · Algorithm',
    title: 'How the LinkedIn Algorithm Actually Works',
    desc: 'Based on 318,842 posts and LinkedIn\'s own engineering blog. Why the same content gets 12 likes for you and 50,000 impressions for someone else.',
  },
  {
    key: 'skincare', category: 'analysis',
    tag: 'UX Analysis · Skincare',
    title: 'Personalising Skincare — Brand & UX Audit',
    desc: 'A full audit identifying where the site loses customers and a user journey redesign that actually delivers the "personal touch" the brand promises.',
  },
  {
    key: 'stimuler', category: 'analysis',
    tag: 'UX Analysis · App',
    title: 'Stimuler — App UX Teardown',
    desc: 'Onboarding friction, the premature Pro push on Day 4, and the small UI details causing drop-offs on a language learning app.',
  },
  {
    key: 'naxatra', category: 'strategy',
    tag: 'Brand Strategy · EV',
    title: 'Naxatra Labs — "Density is Destiny"',
    desc: 'Narrative strategy for an axial flux motor startup. Repositioned them from component manufacturer to Performance Architect.',
  },
  {
    key: 'consent', category: 'writing',
    tag: 'Writing · MyMuse',
    title: 'Life of Consent',
    desc: 'Demolishing misconceptions about consent — what it is, what it absolutely is not, and why the conversation matters more than we admit.',
  },
];

const FILTERS = ['all', 'operations', 'writing', 'analysis', 'strategy'];

export default function Work({ onOpen }) {
  // OPERATIONS is the default visible tab.
  const [active, setActive] = useState('operations');

  // Cards under OPERATIONS use the same component but don't have modal bodies
  // in pieces.js yet — guard so the click is a no-op for those.
  const handleOpen = (card) => {
    if (card.category === 'operations') return;
    onOpen(card.key);
  };

  return (
    <section id="work">
      <div className="container work-container">

        <div className="work-sticky">
          <Reveal className="section-header">
            <span className="eyebrow">Selected Work</span>
            <h2>Things I've built,<br />fixed, and figured out.</h2>
          </Reveal>
          <Reveal className="work-filter">
            {FILTERS.map(f => (
              <button
                key={f}
                className={`filter-btn${active === f ? ' active' : ''}`}
                onClick={() => setActive(f)}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </Reveal>
        </div>

        <div className="work-cards-col">
          <div className="work-grid">
            {CARDS.map((card, i) => {
              const show = active === 'all' || card.category === active;
              const isOps = card.category === 'operations';
              return (
                <Reveal
                  key={card.key}
                  as="article"
                  className={`work-card${show ? '' : ' hidden'}`}
                  style={{ transitionDelay: `${i * 0.06}s` }}
                >
                  <span className="work-tag">{card.tag}</span>
                  <h3 className="work-title">{card.title}</h3>
                  <p className="work-desc">{card.desc}</p>
                  {!isOps && (
                    <button className="work-read" onClick={() => handleOpen(card)}>Read piece →</button>
                  )}
                </Reveal>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
