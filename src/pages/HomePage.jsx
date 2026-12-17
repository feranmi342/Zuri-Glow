import React, { useState } from 'react';
import {
  ArrowDown,
  Sparkles,
  Truck,
  Banknote,
  Gift,
  Plus,
  MessageCircle,
  Wand2,
} from 'lucide-react';
import { PRODUCTS, TRUST_BENEFITS, formatNaira, buildWhatsAppLink } from '../data/mockData';

const FILTERS = ['All', 'Lip care', 'Skin scrubs'];

const BENEFIT_ICONS = {
  delivery: Truck,
  cod: Banknote,
  'free-shipping': Gift,
};

export default function HomePage({ onSelectProduct, onAddToCart, onStartQuiz }) {
  const [activeFilter, setActiveFilter] = useState('All');

  const visibleProducts =
    activeFilter === 'All'
      ? PRODUCTS
      : PRODUCTS.filter((item) => item.category === activeFilter);

  const scrollToBestsellers = () => {
    const el = document.getElementById('bestsellers');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const heroWhatsAppUrl = buildWhatsAppLink(
    'Hello Zuri Glow! ✨ I would like to chat about your lip care and body scrubs.'
  );

  return (
    <>
      <section className="hero-section">
        <div className="container">
          <div className="hero-card">
            <div className="hero-copy">
              <span className="eyebrow-pill">
                <span className="eyebrow-dot" />
                Made fresh in small batches
              </span>

              <h1 className="hero-title">
                <span className="hero-title-line">Soft lips.</span>
                <span className="hero-title-line">Glowing skin.</span>
                <span className="hero-title-line">Zero stress.</span>
              </h1>

              <p className="hero-sub">
                Lip care and body scrubs made with real shea butter and hibiscus. Simple, sweet and
                made to make you glow.
              </p>

              <div className="hero-cta-row">
                <button
                  type="button"
                  className="btn-primary-shea"
                  onClick={scrollToBestsellers}
                >
                  Shop bestsellers
                  <ArrowDown size={18} strokeWidth={2.5} />
                </button>

                <a
                  href={heroWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-hero-whatsapp"
                >
                  <MessageCircle size={18} strokeWidth={2.4} />
                  Chat on WhatsApp
                </a>

                <button
                  type="button"
                  className="btn-hero-quiz"
                  onClick={onStartQuiz}
                >
                  <Wand2 size={17} strokeWidth={2.3} />
                  Take the quiz
                </button>
              </div>

              <div className="hero-meta-chips">
                <span className="hero-meta-chip">100% Shea &amp; Hibiscus</span>
                <span className="hero-meta-chip">Fast delivery</span>
              </div>
            </div>

            <div className="hero-media">
              <div className="hero-photo-frame">
                <img
                  src="images/hero-zuri.jpg"
                  alt="Smiling woman with glossy hibiscus-berry lips"
                />
              </div>

              <div className="hero-floating-tag">
                <div>
                  <strong>Hibiscus Lip Butter</strong>
                  <span>Our #1 lip glow staple</span>
                </div>
                <span className="tag-price-badge">₦4,500</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="bestsellers" className="section-block">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-kicker">
                <Sparkles size={13} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                Fresh on the shelf
              </span>
              <h2 className="section-title">Pick your glow</h2>
              <p style={{ color: 'var(--muted-text)', marginTop: 4, fontSize: '0.96rem' }}>
                Lip care and scrubs your skin will love.
              </p>
            </div>

            <div className="filter-row" role="tablist" aria-label="Filter products">
              {FILTERS.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === filter}
                  className={`filter-pill ${activeFilter === filter ? 'active' : ''}`}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="product-grid">
            {visibleProducts.map((product) => (
              <article key={product.id} className="product-card">
                <div
                  className="product-thumb-wrap"
                  onClick={() => onSelectProduct(product.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') onSelectProduct(product.id);
                  }}
                >
                  <img src={product.image} alt={product.name} />
                  <span className="product-badge">{product.badge}</span>
                  <span className="product-cat-tag">{product.category}</span>
                </div>

                <div className="product-info">
                  <div className="product-title-row">
                    <button
                      type="button"
                      className="product-name-btn"
                      onClick={() => onSelectProduct(product.id)}
                    >
                      {product.name}
                    </button>
                    <span className="product-price">{formatNaira(product.price)}</span>
                  </div>
                  <p className="product-tagline">{product.tagline}</p>

                  <div className="product-actions">
                    <button
                      type="button"
                      className="btn-card-add"
                      onClick={() => onAddToCart(product, 1)}
                    >
                      <Plus size={16} strokeWidth={2.8} />
                      Add to bag
                    </button>
                    <button
                      type="button"
                      className="btn-card-view"
                      onClick={() => onSelectProduct(product.id)}
                    >
                      View
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Demo Video Section ── */}
      <section className="demo-video-section" aria-label="See Zuri Glow in action">
        <div className="container">
          <div className="demo-video-inner">
            <div className="demo-video-copy">
              <span className="section-kicker">
                <Sparkles size={13} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                See it in action
              </span>
              <h2 className="section-title">Watch the glow happen</h2>
              <p style={{ color: 'var(--muted-text)', fontSize: '0.97rem', lineHeight: 1.6 }}>
                From raw shea butter to silky scrubs — a quick look at the Zuri Glow range and
                how it feels on your skin.
              </p>
            </div>

            <div className="demo-video-frame">
              <video
                src="zurig-demo.mp4"
                controls
                playsInline
                preload="metadata"
                aria-label="Zuri Glow demo video"
              />
              <div className="demo-video-badge">
                <span className="eyebrow-dot" />
                Zuri Glow — real results
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="trust-strip-section" aria-label="Store promises">
        <div className="container">
          <div className="trust-strip">
            {TRUST_BENEFITS.map((benefit) => {
              const Icon = BENEFIT_ICONS[benefit.id] || Truck;
              return (
                <div key={benefit.id} className="trust-item">
                  <div className="trust-icon-circle">
                    <Icon size={20} strokeWidth={2.3} />
                  </div>
                  <div>
                    <h3>{benefit.title}</h3>
                    <p>{benefit.subtext}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
