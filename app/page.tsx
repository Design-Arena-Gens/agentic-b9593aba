"use client";

import { Bolt, Cpu, Droplets, Gauge, ShieldCheck, Sparkles } from "lucide-react";
import Link from "next/link";

const features = [
  {
    title: "Smart Flow Intelligence",
    description:
      "Adaptive AI sensors analyze pressure and demand in real time, automatically calibrating output for peak efficiency.",
    icon: <Cpu />
  },
  {
    title: "High-Efficiency Motor",
    description:
      "Premium brushless motor rated for 65,000 continuous hours with a 30% energy savings over legacy systems.",
    icon: <Bolt />
  },
  {
    title: "Corrosion Armor",
    description:
      "Marine-grade alloys, nano-sealed to resist salt, chemical exposure, and abrasive particulates in harsh environments.",
    icon: <ShieldCheck />
  },
  {
    title: "Predictive Maintenance",
    description:
      "Cloud-connected diagnostics alert your teams weeks ahead of potential issues, reducing unscheduled downtime.",
    icon: <Gauge />
  }
];

const stats = [
  { value: "99.3%", label: "Uptime across global deployments" },
  { value: "37%", label: "Average energy cost reduction" },
  { value: "42 min", label: "Rapid install from pallet to power" },
  { value: "120+", label: "Industrial sites upgraded in 2024" }
];

const testimonials = [
  {
    quote:
      "AquaFlow Pro gave us unprecedented control over our cooling towers. Downtime is practically gone, and our energy team loves the analytics.",
    name: "Lena Ortiz",
    role: "Operations Director, HydroSmith Manufacturing"
  },
  {
    quote:
      "Installation took under an hour and the remote monitoring dashboard is a lifesaver. We've logged 12 months of continuous uptime.",
    name: "Marcus Bell",
    role: "Plant Engineer, NorthWind Data Centers"
  },
  {
    quote:
      "Our agricultural co-op needed reliability. These pumps run 24/7 across multiple fields with zero maintenance surprises.",
    name: "Sofia Ahmed",
    role: "Infrastructure Lead, Horizon Irrigation"
  }
];

export default function Page() {
  return (
    <main>
      <header className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <div className="badge">
                <Sparkles />
                Introducing AquaFlow Pro
              </div>
              <h1>Smart Industrial Water Pumps Built to Outperform</h1>
              <p>
                Unlock unstoppable flow with AquaFlow Pro. Engineered for heavy-duty
                operations, intelligent monitoring, and ultra-efficient energy usage—
                so you stay ahead of demand without sacrificing reliability.
              </p>
              <div className="hero-cta">
                <Link href="#contact" className="button">
                  Schedule Strategy Call
                </Link>
                <Link href="#specs" className="button secondary">
                  Download Technical Specs
                </Link>
              </div>
              <div className="hero-metrics">
                <div className="metric-card">
                  <div className="metric-value">IP68</div>
                  <div className="metric-label">Ingress Protection</div>
                </div>
                <div className="metric-card">
                  <div className="metric-value">IEC</div>
                  <div className="metric-label">Certified Compliance</div>
                </div>
                <div className="metric-card">
                  <div className="metric-value">5 yr</div>
                  <div className="metric-label">Warranty Coverage</div>
                </div>
              </div>
            </div>
            <div className="hero-visual">
              <HeroPump />
            </div>
          </div>
        </div>
      </header>

      <section id="specs">
        <div className="container">
          <div className="section-header">
            <h2>Performance That Moves More With Less</h2>
            <p>
              From aerospace manufacturing to large-scale agriculture, AquaFlow Pro
              guarantees stable pressure curves, configurable flow rates, and
              autonomous monitoring built for Industry 4.0 standards.
            </p>
          </div>
          <div className="feature-grid">
            {features.map((feature) => (
              <article key={feature.title} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-header">
            <h2>Trusted Across Mission-Critical Infrastructure</h2>
            <p>
              Engineering teams choose AquaFlow Pro to stabilize essential water
              systems without constant oversight. Our pumps integrate seamlessly with
              SCADA, MES, and cloud analytics stacks out of the box.
            </p>
          </div>
          <div className="trusted-logos">
            <span>HydroSmith</span>
            <span>NorthWind</span>
            <span>FlowMetric</span>
            <span>AgriPulse</span>
            <span>Solara Labs</span>
          </div>
          <div className="stats-grid">
            {stats.map((stat) => (
              <div key={stat.label} className="stat-card">
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-header">
            <h2>Operator-Loved, CIO-Approved</h2>
            <p>
              Real-world teams share how AquaFlow Pro transformed their hydraulic
              operations, boosted safety, and delivered measurable ROI across the
              first year of deployment.
            </p>
          </div>
          <div className="testimonial-grid">
            {testimonials.map(({ name, quote, role }) => (
              <article key={name} className="testimonial-card">
                <Droplets />
                <p>{quote}</p>
                <footer>
                  <div className="avatar" />
                  <div>
                    <strong>{name}</strong>
                    <div>{role}</div>
                  </div>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="cta">
            <h2>Ready to modernize your water infrastructure?</h2>
            <p>
              Partner with our specialists to scope, install, and maintain a
              resilient pumping network tailored to your facility.
            </p>
            <div className="cta-buttons">
              <Link href="#contact" className="button">
                Book Engineering Assessment
              </Link>
              <Link href="tel:+18005551234" className="button secondary">
                Call 1-800-555-1234
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="contact">
        <div className="container">
          <ContactForm />
        </div>
      </section>

      <footer>
        <div className="container">
          <div className="footer-content">
            <div>&copy; {new Date().getFullYear()} AquaFlow Technologies. All rights reserved.</div>
            <div className="footer-links">
              <Link href="#specs">Specifications</Link>
              <Link href="#contact">Contact</Link>
              <Link href="mailto:solutions@aquaflowpro.com">solutions@aquaflowpro.com</Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}

function HeroPump() {
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        paddingBottom: "120%"
      }}
    >
      <svg
        viewBox="0 0 320 360"
        xmlns="http://www.w3.org/2000/svg"
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <linearGradient id="pumpBody" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#52b6ff" />
            <stop offset="100%" stopColor="#1d9bf0" />
          </linearGradient>
          <linearGradient id="pumpGlow" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(82, 182, 255, 0.7)" />
            <stop offset="100%" stopColor="rgba(23, 163, 74, 0.1)" />
          </linearGradient>
        </defs>
        <g filter="url(#shadow)">
          <rect x="30" y="60" width="260" height="200" rx="28" fill="url(#pumpBody)" />
          <rect
            x="55"
            y="100"
            width="210"
            height="120"
            rx="20"
            fill="rgba(5, 18, 31, 0.65)"
            stroke="rgba(255,255,255,0.25)"
          />
          <circle cx="110" cy="160" r="42" fill="rgba(29, 155, 240, 0.45)" />
          <circle
            cx="110"
            cy="160"
            r="28"
            fill="rgba(255, 255, 255, 0.06)"
            stroke="rgba(82, 182, 255, 0.6)"
          />
          <circle cx="110" cy="160" r="8" fill="#0d1b2a" />
          <rect x="170" y="130" width="64" height="10" rx="5" fill="#17a34a" />
          <rect x="170" y="150" width="64" height="10" rx="5" fill="#21c55d" opacity="0.8" />
          <rect x="170" y="170" width="48" height="10" rx="5" fill="#38bdf8" />
          <rect x="95" y="40" width="130" height="20" rx="10" fill="rgba(29, 155, 240, 0.65)" />
          <rect
            x="65"
            y="270"
            width="190"
            height="40"
            rx="20"
            fill="rgba(255, 255, 255, 0.1)"
          />
          <rect
            x="90"
            y="280"
            width="140"
            height="12"
            rx="6"
            fill="rgba(82, 182, 255, 0.5)"
          />
        </g>
        <path
          d="M20 320 Q160 280 300 320"
          fill="none"
          stroke="url(#pumpGlow)"
          strokeWidth="28"
          strokeLinecap="round"
          opacity="0.6"
        />
        <path
          d="M50 320 Q160 300 270 320"
          fill="none"
          stroke="rgba(29, 155, 240, 0.4)"
          strokeWidth="18"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

function ContactForm() {
  return (
    <div
      style={{
        display: "grid",
        gap: "1.5rem",
        background: "rgba(255,255,255,0.05)",
        padding: "2.5rem",
        borderRadius: "24px",
        border: "1px solid rgba(255,255,255,0.1)"
      }}
    >
      <h2>Talk with an AquaFlow expert</h2>
      <p style={{ color: "var(--muted)", lineHeight: 1.6 }}>
        Share your operational goals and our engineers will deliver a tailored plan,
        onsite assessment, and ROI forecast within 48 hours.
      </p>
      <form
        style={{
          display: "grid",
          gap: "1.25rem",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))"
        }}
      >
        <label style={{ display: "grid", gap: "0.5rem" }}>
          <span>Full Name</span>
          <input type="text" name="name" placeholder="Alex Morgan" required />
        </label>
        <label style={{ display: "grid", gap: "0.5rem" }}>
          <span>Company Email</span>
          <input type="email" name="email" placeholder="you@company.com" required />
        </label>
        <label style={{ display: "grid", gap: "0.5rem" }}>
          <span>Industry</span>
          <input type="text" name="industry" placeholder="Manufacturing" />
        </label>
        <label style={{ display: "grid", gap: "0.5rem", gridColumn: "1 / -1" }}>
          <span>Project Requirements</span>
          <textarea
            name="requirements"
            placeholder="Describe the flow rate, environment, and integration needs."
            rows={4}
            required
          />
        </label>
        <button type="submit" className="button" style={{ width: "fit-content" }}>
          Request Consultation
        </button>
      </form>
    </div>
  );
}
