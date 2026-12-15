import { useState } from "react";
import "./App.css";

import { FaFacebook, FaInstagram, FaTiktok } from "react-icons/fa";

const processSteps = [
  {
    number: "01",
    title: "Get in touch",
    description: "Tell us about the plumbing issue and where you are.",
  },
  {
    number: "02",
    title: "Get an assessment",
    description: "We'll discuss the job and explain the next steps.",
  },
  {
    number: "03",
    title: "Get the work done",
    description: "We'll confirm the agreed work and complete the repair.",
  },
];

const customerReviews = [
  // Add real, approvded customer reviews here. Don't publish placeholder reviews.
  // { quote: "...", name: "..."}
];

const pricingOptions = [
  {
    title: "Call-out / assessment",
    description: "Add what is included in the call-out.",
    amount: null, // Use a number only after the price is confirmed.
  },
  {
    title: "Common plumbing work",
    description:
      "Explain what this price covers, or how a quote is determined.",
    amount: null,
  },
];

const zar = new Intl.NumberFormat("en-ZA", {
  style: "currency",
  currency: "ZAR",
  maximumFractionDigits: 0,
});

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <div className="website">
      <header className="navbar">
        <a href="#home" className="brand" onClick={closeMenu}>
          YOUR PLUMBING<span className="brand-dot">.</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className={menuOpen ? "hamburger open" : "hamburger"}>
            <span />
            <span />
            <span />
          </span>
        </button>

        <nav
          id="main-navigation"
          className={`nav-links ${menuOpen ? "nav-open" : ""}`}
        >
          <a href="#home" onClick={closeMenu}>
            Home
          </a>
          <a href="#services" onClick={closeMenu}>
            Services
          </a>
          <a href="#process" onClick={closeMenu}>
            How It Works
          </a>
          <a href="#reviews" onClick={closeMenu}>
            Reviews
          </a>
          <a href="#pricing" onClick={closeMenu}>
            Pricing
          </a>
          <a href="#contact" onClick={closeMenu}>
            Contact
          </a>
          <a className="nav-cta" href="#contact" onClick={closeMenu}>
            Get a Quote!
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <span className="hero-label">RELIABLE PLUMBING SERVICES</span>

            <h1>
              Plumbing problems?
              <br />
              <span>We've got you covered!</span>
            </h1>

            <p>
              Reliable plumbing solutions for your home and business. From
              leaking pipes to blocked drains, we're here to help.
            </p>

            <a className="button" href="#contact">
              Contact Us →
            </a>
          </div>

          <div className="hero-image">
            <img
              src="./Screenshot 2026-10-12 at 15.11.28.png"
              alt="Plumber repairing water pipes"
            />
          </div>
        </section>

        <section className="section" id="services">
          <h2>Our Plumbing Services</h2>

          <div className="services">
            <article className="service-card">
              <h3>Leak Repairs</h3>
              <p>
                We repair leaking taps, pipes, and fittings to help prevent
                water waste and damage.
              </p>
            </article>

            <article className="service-card">
              <h3>Blocked Drains</h3>
              <p>We help clear blocked drains and restore proper water flow.</p>
            </article>

            <article className="service-card">
              <h3>Geyser Repairs</h3>
              <p>We help diagnose and repair common geyser problems.</p>
            </article>

            <article className="service-card">
              <h3>Pipe Installation</h3>
              <p>We install and replace water pipes for plumbing projects.</p>
            </article>
          </div>
        </section>

        <section className="section" id="process">
          <h2>How It Works</h2>
          <div className="info-grid">
            {processSteps.map((step) => (
              <article className="info-card" key={step.number}>
                <span className="step-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="reviews">
          <h2>Customer Reviews</h2>
          {customerReviews.length > 0 ? (
            <div className="info-grid">
              {customerReviews.map((review) => (
                <blockquote className="info-card review-card" key={review.name}>
                  <p>"{review.quote}"</p>
                  <footer>{review.name}</footer>
                </blockquote>
              ))}
            </div>
          ) : (
            <p>Customer reviews will be added here.</p>
          )}
        </section>

        <section className="section" id="pricing">
          <h2>Pricing</h2>
          <p>
            Contact us to discuss your job and confirm the price before work
            begins.
          </p>

          <div className="info-grid">
            {pricingOptions.map((option) => (
              <article className="info-card" key={option.title}>
                <h3>{option.title}</h3>
                <p>{option.description}</p>
                <p className="price">
                  {option.amount === null
                    ? "Request a quote"
                    : zar.format(option.amount)}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="section contact" id="contact">
          <h2>Need a Plumber?</h2>
          <p>Contact us to discuss your plumbing needs and request a quote.</p>

          <a
            href="https://wa.me/27YOURNUMBER"
            className="button whatsapp-button"
            target="_blank"
            rel="noreferrer"
          >
            Chat with Us on WhatsApp
          </a>

          <h3>Get in Touch</h3>
          <p>Need a plumber? Contact us to discuss your plumbing needs.</p>

          <p>
            <strong>Phone:</strong> <a href="tel:+27012345678">012 234 5678</a>
          </p>

          <p>
            <strong>Email:</strong>{" "}
            <a href="mailto:yourplumbing@plumber.com">
              yourplumbing@plumber.com
            </a>
          </p>
        </section>
      </main>

      <footer>
        <p>
          © {new Date().getFullYear()} Your Plumbing. Business. All rights
          reserved.
        </p>
        <p>Reliable plumbing services for your home and business.</p>

        <div className="social-links">
          <a
            href="https://www.facebook.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="Facebook"
          >
            <FaFacebook />
          </a>

          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
          >
            <FaInstagram />
          </a>

          <a
            href="https://www.tiktok.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="TikTok"
          >
            <FaTiktok />
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
