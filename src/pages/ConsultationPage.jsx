import React, { useState } from 'react';
import { MessageCircle, CheckCircle2, Sparkles } from 'lucide-react';
import { buildWhatsAppLink } from '../data/mockData';

const HELP_OPTIONS = [
  'Dry lips',
  'Dark lips',
  'Dull skin',
  'Rough skin',
  'Something else',
];

const SKIN_TYPE_OPTIONS = ['Dry', 'Oily', 'Sensitive', 'Not sure'];

const HOW_IT_WORKS = [
  '1. Tell us what you need',
  '2. We suggest the best products',
  '3. Order on WhatsApp and pay when it arrisves',
];

const FAQS = [
  {
    q: 'Is the advice really free?',
    a: 'Yes! No pressure to buy.',
  },
  {
    q: 'How fast will you reply?',
    a: 'We reply as soon as we can, usually the same day.',
  },
  {
    q: 'Can I ask about any product?',
    a: 'Of course. Ask us anything.',
  },
];

export default function ConsultationPage() {
  const [name, setName] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [needHelpWith, setNeedHelpWith] = useState(HELP_OPTIONS[0]);
  const [skinType, setSkinType] = useState(SKIN_TYPE_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    const lines = [
      'Hello Zuri Glow! ✨ I would love some free skin & lip care advice:',
      '',
      `Name: ${name.trim() || 'Not provided'}`,
      ...(whatsappNumber.trim() ? [`WhatsApp number: ${whatsappNumber.trim()}`] : []),
      `What I need help with: ${needHelpWith}`,
      `Skin type: ${skinType}`,
      `Message: ${message.trim() || 'Please help me pick the right product!'}`,
    ];

    const url = buildWhatsAppLink(lines.join('\n'));
    window.open(url, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  return (
    <section className="section-block">
      <div className="container">
        <div className="quiz-shell">
          <div style={{ marginBottom: 22 }}>
            <span className="section-kicker">
              <Sparkles size={13} style={{ verticalAlign: 'middle', marginRight: 5 }} />
              Free Advice
            </span>
            <h1 className="section-title">Not sure what to use? Let&apos;s chat.</h1>
            <p style={{ color: 'var(--muted-text)', marginTop: 6, fontSize: '0.98rem' }}>
              Tell us what your skin needs. We&apos;ll help you pick the right product, free.
            </p>
          </div>

          <div className="consult-card">
            <form className="consult-form" onSubmit={handleSubmit}>
              <div className="form-field">
                <label className="form-label" htmlFor="consult-name">
                  Your name
                </label>
                <input
                  id="consult-name"
                  type="text"
                  className="form-input"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="consult-whatsapp">
                  Your WhatsApp number
                </label>
                <input
                  id="consult-whatsapp"
                  type="tel"
                  className="form-input"
                  placeholder="e.g. 0800 000 0000"
                  value={whatsappNumber}
                  onChange={(e) => setWhatsappNumber(e.target.value)}
                  required
                />
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="consult-need">
                  What do you need help with?
                </label>
                <select
                  id="consult-need"
                  className="form-select"
                  value={needHelpWith}
                  onChange={(e) => setNeedHelpWith(e.target.value)}
                >
                  {HELP_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="consult-skin">
                  Your skin type
                </label>
                <select
                  id="consult-skin"
                  className="form-select"
                  value={skinType}
                  onChange={(e) => setSkinType(e.target.value)}
                >
                  {SKIN_TYPE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="consult-message">
                  Tell us more
                </label>
                <textarea
                  id="consult-message"
                  className="form-textarea"
                  placeholder="Share what you've tried or what glow you want..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              <button type="submit" className="btn-whatsapp">
                <MessageCircle size={20} strokeWidth={2.4} />
                Get my advice
              </button>
            </form>

            {submitted && (
              <div className="consult-thanks-banner" role="status">
                <CheckCircle2 size={20} />
                <span>Thanks! We&apos;ll reply on WhatsApp soon.</span>
              </div>
            )}
          </div>

          <div style={{ marginTop: 30 }}>
            <h2 style={{ fontSize: '1.35rem', color: 'var(--hibiscus)' }}>How it works</h2>
            <div className="how-grid">
              {HOW_IT_WORKS.map((step) => (
                <div key={step} className="how-card">
                  {step}
                </div>
              ))}
            </div>
          </div>

          <div style={{ marginTop: 28 }}>
            <h2 style={{ fontSize: '1.35rem', color: 'var(--hibiscus)' }}>Quick answers</h2>
            <div className="faq-list">
              {FAQS.map((item) => (
                <div key={item.q} className="faq-card">
                  <h3>{item.q}</h3>
                  <p>{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
