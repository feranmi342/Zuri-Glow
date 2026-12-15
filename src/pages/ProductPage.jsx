import React, { useState, useEffect } from 'react';
import { ArrowLeft, ShoppingBag, Sparkles, Check } from 'lucide-react';
import { PRODUCTS, formatNaira, buildWhatsAppLink } from '../data/mockData';

export default function ProductPage({ product, onBack, onAddToCart, onSelectProduct }) {
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    setQuantity(1);
    setJustAdded(false);
  }, [product.id]);

  const otherProducts = PRODUCTS.filter((p) => p.id !== product.id);

  const handleAdd = () => {
    onAddToCart(product, quantity);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1600);
  };

  const askWhatsAppUrl = buildWhatsAppLink(
    `Hello Zuri Glow! ✨ I have a quick question about ${product.name}. Is it right for me?`
  );

  return (
    <section className="section-block">
      <div className="container">
        <button type="button" className="back-pill-btn" onClick={onBack}>
          <ArrowLeft size={16} />
          Back to shop
        </button>

        <div className="product-detail-card">
          <div className="detail-image-box">
            <img src={product.image} alt={product.name} />
          </div>

          <div className="detail-body">
            <span className="detail-category-chip">
              {product.category} • {product.badge}
            </span>

            <h1 className="detail-title">{product.name}</h1>

            <div>
              <div className="detail-price-row">
                <span className="detail-price">{formatNaira(product.price)}</span>
                <span className="detail-size-pill">{product.size}</span>
              </div>
              <p style={{ fontSize: '0.88rem', color: 'var(--muted-text)', marginTop: 4, fontWeight: 600 }}>
                Made fresh. Gentle on your skin.
              </p>
            </div>

            <p className="detail-description">{product.description}</p>

            <div className="detail-subbox">
              <h4>What&apos;s inside</h4>
              <div className="ingredient-chips">
                {product.ingredients.map((ing) => (
                  <span key={ing} className="ingredient-chip">
                    {ing}
                  </span>
                ))}
              </div>
            </div>

            <div className="detail-subbox">
              <h4>How to use</h4>
              <p style={{ fontSize: '0.9rem', color: '#4d1930' }}>{product.howToUse}</p>
            </div>

            <div className="detail-purchase-bar">
              <div className="qty-stepper" aria-label="Select quantity">
                <button
                  type="button"
                  className="qty-btn"
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                >
                  −
                </button>
                <span className="qty-value">{quantity}</span>
                <button
                  type="button"
                  className="qty-btn"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((q) => q + 1)}
                >
                  +
                </button>
              </div>

              <button
                type="button"
                className="btn-primary-shea"
                style={{ flex: 1, minWidth: 200 }}
                onClick={handleAdd}
              >
                {justAdded ? (
                  <>
                    <Check size={19} strokeWidth={2.8} />
                    Added to bag!
                  </>
                ) : (
                  <>
                    <ShoppingBag size={19} strokeWidth={2.4} />
                    Add to bag
                  </>
                )}
              </button>
            </div>

            <p style={{ fontSize: '0.86rem', color: 'var(--muted-text)' }}>
              Not sure it&apos;s right for you?{' '}
              <a
                href={askWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--hibiscus)', fontWeight: 700 }}
              >
                Ask us on WhatsApp.
              </a>
            </p>
          </div>
        </div>

        <div style={{ marginTop: 34 }}>
          <span className="section-kicker">
            <Sparkles size={13} style={{ verticalAlign: 'middle', marginRight: 5 }} />
            Pair it up
          </span>
          <h2 className="section-title" style={{ marginBottom: 16 }}>
            More Zuri Glow faves
          </h2>
          <div className="product-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
            {otherProducts.map((item) => (
              <article key={item.id} className="product-card">
                <div
                  className="product-thumb-wrap"
                  onClick={() => onSelectProduct(item.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') onSelectProduct(item.id);
                  }}
                >
                  <img src={item.image} alt={item.name} />
                  <span className="product-cat-tag">{item.category}</span>
                </div>
                <div className="product-info">
                  <div className="product-title-row">
                    <button
                      type="button"
                      className="product-name-btn"
                      onClick={() => onSelectProduct(item.id)}
                    >
                      {item.name}
                    </button>
                    <span className="product-price">{formatNaira(item.price)}</span>
                  </div>
                  <p className="product-tagline">{item.tagline}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
