import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { STUDIOS } from '../config/studios';

export function Footer() {
  const firstHalf = STUDIOS.slice(0, 4);
  const secondHalf = STUDIOS.slice(4);

  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <Link to="/" className="brand" style={{ marginBottom: 12 }}>
            <span className="brand-mark-wt" aria-hidden="true">W</span>
            <span className="brand-wordmark">
              WESTMERE <span className="brand-gold">TOOLS</span>
            </span>
          </Link>
          <p style={{ fontSize: 14, maxWidth: 320, marginBottom: 14 }}>
            {SITE_CONFIG.tagline} File tools run directly in your browser. Any tool that uses an
            external API or user key states so clearly on screen.
          </p>
          <span className="privacy-pill">
            <ShieldCheck size={14} aria-hidden="true" />
            Privacy-first browser platform
          </span>
        </div>

        <div>
          <h4>Studios</h4>
          <div className="footer-links">
            {firstHalf.map((s) => (
              <Link key={s.id} to={s.route}>{s.name}</Link>
            ))}
          </div>
        </div>

        <div>
          <h4>More Studios</h4>
          <div className="footer-links">
            {secondHalf.map((s) => (
              <Link key={s.id} to={s.route}>{s.name}</Link>
            ))}
          </div>
        </div>

        <div>
          <h4>Company</h4>
          <div className="footer-links">
            <Link to="/about">About</Link>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Use</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
  <span>
    © {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
  </span>

  <span>
    Owned by{" "}
    <a
      href="https://westmere.io/"
      target="_blank"
      rel="noopener noreferrer"
    >
      Westmere
    </a>
  </span>
</div>
    </footer>
  );
}
