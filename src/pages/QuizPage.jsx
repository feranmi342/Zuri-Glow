import React, { useState } from 'react';
import { ArrowLeft, MessageCircle, Plus, RotateCcw, Sparkles } from 'lucide-react';
import { PRODUCTS, formatNaira, buildWhatsAppLink } from '../data/mockData';

const QUIZ_QUESTIONS = [
  {
    id: 'need',
    question: 'What do you need help with?',
    options: ['Dry lips', 'Dull skin', 'Rough elbows and knees', 'A bit of everything'],
  },
  {
    id: 'skinType',
    question: 'How is your skin?',
    options: ['Dry', 'Oily', 'Sensitive', 'Not sure'],
  },
  {
    id: 'scent',
    question: 'What smell do you like?',
    options: ['Sweet and fruity', 'Fresh', 'Coffee', 'No smell'],
  },
  {
    id: 'budget',
    question: "What's your budget?",
    options: ['Under ₦5,000', '₦5,000 to ₦9,000', 'Any budget'],
  },
];

function getQuizMatches(answers) {
  const { need, skinType, scent, budget } = answers;

  const pool =
    budget === 'Under ₦5,000'
      ? PRODUCTS.filter((p) => p.price <= 5000)
      : PRODUCTS;

  const scored = pool.map((product) => {
    let score = 0;

    // Need matching
    if (need === 'Dry lips' && product.category === 'Lip care') score += 5;
    if (need === 'Dull skin' && product.id === 'sugar-zobo-body-scrub') score += 5;
    if (need === 'Dull skin' && product.id === 'coffee-kola-scrub') score += 3;
    if (need === 'Rough elbows and knees' && product.id === 'coffee-kola-scrub') score += 5;
    if (need === 'Rough elbows and knees' && product.id === 'sugar-zobo-body-scrub') score += 3;
    if (need === 'A bit of everything') score += 3;

    // Scent matching
    if (scent === 'Sweet and fruity' && (product.id === 'hibiscus-lip-butter' || product.id === 'sugar-zobo-body-scrub')) {
      score += 4;
    }
    if (scent === 'Fresh' && (product.id === 'shea-tint-balm' || product.id === 'sugar-zobo-body-scrub')) {
      score += 3;
    }
    if (scent === 'Coffee' && product.id === 'coffee-kola-scrub') {
      score += 5;
    }
    if (scent === 'No smell' && product.id === 'shea-tint-balm') {
      score += 3;
    }

    // Skin type nuance
    if (skinType === 'Sensitive' && product.id !== 'coffee-kola-scrub') score += 2;
    if (skinType === 'Dry' && product.id === 'hibiscus-lip-butter') score += 2;
    if (skinType === 'Oily' && product.category === 'Skin scrubs') score += 2;

    // Budget preference
    if (budget === '₦5,000 to ₦9,000' && product.price >= 5000 && product.price <= 9000) {
      score += 2;
    }
    if (budget === 'Under ₦5,000' && product.price <= 4500) {
      score += 1;
    }

    return { product, score };
  });

  scored.sort((a, b) => b.score - a.score);

  const count = budget === 'Under ₦5,000' ? Math.min(2, scored.length) : Math.min(3, scored.length);
  const picks = scored.slice(0, Math.max(1, count)).map(({ product }) => ({
    product,
    reason: buildMatchReason(product, answers),
  }));

  return picks;
}

function buildMatchReason(product, answers) {
  const { need, skinType, scent } = answers;

  if (product.id === 'hibiscus-lip-butter') {
    if (need === 'Dry lips') {
      return 'Rich raw shea butter deeply softens dry lips with a sweet berry shine.';
    }
    if (scent === 'Sweet and fruity') {
      return 'Sweet hibiscus moisture that keeps lips plush and soft all day.';
    }
    return 'Gentle everyday lip care made to soften dry lips fast.';
  }

  if (product.id === 'shea-tint-balm') {
    if (skinType === 'Sensitive' || scent === 'No smell') {
      return 'Soft, comforting shea moisture with a light natural tint.';
    }
    return 'Pocket-friendly lip moisture with a fresh one-swipe rosy glow.';
  }

  if (product.id === 'sugar-zobo-body-scrub') {
    if (need === 'Dull skin') {
      return 'Fine cane sugar and hibiscus gently buff away dullness for soft, glowing skin.';
    }
    if (skinType === 'Sensitive' || skinType === 'Dry') {
      return 'Fine sugar crystals polish gently while whipped shea oil locks in moisture.';
    }
    return 'Sweet hibiscus scrub that leaves skin smooth, bright and baby-soft.';
  }

  if (need === 'Rough elbows and knees') {
    return 'Roasted coffee grounds smooth rough elbows and knees without feeling greasy.';
  }
  if (scent === 'Coffee') {
    return 'Fresh coffee polish with kola nut extract for smooth, even-toned skin.';
  }
  return 'Deep exfoliating polish that perks up tired skin and rough patches.';
}

export default function QuizPage({ onAddToCart, onSelectProduct }) {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[stepIndex];
  const progressPct = Math.round(((stepIndex + 1) / QUIZ_QUESTIONS.length) * 100);

  const handleSelectOption = (option) => {
    const nextAnswers = { ...answers, [currentQuestion.id]: option };
    setAnswers(nextAnswers);

    if (stepIndex < QUIZ_QUESTIONS.length - 1) {
      setStepIndex((prev) => prev + 1);
    } else {
      setShowResults(true);
    }
  };

  const handleRetake = () => {
    setAnswers({});
    setStepIndex(0);
    setShowResults(false);
  };

  const matches = showResults ? getQuizMatches(answers) : [];
  const whatsappQuizUrl = buildWhatsAppLink(
    [
      'Hello Zuri Glow! ✨ I just took the Glow Quiz:',
      `• Need: ${answers.need || ''}`,
      `• Skin type: ${answers.skinType || ''}`,
      `• Scent: ${answers.scent || ''}`,
      `• Budget: ${answers.budget || ''}`,
      `• My matches: ${matches.map((m) => m.product.name).join(', ')}`,
      '',
      'Please help me pick the best one!',
    ].join('\n')
  );

  return (
    <section className="section-block">
      <div className="container">
        <div className="quiz-shell">
          <div style={{ marginBottom: 22, textAlign: 'center' }}>
            <span className="section-kicker">
              <Sparkles size={13} style={{ verticalAlign: 'middle', marginRight: 5 }} />
              Find My Glow
            </span>
            <h1 className="section-title">
              {showResults ? 'Your Glow Match' : 'Find your perfect glow'}
            </h1>
            <p style={{ color: 'var(--muted-text)', marginTop: 6, fontSize: '0.98rem' }}>
              {showResults
                ? "Here's what we think you'll love."
                : "Answer 4 quick questions. We'll pick what's best for you."}
            </p>
          </div>

          {!showResults ? (
            <div className="quiz-card">
              <div className="quiz-progress-head">
                <span>
                  Question {stepIndex + 1} of {QUIZ_QUESTIONS.length}
                </span>
                <span>{progressPct}%</span>
              </div>

              <div className="quiz-progress-track" aria-hidden="true">
                <div className="quiz-progress-fill" style={{ width: `${progressPct}%` }} />
              </div>

              <h2 className="quiz-question-title">{currentQuestion.question}</h2>

              <div className="quiz-options-grid">
                {currentQuestion.options.map((option) => {
                  const isSelected = answers[currentQuestion.id] === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      className={`quiz-option-btn ${isSelected ? 'selected' : ''}`}
                      onClick={() => handleSelectOption(option)}
                    >
                      <span>{option}</span>
                    </button>
                  );
                })}
              </div>

              {stepIndex > 0 && (
                <div style={{ marginTop: 20 }}>
                  <button
                    type="button"
                    className="back-pill-btn"
                    style={{ marginBottom: 0 }}
                    onClick={() => setStepIndex((prev) => Math.max(0, prev - 1))}
                  >
                    <ArrowLeft size={16} />
                    Previous question
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="quiz-card">
              <div className="quiz-results-grid">
                {matches.map(({ product, reason }) => (
                  <article key={product.id} className="quiz-match-card">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="quiz-match-img"
                      onClick={() => onSelectProduct(product.id)}
                    />
                    <div>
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
                      <p className="quiz-match-reason">{reason}</p>
                      <button
                        type="button"
                        className="btn-card-add"
                        style={{ maxWidth: 180 }}
                        onClick={() => onAddToCart(product, 1)}
                      >
                        <Plus size={16} strokeWidth={2.8} />
                        Add to bag
                      </button>
                    </div>
                  </article>
                ))}
              </div>

              <div className="quiz-actions-row">
                <button
                  type="button"
                  className="btn-secondary-pink"
                  onClick={handleRetake}
                >
                  <RotateCcw size={16} />
                  Retake quiz
                </button>

                <a
                  href={whatsappQuizUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-hero-whatsapp"
                >
                  <MessageCircle size={18} strokeWidth={2.4} />
                  Talk to us on WhatsApp
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
