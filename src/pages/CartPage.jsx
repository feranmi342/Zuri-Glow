import React from 'react';
import { MessageCircle, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { formatNaira, buildWhatsAppLink } from '../data/mockData';

const FREE_SHIPPING_THRESHOLD = 25000;
const STANDARD_DELIVERY_FEE = 2000;

export default function CartPage({
  cartItems,
  onUpdateQty,
  onRemoveItem,
  onGoShop,
  onSelectProduct,
}) {
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const qualifiesFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
  const deliveryFee = cartItems.length === 0 ? 0 : qualifiesFreeShipping ? 0 : STANDARD_DELIVERY_FEE;
  const grandTotal = subtotal + deliveryFee;
  const progressPct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
  const amountLeft = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  const buildWhatsAppMessage = () => {
    const lines = [
      'Hello Zuri Glow! ✨ I want to place an order:',
      '',
      ...cartItems.map(
        (item) =>
          `• ${item.name} × ${item.quantity} — ${formatNaira(item.price * item.quantity)}`
      ),
      '',
      `Subtotal: ${formatNaira(subtotal)}`,
      `Delivery: ${deliveryFee === 0 ? 'FREE' : formatNaira(deliveryFee)}`,
      `Total: ${formatNaira(grandTotal)}`,
      '',
      'Payment: Pay on delivery',
      'Please confirm my order!',
    ];
    return lines.join('\n');
  };

  const whatsappText = buildWhatsAppMessage();
  const whatsappUrl = buildWhatsAppLink(whatsappText);

  return (
    <section className="section-block">
      <div className="container">
        <div className="section-header" style={{ marginBottom: 20 }}>
          <div>
            <span className="section-kicker">Your glow bag</span>
            <h1 className="section-title">Your bag</h1>
          </div>
        </div>

        {cartItems.length === 0 ? (
          <div className="cart-panel" style={{ textAlign: 'center', padding: '44px 20px' }}>
            <div
              style={{
                width: 64,
                height: 64,
                margin: '0 auto 14px',
                borderRadius: '50%',
                background: 'var(--soft-pink-2)',
                color: 'var(--hibiscus)',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <ShoppingBag size={28} />
            </div>
            <h2 style={{ fontSize: '1.5rem', color: 'var(--hibiscus)', marginBottom: 8 }}>
              Your bag is empty. Let&apos;s fix that!
            </h2>
            <p style={{ color: 'var(--muted-text)', marginBottom: 20 }}>
              Add our hibiscus lip butter or body scrubs and order in seconds on WhatsApp.
            </p>
            <button type="button" className="btn-primary-shea" onClick={onGoShop}>
              Shop bestsellers
              <ArrowRight size={18} />
            </button>
          </div>
        ) : (
          <div className="cart-layout">
            <div className="cart-panel">
              <div className="shipping-meter">
                <p className="shipping-meter-text">
                  {qualifiesFreeShipping
                    ? 'You unlocked FREE delivery! Your glow ships free.'
                    : `Add ${formatNaira(amountLeft)} more to unlock free shipping over ₦25,000`}
                </p>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${progressPct}%` }} />
                </div>
              </div>

              <div className="cart-items-list">
                {cartItems.map((item) => (
                  <div key={item.id} className="cart-item-row">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="cart-item-img"
                      onClick={() => onSelectProduct(item.id)}
                    />
                    <div className="cart-item-main">
                      <div className="cart-item-top">
                        <div>
                          <div className="cart-item-title">{item.name}</div>
                          <div style={{ fontSize: '0.82rem', color: 'var(--muted-text)' }}>
                            {formatNaira(item.price)} each • {item.size}
                          </div>
                        </div>
                        <button
                          type="button"
                          className="cart-remove-btn"
                          aria-label={`Remove ${item.name}`}
                          onClick={() => onRemoveItem(item.id)}
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>

                      <div className="cart-item-bottom">
                        <div className="qty-stepper" style={{ padding: '4px 8px' }}>
                          <button
                            type="button"
                            className="qty-btn"
                            style={{ width: 28, height: 28 }}
                            onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                            aria-label={`Decrease ${item.name} quantity`}
                          >
                            −
                          </button>
                          <span className="qty-value">{item.quantity}</span>
                          <button
                            type="button"
                            className="qty-btn"
                            style={{ width: 28, height: 28 }}
                            onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                            aria-label={`Increase ${item.name} quantity`}
                          >
                            +
                          </button>
                        </div>

                        <strong style={{ color: 'var(--hibiscus)', fontSize: '1.02rem' }}>
                          {formatNaira(item.price * item.quantity)}
                        </strong>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <aside className="summary-panel">
              <h2 style={{ fontSize: '1.35rem', color: 'var(--hibiscus)', marginBottom: 14 }}>
                Order summary
              </h2>

              <div className="summary-row">
                <span>Items subtotal</span>
                <strong>{formatNaira(subtotal)}</strong>
              </div>
              <div className="summary-row">
                <span>Delivery</span>
                <strong>{deliveryFee === 0 ? 'FREE' : formatNaira(deliveryFee)}</strong>
              </div>

              <div className="summary-total-row">
                <span>Total</span>
                <span>{formatNaira(grandTotal)}</span>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                <MessageCircle size={22} strokeWidth={2.4} />
                Order on WhatsApp
              </a>

              <p className="whatsapp-note">Pay when it arrives.</p>

              <div className="whatsapp-preview-box">
                <strong style={{ display: 'block', marginBottom: 4 }}>
                  Pre-filled WhatsApp message preview:
                </strong>
                {whatsappText}
              </div>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
