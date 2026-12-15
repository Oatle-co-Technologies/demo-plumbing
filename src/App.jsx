import { useState } from "react";
import "./App.css";

import { FaFacebook, FaInstagram, FaTiktok } from "react-icons/fa";

const services = [
  {
    title: "Leak Repairs",
    description:
      "Fast detection and repair of burst pipes, dripping taps, leaking toilets, and hidden water leaks inside walls or underground.",
    afterEnquiry:
      "We confirm your location and urgency. dispatch a plumber with standard replacement parts, inspect the leak source, and provide an upfront repair quote before starting work.",
  },
  {
    title: "Blocked Drains",
    description:
      "Clearing of blocked sinks, showers, toilets, and outside sewer lines using high-pressure jetting and drain-cleaning equipment.",
    afterEnquiry:
      "We assess the severity over a quick call or message, arrive with drain-cleaning tools to locate the blockage, clear the line, and test water flow to ensure it drains smoothly.",
  },
  {
    title: "Geyser Repairs",
    description:
      "Troubleshooting and repair faulty elements, thermostats, pressure control valves, leaking geysers, and full geyser replacements.",
    afterEnquiry:
      "We check whether your issue is electrical or a tank leak, advise you on shutting off the water/power safely, and send a technician to test, repair, or quote a compliant replacement.",
  },
  {
    title: "Pipe Installation",
    description:
      "New water supply piping, rerouting old galvanized pipes, and plumbing installations for kitchen or bathroom renovations.",
    afterEnquiry:
      "We schedule an on-site measurement, review your layout and water pressure requirements, and send a detailed material and labour quote with an estimated timeline.",
  },
];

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

// Sample entries to be replaced with real, approved customer reviews later
const customerReviews = [
  {
    quote:
      "Arrived within the hour for a burst pipe under our kitchen sink and explained the repair cost upfront.",
    name: "Thabo M. (Demo Review)",
    isDemo: true,
  },
  {
    quote:
      "Diagnosed our geyser thermostat issue quickly and left the workspace spotless.",
    name: "Sarah K. (Demo Review)",
    isDemo: true,
  },
  {
    quote:
      "Cleared a stubborn outside drain blockage the same afternoon we requested a quote.",
    name: "Pieter V. (Demo Review)",
    isDemo: true,
  },
];

const pricingOptions = [
  {
    title: "Call-out & On-Site Assessment",
    description:
      "The call-out fee and assessment inclusions need confirmation. Ask whether the fee is credited toward an approved repair.",
    amount: null,
  },
  {
    title: "Standard Repairs (Taps, Leaks & Blockages)",
    description:
      "The starting price needs confirmation. Final quotes may depend on required parts, accessibility, and after-hours urgency.",
    amount: null,
  },
  {
    title: "Geyser Repairs & Pipe Installations",
    description:
      "A quote may depend on geyser size, replacement components, pipe length, and compliance requirements. Confirm the starting price.",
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
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "Leak Repairs",
    details: "",
  });
  const [whatsAppUrl, setWhatsAppUrl] = useState("");

  function closeMenu() {
    setMenuOpen(false);
  }

  function handleSubmit(event) {
    event.preventDefault();

    const message = [
      "Hello, I would like to request a plumbing quote.",
      `Name: ${formData.name}`,
      `Phone: ${formData.phone}`,
      `Service: ${formData.service}`,
      `Details: ${formData.details}`,
    ].join("\n");

    setWhatsAppUrl(
      `https://wa.me/27797532581?text=${encodeURIComponent(message)}`,
    );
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
              Get a Quote →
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
            {services.map((service) => (
              <article className="service-card" key={service.title}>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <p className="after-enquiry">
                  <strong>What happens next:</strong> {service.afterEnquiry}
                </p>
              </article>
            ))}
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
          {customerReviews.some((review) => review.isDemo) && (
            <span className="demo-badge">
              Demo content — sample reviews shown until approved testimonials
              are added
            </span>
          )}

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
                <a className="pricing-cta" href="#contact">
                  Get a quote →
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="section contact" id="contact">
          <h2>Request a Quote</h2>
          <p>
            Tell us about your plumbing issue below or contact us directly by
            phone or WhatsApp.
          </p>

          <div className="contact-grid">
            {whatsAppUrl ? (
              <div className="info-card">
                <h3>Your enquiry is ready</h3>
                <p>
                  Open WhatsApp, review the message, and press Send to submit
                  your enquiry.
                </p>
                <a
                  className="button"
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Open WhatsApp to send
                </a>
                <button
                  type="button"
                  className="button"
                  onClick={() => setWhatsAppUrl("")}
                >
                  Edit enquiry
                </button>
              </div>
            ) : (
              <form className="quote-form" onSubmit={handleSubmit}>
                <label>
                  Your name
                  <input
                    type="text"
                    name="name"
                    placeholder="Your name"
                    autoComplete="name"
                    required
                    value={formData.name}
                    onChange={(event) =>
                      setFormData((current) => ({
                        ...current,
                        name: event.target.value,
                      }))
                    }
                  />
                </label>

                <label>
                  Phone or WhatsApp number
                  <input
                    type="tel"
                    name="phone"
                    placeholder="e.g. 082 123 4567"
                    autoComplete="tel"
                    required
                    value={formData.phone}
                    onChange={(event) =>
                      setFormData((current) => ({
                        ...current,
                        phone: event.target.value,
                      }))
                    }
                  />
                </label>

                <label>
                  Service
                  <select
                    name="service"
                    value={formData.service}
                    onChange={(event) =>
                      setFormData((current) => ({
                        ...current,
                        service: event.target.value,
                      }))
                    }
                  >
                    {services.map((service) => (
                      <option key={service.title} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                  </select>
                </label>

                <label>
                  Describe the issue and your area
                  <textarea
                    name="details"
                    rows="4"
                    placeholder="Briefly describe the plumbing issue and your area"
                    required
                    value={formData.details}
                    onChange={(event) =>
                      setFormData((current) => ({
                        ...current,
                        details: event.target.value,
                      }))
                    }
                  />
                </label>

                <button type="submit" className="button">
                  Continue to WhatsApp →
                </button>
              </form>
            )}

            <aside className="direct-contact">
              <h3>Get in Touch Directly</h3>
              <p>
                Need urgent help or prefer to speak to a plumber directly?
                Contact us by phone or WhatsApp.
              </p>
              <p>
                <strong>Phone:</strong>{" "}
                <a href="tel:+27797532581">+27 79 753 2581</a>
              </p>
              <p>
                <strong>WhatsApp:</strong>{" "}
                <a
                  href="https://wa.me/27797532581"
                  target="_blank"
                  rel="noreferrer"
                >
                  Chat with us
                </a>
              </p>
            </aside>
          </div>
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
