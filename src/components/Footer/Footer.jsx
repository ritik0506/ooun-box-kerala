import { motion } from 'framer-motion';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer" id="contact">
      <div className="footer__glow" />

      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <div className="footer__logo">
              <span className="footer__logo-icon">🍱</span>
              Ooun Box Kerala
            </div>
            <p className="footer__tagline">
              Kerala&apos;s premier meal subscription and delivery management system.
              Fresh, homestyle meals delivered daily with smart technology.
            </p>
            <div className="footer__socials">
              {['📘', '📷', '🐦', '💼'].map((icon, i) => (
                <motion.span
                  key={i}
                  className="footer__social"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {icon}
                </motion.span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="footer__column-title">Platform</h4>
            <div className="footer__links">
              <a href="#features" className="footer__link">Features</a>
              <a href="#system-flow" className="footer__link">How It Works</a>
              <a href="#roadmap" className="footer__link">Roadmap</a>
              <a href="#" className="footer__link">Pricing</a>
            </div>
          </div>

          <div>
            <h4 className="footer__column-title">Panels</h4>
            <div className="footer__links">
              <a href="#" className="footer__link">Admin Dashboard</a>
              <a href="#" className="footer__link">Customer Portal</a>
              <a href="#" className="footer__link">Delivery Panel</a>
              <a href="#" className="footer__link">Reports</a>
            </div>
          </div>

          <div>
            <h4 className="footer__column-title">Contact</h4>
            <div className="footer__links">
              <span className="footer__link">hello@oounbox.in</span>
              <span className="footer__link">+91 98765 43210</span>
              <span className="footer__link">Kochi, Kerala, India</span>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <span className="footer__copyright">
            &copy; 2026 Ooun Box Kerala. All rights reserved.
          </span>
          <span className="footer__built-with">
            Built with <span>♥</span> in Kerala
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
