import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import HeroScene from './HeroScene';
import './Hero.css';

const Hero = () => {
  const heroRef = useRef(null);
  const titleRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.hero__badge', { y: 30, opacity: 0, duration: 0.8, delay: 0.3 })
        .from('.hero__title-line', {
          y: 80,
          opacity: 0,
          duration: 1,
          stagger: 0.15,
        }, '-=0.4')
        .from('.hero__description', { y: 30, opacity: 0, duration: 0.8 }, '-=0.5')
        .from('.hero__actions', { y: 30, opacity: 0, duration: 0.8 }, '-=0.4')
        .from('.hero__stat', {
          y: 40,
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
        }, '-=0.3')
        .from('.hero__scroll-hint', { opacity: 0, duration: 1 }, '-=0.2');
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" ref={heroRef} id="hero">
      <div className="hero__canvas">
        <HeroScene />
      </div>
      <div className="hero__overlay" />

      <div className="hero__content">
        <motion.div
          className="hero__badge"
          whileHover={{ scale: 1.05 }}
        >
          <span className="hero__badge-dot" />
          Kerala&apos;s Premier Meal Subscription
        </motion.div>

        <h1 className="hero__title" ref={titleRef}>
          <span className="hero__title-line">Fresh Meals,</span>
          <span className="hero__title-line">
            <span className="hero__title-highlight">Delivered Daily</span>
          </span>
          <span className="hero__title-line">To Your Door.</span>
        </h1>

        <p className="hero__description">
          Ooun Box Kerala brings homestyle cooking to your doorstep with smart
          subscriptions, flexible pause options, and a seamless delivery experience.
        </p>

        <div className="hero__chips">
          {['Admin Dashboard', 'Customer Portal', 'Delivery Panel'].map((label) => (
            <span key={label} className="pill hero__chip">
              {label}
            </span>
          ))}
        </div>

        <div className="hero__actions">
          <motion.a
            href="#features"
            className="hero__btn hero__btn--primary"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            Explore Features
            <span>→</span>
          </motion.a>
          <motion.a
            href="#system-flow"
            className="hero__btn hero__btn--secondary"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            How It Works
          </motion.a>
        </div>

        <div className="hero__meta">
          <div className="hero__meta-card hero__meta-card--cutoff glass">
            <div className="hero__meta-kicker">Cutoff Guard</div>
            <div className="hero__meta-time">12:00 AM</div>
            <div className="hero__meta-text">Next-day pauses auto-validated.</div>
          </div>
          <div className="hero__meta-card glass">
            <div className="hero__meta-kicker">Live Cooking Count</div>
            <div className="hero__meta-row">
              <span>Veg</span>
              <span className="hero__meta-pill hero__meta-pill--veg">124</span>
            </div>
            <div className="hero__meta-row">
              <span>Non-Veg</span>
              <span className="hero__meta-pill hero__meta-pill--nonveg">89</span>
            </div>
          </div>
        </div>

        <div className="hero__stats">
          <div className="hero__stat">
            <div className="hero__stat-value">500+</div>
            <div className="hero__stat-label">Active Subscribers</div>
          </div>
          <div className="hero__stat">
            <div className="hero__stat-value">15K+</div>
            <div className="hero__stat-label">Meals Delivered</div>
          </div>
          <div className="hero__stat">
            <div className="hero__stat-value">4.9★</div>
            <div className="hero__stat-label">Customer Rating</div>
          </div>
          <div className="hero__stat">
            <div className="hero__stat-value">3</div>
            <div className="hero__stat-label">Delivery Zones</div>
          </div>
        </div>
      </div>

      <div className="hero__scroll-hint">
        <span>Scroll</span>
        <div className="hero__scroll-line" />
      </div>
    </section>
  );
};

export default Hero;
