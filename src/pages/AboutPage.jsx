import React from 'react';
import { Heart, Sparkles, Sun, ArrowRight } from 'lucide-react';

export default function AboutPage({ onGoShop }) {
  return (
    <section className="section-block">
      <div className="container">
        <div className="about-hero-card">
          <div className="about-photo">
            <img
              src="images/about-shea-hibiscus.jpg"
              alt="Handmade unrefined shea butter and dried hibiscus flowers"
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <span className="section-kicker" style={{ marginBottom: 0 }}>
              Our story
            </span>
            <h1 className="section-title" style={{ fontSize: 'clamp(1.85rem, 4.5vw, 2.6rem)' }}>
              Made with love, made to glow
            </h1>
            <p style={{ color: '#4d1930', lineHeight: 1.65 }}>
              Zuri Glow makes lip care and body scrubs from real shea butter and hibiscus. We make
              small batches so everything stays fresh. Our goal is simple: soft skin, happy lips,
              and a little extra glow every day.
            </p>
            <div style={{ paddingTop: 4 }}>
              <button type="button" className="btn-primary-shea" onClick={onGoShop}>
                Shop bestsellers
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>

        <div className="about-pillars">
          <div className="pillar-card">
            <div className="pillar-icon">
              <Sun size={22} />
            </div>
            <h3 style={{ fontSize: '1.15rem', color: 'var(--hibiscus)', marginBottom: 6 }}>
              Real Shea Butter
            </h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--muted-text)' }}>
              Unrefined golden shea butter for deep, lasting moisture without heavy fillers.
            </p>
          </div>

          <div className="pillar-card">
            <div className="pillar-icon">
              <Heart size={22} />
            </div>
            <h3 style={{ fontSize: '1.15rem', color: 'var(--hibiscus)', marginBottom: 6 }}>
              Real Hibiscus Infusion
            </h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--muted-text)' }}>
              We steep real crimson hibiscus petals for natural tint, gentle exfoliation, and a
              healthy glow.
            </p>
          </div>

          <div className="pillar-card">
            <div className="pillar-icon">
              <Sparkles size={22} />
            </div>
            <h3 style={{ fontSize: '1.15rem', color: 'var(--hibiscus)', marginBottom: 6 }}>
              Fresh Small Batches
            </h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--muted-text)' }}>
              Mixed, potted, and sealed in small batches so every jar arrives fresh and lush.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
