"use client";

import { useState, type FormEvent } from "react";

const Arrow = ({ diagonal = false }: { diagonal?: boolean }) => (
  <svg viewBox="0 0 20 20" aria-hidden="true" className="icon">
    {diagonal ? <path d="M5 15 15 5M6 5h9v9" /> : <path d="M3 10h13m-5-5 5 5-5 5" />}
  </svg>
);

const Spark = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="icon">
    <path d="m12 2 1.9 6.1L20 10l-6.1 1.9L12 18l-1.9-6.1L4 10l6.1-1.9L12 2Z" />
    <path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z" />
  </svg>
);

const faqs = [
  {
    q: "What is NutriLens?",
    a: "NutriLens is an AI-powered nutrition companion designed to make food information easier to understand. It brings food recognition, nutrition breakdowns and personal progress into one clear experience.",
  },
  {
    q: "Can I scan Indian food and home-cooked meals?",
    a: "NutriLens is being designed around real everyday eating, including home-cooked meals and familiar Indian dishes. Photo-based nutrition values are estimates and can vary with ingredients, oil, recipe and portion size.",
  },
  {
    q: "Can NutriLens scan packaged food?",
    a: "The product is designed to support barcode and label-based food discovery. Product coverage and available nutrition data depend on the database and the information available for each item.",
  },
  {
    q: "Does NutriLens replace a dietitian or doctor?",
    a: "No. NutriLens provides general nutrition information and estimates, not medical advice, diagnosis or treatment. Speak with a qualified professional for medical nutrition needs, allergies or prescribed diets.",
  },
  {
    q: "When can I use the app?",
    a: "Join the launch list and we'll share product availability updates. App access, supported features and any paid plans will be announced when they're ready.",
  },
];

function BrandMark() {
  return (
    <a href="#top" className="brand" aria-label="NutriLens home">
      <span className="brand-symbol"><span /></span>
      <span>nutri<span className="brand-light">lens</span></span>
    </a>
  );
}

function NutritionPreview() {
  return (
    <div className="preview-wrap" aria-label="Illustrative NutriLens nutrition dashboard">
      <div className="preview-glow" />
      <div className="float-label float-label-top"><span className="pulse-dot" /> FOOD INSIGHT <span>LIVE CONCEPT</span></div>
      <div className="dashboard-card">
        <div className="dash-head">
          <div>
            <span className="eyebrow">YOUR DAILY OVERVIEW</span>
            <h3>A little more in tune.</h3>
          </div>
          <div className="avatar">N</div>
        </div>
        <div className="calorie-panel">
          <div className="calorie-ring"><div><strong>1,420</strong><small>kcal logged</small></div></div>
          <div className="calorie-copy"><span className="tiny-label">DAILY ENERGY</span><strong>On your way.</strong><small>Illustrative progress<br />towards your daily target</small></div>
        </div>
        <div className="macro-grid">
          <div className="macro-item"><div className="macro-top"><span>Protein</span><b>82g</b></div><div className="bar"><i className="protein" /></div><small>of 120g target</small></div>
          <div className="macro-item"><div className="macro-top"><span>Carbs</span><b>148g</b></div><div className="bar"><i className="carbs" /></div><small>of 210g target</small></div>
          <div className="macro-item"><div className="macro-top"><span>Fats</span><b>46g</b></div><div className="bar"><i className="fats" /></div><small>of 65g target</small></div>
        </div>
        <div className="meal-row">
          <div className="meal-thumb"><span className="meal-rice" /><span className="meal-curry" /><span className="meal-greens" /></div>
          <div className="meal-info"><b>Homestyle lunch</b><small>Meal preview · Sample data</small></div>
          <div className="meal-kcal"><b>540</b><small>kcal est.</small></div>
        </div>
        <div className="insight-strip"><Spark /><span><b>A useful insight.</b> Small, consistent choices add up.</span></div>
      </div>
      <div className="float-label float-label-bottom"><Spark /> CLARITY IN EVERY BITE</div>
    </div>
  );
}

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function joinWaitlist(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (company) return;
    setStatus("loading");
    setMessage("");
    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, name }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Something went wrong. Please try again.");
      setStatus("success");
      setMessage("You're on the list. We'll be in touch when NutriLens is ready.");
      setEmail("");
      setName("");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Unable to submit right now.");
    }
  }

  const closeMenu = () => setMenuOpen(false);

  return (
    <main id="top">
      <div className="announcement"><span className="announcement-dot" /> A clearer relationship with food starts here. <a href="#waitlist">Get launch updates <Arrow diagonal /></a></div>
      <header className="site-header">
        <div className="container nav-wrap">
          <BrandMark />
          <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span /><span /></button>
          <nav className={menuOpen ? "nav-links nav-open" : "nav-links"} aria-label="Main navigation">
            <a href="#how-it-works" onClick={closeMenu}>How it works</a>
            <a href="#features" onClick={closeMenu}>Features</a>
            <a href="#plans" onClick={closeMenu}>Plans</a>
            <a href="#philosophy" onClick={closeMenu}>Our approach</a>
            <a href="#faq" onClick={closeMenu}>FAQ</a>
          </nav>
          <a className="button button-dark nav-cta" href="#waitlist">Get early access <Arrow diagonal /></a>
        </div>
      </header>

      <section className="hero section-pad">
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="overline"><span className="overline-line" /> A NEW PERSPECTIVE ON NUTRITION</div>
            <h1>See beyond<br />the <em>plate.</em></h1>
            <p className="hero-sub">Food is more than numbers. NutriLens helps you understand what you eat, make sense of your nutrition, and move towards your goals with confidence.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#waitlist">Be first to know <Arrow /></a>
              <a className="text-link" href="#how-it-works">Discover the experience <span className="play-icon">↓</span></a>
            </div>
            <div className="hero-proof"><div className="proof-mark"><Spark /></div><div><b>More awareness. Less guesswork.</b><span>Nutrition intelligence, made human.</span></div></div>
          </div>
          <NutritionPreview />
        </div>
        <div className="hero-bottom container"><span>01 — FOOD, UNDERSTOOD</span><span>BUILT FOR EVERYDAY LIFE</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>

      <section className="manifesto section-pad" id="philosophy">
        <div className="container manifesto-grid">
          <div className="section-kicker">THE NUTRILENS POINT OF VIEW <span>— 01</span></div>
          <div><h2>Better choices don't start with <em>restriction.</em><br />They start with understanding.</h2><p className="manifesto-text">The food you eat tells a story. Ingredients, portions, nutrients and patterns all matter. We're building a simpler way to see the bigger picture — without turning every meal into a math problem.</p></div>
        </div>
      </section>

      <section className="how-section section-pad" id="how-it-works">
        <div className="container">
          <div className="section-heading"><div><div className="section-kicker">A SIMPLE WAY TO START <span>— 02</span></div><h2>From curious to <em>clear.</em></h2></div><p>Less time decoding food. More time making decisions that feel right for you.</p></div>
          <div className="steps-grid">
            <article className="step-card"><span className="step-number">01</span><div className="step-icon scan-icon"><span /><i /></div><h3>Capture your food</h3><p>Start with a meal photo, a packaged-food barcode or an ingredient label.</p><span className="step-foot">NOTICE WHAT'S THERE <Arrow diagonal /></span></article>
            <article className="step-card step-featured"><span className="step-number">02</span><div className="step-icon brain-icon"><Spark /></div><h3>Understand the details</h3><p>Explore estimated calories, macros, ingredients and useful nutrition context in plain language.</p><span className="step-foot">MAKE SENSE OF IT <Arrow diagonal /></span></article>
            <article className="step-card"><span className="step-number">03</span><div className="step-icon trend-icon"><i /><i /><i /><i /></div><h3>Build your bigger picture</h3><p>Connect meals with your goals and review patterns over time, one day at a time.</p><span className="step-foot">KEEP MOVING FORWARD <Arrow diagonal /></span></article>
          </div>
          <p className="fine-print">Product experience shown is illustrative. Food recognition and nutrition values are estimates and should be reviewed before saving.</p>
        </div>
      </section>

      <section className="features-section section-pad" id="features">
        <div className="container">
          <div className="features-intro"><div className="section-kicker">THOUGHTFUL BY DESIGN <span>— 03</span></div><h2>Everything in focus.<br /><em>Nothing overcomplicated.</em></h2><p>A considered set of tools to help you move from individual meals to a more complete view of your nutrition.</p></div>
          <div className="feature-grid">
            <article className="feature-card feature-large"><div className="feature-art art-scan"><div className="scan-frame"><span /><span /><span /><span /><div className="scan-center"><Spark /></div></div><div className="art-caption">IDENTIFY · UNDERSTAND · DECIDE</div></div><div className="feature-meta"><span>01 / FOOD INTELLIGENCE</span><span>01</span></div><h3>Food, decoded.</h3><p>Explore food through photos, barcodes and ingredient information. Get a clearer view of what may be on your plate or in the packet.</p></article>
            <article className="feature-card"><div className="feature-art art-macros"><div className="macro-visual"><div className="macro-circle"><span>100%</span><small>YOUR DAY</small></div><div className="macro-legend"><i /><i /><i /></div></div></div><div className="feature-meta"><span>02 / NUTRITION BREAKDOWN</span><span>02</span></div><h3>The details that matter.</h3><p>Bring calories, protein, carbohydrates, fats and selected micronutrients into one readable view.</p></article>
            <article className="feature-card"><div className="feature-art art-insight"><div className="insight-note"><Spark /><span>YOUR WEEK, IN VIEW</span><b>Patterns<br />over perfection.</b><div className="mini-bars"><i /><i /><i /><i /><i /><i /><i /></div></div></div><div className="feature-meta"><span>03 / PERSONAL INSIGHTS</span><span>03</span></div><h3>Progress with context.</h3><p>Set personal goals, review your history and understand trends without losing sight of the bigger picture.</p></article>
            <article className="feature-card"><div className="feature-art art-label"><div className="label-paper"><span>INGREDIENTS</span><i /><i /><i /><i /><i /><b>Know what goes in.</b></div><div className="label-lens" /></div><div className="feature-meta"><span>04 / INGREDIENT CLARITY</span><span>04</span></div><h3>Read between the lines.</h3><p>Make dense ingredient lists easier to explore, with possible allergens and details surfaced for review.</p></article>
          </div>
        </div>
      </section>

      <section className="pricing-section section-pad" id="plans">
        <div className="container">
          <div className="pricing-heading"><div className="section-kicker">ROOM TO GROW <span>— 04</span></div><h2>Start simple.<br /><em>Go deeper when ready.</em></h2><p>Choose the level of insight that fits your journey. These are proposed launch tiers, not active subscriptions.</p></div>
          <div className="pricing-grid">
            <article className="price-card"><span className="price-tag">THE STARTING POINT</span><h3>Free</h3><p className="price-desc">The essentials for building awareness.</p><div className="price-amount">₹0 <small>/ forever</small></div><ul><li>Daily nutrition tracking</li><li>Core food insights</li><li>Personal nutrition goals</li><li>Recent meal history</li></ul><a className="price-link" href="#waitlist">Join the launch list <Arrow /></a></article>
            <article className="price-card price-featured"><span className="price-tag">FOR MORE CONTEXT</span><span className="price-planned">PROPOSED</span><h3>Plus</h3><p className="price-desc">More room to explore your nutrition.</p><div className="price-amount">₹599 <small>/ month · proposed</small></div><ul><li>Everything in Free</li><li>Expanded scan allowance</li><li>Detailed nutrition reports</li><li>Long-term trends and insights</li></ul><a className="price-link" href="#waitlist">Get launch updates <Arrow /></a></article>
            <article className="price-card"><span className="price-tag">FOR THE DEEP DIVE</span><span className="price-planned">PROPOSED</span><h3>Pro</h3><p className="price-desc">A more complete nutrition workspace.</p><div className="price-amount">₹1,999 <small>/ month · proposed</small></div><ul><li>Everything in Plus</li><li>Advanced analytics and exports</li><li>Multiple profile support</li><li>Priority product support</li></ul><a className="price-link" href="#waitlist">Get launch updates <Arrow /></a></article>
          </div>
          <p className="pricing-note">Pricing and feature limits are indicative drafts only. No subscription is currently offered or charged through this website. Final inclusions and prices will be confirmed before release.</p>
        </div>
      </section>

      <section className="quote-section section-pad">
        <div className="container quote-inner"><span className="quote-mark">“</span><h2>Consistency gets easier when <em>clarity comes first.</em></h2><div className="quote-rule" /><p>Not another set of rules. A better way to understand your own choices.</p></div>
      </section>

      <section className="waitlist-section section-pad" id="waitlist">
        <div className="container waitlist-grid">
          <div className="waitlist-copy"><div className="section-kicker">THE NEXT CHAPTER <span>— 04</span></div><h2>Your food.<br />Your goals.<br /><em>A clearer picture.</em></h2><p>We're getting NutriLens ready. Leave your email and be among the first to hear when the experience opens up.</p><div className="waitlist-note"><Spark /> No noise. Just meaningful product updates.</div></div>
          <div className="waitlist-panel"><div className="panel-top"><span>EARLY ACCESS</span><span>01 / 01</span></div><h3>Stay in the loop.</h3><p>Get launch news and early product updates straight to your inbox.</p>
            <form onSubmit={joinWaitlist} className="waitlist-form">
              <label htmlFor="name">Your name <span>OPTIONAL</span></label>
              <input id="name" name="name" autoComplete="name" value={name} onChange={e => setName(e.target.value)} placeholder="How should we call you?" maxLength={80} />
              <label htmlFor="email">Email address</label>
              <input id="email" name="email" type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" maxLength={254} />
              <div className="honeypot" aria-hidden="true"><label htmlFor="company">Company</label><input id="company" tabIndex={-1} autoComplete="off" value={company} onChange={e => setCompany(e.target.value)} /></div>
              <button className="button button-dark submit-button" type="submit" disabled={status === "loading"}>{status === "loading" ? "Joining..." : "Join the launch list"} <Arrow /></button>
              <p className={status === "error" ? "form-message error" : "form-message"} role="status">{message}</p>
              <small>By joining, you agree to receive NutriLens launch updates. Read our <a href="/privacy">Privacy Policy</a>.</small>
            </form>
          </div>
        </div>
      </section>

      <section className="faq-section section-pad" id="faq">
        <div className="container faq-grid"><div><div className="section-kicker">GOOD QUESTIONS <span>— 05</span></div><h2>A few things<br /><em>worth knowing.</em></h2><p>Clear answers. No fine-print surprises.</p></div><div className="faq-list">{faqs.map((faq, index) => <article className={openFaq === index ? "faq-item faq-active" : "faq-item"} key={faq.q}><button onClick={() => setOpenFaq(openFaq === index ? null : index)} aria-expanded={openFaq === index}><span>{faq.q}</span><i>{openFaq === index ? "−" : "+"}</i></button>{openFaq === index && <p>{faq.a}</p>}</article>)}</div></div>
      </section>

      <footer className="site-footer">
        <div className="container"><div className="footer-main"><div><BrandMark /><p>See beyond the plate.<br />Understand the bigger picture.</p></div><div className="footer-links"><div><span>EXPLORE</span><a href="#how-it-works">How it works</a><a href="#features">Features</a><a href="#waitlist">Early access</a></div><div><span>INFORMATION</span><a href="/privacy">Privacy policy</a><a href="/terms">Terms of use</a><a href="#waitlist">Launch updates</a></div></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} NutriLens. All rights reserved.</span><span>MADE FOR A MORE MINDFUL EVERYDAY.</span></div><p className="disclaimer">NutriLens provides general nutrition information and estimates for educational purposes only. It is not a medical device and does not provide medical advice, diagnosis or treatment. Food recognition and nutrition values may be inaccurate. Always verify product labels and consult a qualified professional for medical or dietary concerns.</p></div>
      </footer>
    </main>
  );
}
