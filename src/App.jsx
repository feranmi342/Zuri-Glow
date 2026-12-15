import React, { useState, useRef, useEffect } from 'react';
import {
  ShoppingBag,
  Home,
  Heart,
  LayoutDashboard,
  Sparkles,
  MessageCircleHeart,
  CheckCircle2,
} from 'lucide-react';
import { PRODUCTS } from './data/mockData';
import HomePage from './pages/HomePage';
import ProductPage from './pages/ProductPage';
import CartPage from './pages/CartPage';
import QuizPage from './pages/QuizPage';
import ConsultationPage from './pages/ConsultationPage';
import AboutPage from './pages/AboutPage';
import DashboardPage from './pages/DashboardPage';
import WhatsAppFloater from './components/WhatsAppFloater';

const INITIAL_CART = [
  { ...PRODUCTS[0], quantity: 1 },
  { ...PRODUCTS[2], quantity: 1 },
];

const NAV_ITEMS = [
  { id: 'home', label: 'Shop' },
  { id: 'quiz', label: 'Find My Glow' },
  { id: 'consultation', label: 'Free Advice' },
  { id: 'about', label: 'About' },
  { id: 'dashboard', label: 'Dashboard' },
];

/* Hash routing: keeps the current page in the URL hash (e.g. #/about)
   so refreshing on GitHub Pages restores the page instead of 404ing. */
const PAGE_SLUGS = {
  home: 'shop',
  quiz: 'glow',
  consultation: 'advice',
  about: 'about',
  dashboard: 'dashboard',
  cart: 'bag',
  product: 'product',
};

const SLUG_TO_PAGE = Object.fromEntries(
  Object.entries(PAGE_SLUGS).map(([page, slug]) => [slug, page])
);

function readStateFromHash() {
  const raw = window.location.hash.replace(/^#\/?/, '');
  const [slug, productId] = raw.split('/');
  const page = SLUG_TO_PAGE[slug] || 'home';
  const selectedProductId =
    page === 'product' && PRODUCTS.some((p) => p.id === productId)
      ? productId
      : PRODUCTS[0].id;
  return { page, selectedProductId };
}

export default function App() {
  const initialHashState = readStateFromHash();
  const [activePage, setActivePage] = useState(initialHashState.page);
  const [selectedProductId, setSelectedProductId] = useState(
    initialHashState.selectedProductId
  );
  const [cartItems, setCartItems] = useState(INITIAL_CART);
  const [toastText, setToastText] = useState('');
  const toastTimerRef = useRef(null);

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const showToast = (msg) => {
    setToastText(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastText(''), 2300);
  };

  const navigateTo = (page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const slug = PAGE_SLUGS[activePage] || PAGE_SLUGS.home;
    const nextHash =
      activePage === 'product' ? `#/product/${selectedProductId}` : `#/${slug}`;
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, '', nextHash);
    }
  }, [activePage, selectedProductId]);

  const handleSelectProduct = (productId) => {
    setSelectedProductId(productId);
    navigateTo('product');
  };

  const handleAddToCart = (product, qty = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + qty } : item
        );
      }
      return [...prev, { ...product, quantity: qty }];
    });
    showToast(`${product.name} added to bag`);
  };

  const handleUpdateQty = (productId, nextQty) => {
    if (nextQty <= 0) {
      handleRemoveItem(productId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.id === productId ? { ...item, quantity: nextQty } : item))
    );
  };

  const handleRemoveItem = (productId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId));
  };

  const selectedProduct =
    PRODUCTS.find((p) => p.id === selectedProductId) || PRODUCTS[0];

  return (
    <div className="app-shell">
      <div className="promo-ribbon">
        <span>Fast delivery</span> • Pay on delivery • Free shipping over ₦25,000
      </div>

      <header className="site-header">
        <div className="container header-inner">
          <button
            type="button"
            className="brand-mark"
            onClick={() => navigateTo('home')}
            aria-label="Zuri Glow Home"
          >
            <span className="brand-badge">ZG</span>
            <span className="brand-wordmark">
              <span className="brand-name">Zuri Glow</span>
            </span>
          </button>

          <nav className="desktop-nav" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`nav-pill ${activePage === item.id ? 'active' : ''}`}
                onClick={() => navigateTo(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="cart-pill-btn"
              onClick={() => navigateTo('cart')}
              aria-label={`Open bag with ${totalItems} items`}
            >
              <ShoppingBag size={17} strokeWidth={2.5} />
              <span>Bag</span>
              <span className="cart-count-chip">{totalItems}</span>
            </button>
          </div>
        </div>
      </header>

      <main style={{ flex: 1 }}>
        {activePage === 'home' && (
          <HomePage
            onSelectProduct={handleSelectProduct}
            onAddToCart={handleAddToCart}
            onStartQuiz={() => navigateTo('quiz')}
          />
        )}

        {activePage === 'product' && (
          <ProductPage
            product={selectedProduct}
            onBack={() => navigateTo('home')}
            onAddToCart={handleAddToCart}
            onSelectProduct={handleSelectProduct}
          />
        )}

        {activePage === 'quiz' && (
          <QuizPage
            onAddToCart={handleAddToCart}
            onSelectProduct={handleSelectProduct}
          />
        )}

        {activePage === 'consultation' && <ConsultationPage />}

        {activePage === 'cart' && (
          <CartPage
            cartItems={cartItems}
            onUpdateQty={handleUpdateQty}
            onRemoveItem={handleRemoveItem}
            onGoShop={() => navigateTo('home')}
            onSelectProduct={handleSelectProduct}
          />
        )}

        {activePage === 'about' && (
          <AboutPage onGoShop={() => navigateTo('home')} />
        )}

        {activePage === 'dashboard' && <DashboardPage />}
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div>
            <strong style={{ color: 'var(--hibiscus)' }}>
              Soft lips. Glowing skin. Zuri Glow.
            </strong>
            <div style={{ fontSize: '0.8rem', marginTop: 2 }}>
              Made fresh in small batches.
            </div>
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className="nav-pill"
                style={{ padding: '4px 10px', fontSize: '0.82rem' }}
                onClick={() => navigateTo(item.id)}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              className="nav-pill"
              style={{ padding: '4px 10px', fontSize: '0.82rem' }}
              onClick={() => navigateTo('cart')}
            >
              Your bag
            </button>
          </div>
        </div>
      </footer>

      <nav className="mobile-bottom-nav" aria-label="Mobile navigation">
        <button
          type="button"
          className={`mobile-tab-btn ${activePage === 'home' ? 'active' : ''}`}
          onClick={() => navigateTo('home')}
        >
          <Home size={18} />
          Shop
        </button>
        <button
          type="button"
          className={`mobile-tab-btn ${activePage === 'quiz' ? 'active' : ''}`}
          onClick={() => navigateTo('quiz')}
        >
          <Sparkles size={18} />
          Find My Glow
        </button>
        <button
          type="button"
          className={`mobile-tab-btn ${activePage === 'consultation' ? 'active' : ''}`}
          onClick={() => navigateTo('consultation')}
        >
          <MessageCircleHeart size={18} />
          Free Advice
        </button>
        <button
          type="button"
          className={`mobile-tab-btn ${activePage === 'about' ? 'active' : ''}`}
          onClick={() => navigateTo('about')}
        >
          <Heart size={18} />
          About
        </button>
        <button
          type="button"
          className={`mobile-tab-btn ${activePage === 'dashboard' ? 'active' : ''}`}
          onClick={() => navigateTo('dashboard')}
        >
          <LayoutDashboard size={18} />
          Dashboard
        </button>
      </nav>

      {toastText && (
        <div className="toast-banner" role="status">
          <CheckCircle2 size={17} color="#f7c948" />
          <span>{toastText}</span>
        </div>
      )}

      <WhatsAppFloater />
    </div>
  );
}
