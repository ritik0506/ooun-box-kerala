import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import './About.css';

const highlights = [
  { icon: '📱', text: 'Mobile, Tablet & Desktop Responsive' },
  { icon: '👨‍💼', text: 'Admin Dashboard with Full Control' },
  { icon: '🚚', text: 'Real-time Delivery Tracking Panel' },
  { icon: '👤', text: 'Customer Self-Service Portal' },
];

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <section className="about" id="about" ref={ref}>
      <div className="about__glow about__glow--left" />
      <div className="about__glow about__glow--right" />

      <div className="container">
        <div className="about__grid">
          <motion.div
            className="about__visual"
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="about__card-stack">
              <div className="about__card about__card--main">
                <div className="about__card-icon">🍱</div>
                <div className="about__card-title">Admin Dashboard</div>
                <div className="about__card-text">
                  Complete control over subscriptions, deliveries, and customer management
                  with real-time analytics and reporting.
                </div>
              </div>
              <div className="about__card about__card--secondary">
                <div className="about__card-icon">📊</div>
                <div className="about__card-title">Customer Portal</div>
                <div className="about__card-text">
                  Manage plans, pause meals, and track deliveries with ease.
                </div>
              </div>
              <div className="about__card about__card--tertiary">
                <div className="about__card-icon">🛵</div>
                <div className="about__card-title">Delivery Panel</div>
                <div className="about__card-text">
                  Optimized routes and real‑time tracking for efficient delivery.
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="about__text"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
          >
            <motion.span className="section-label" variants={itemVariants}>
              System Overview
            </motion.span>
            <motion.h2 className="section-title" variants={itemVariants}>
              Three Panels,<br />One Powerful System
            </motion.h2>
            <motion.p className="about__description" variants={itemVariants}>
              A web-based system consisting of an Admin Dashboard, Customer Portal,
              and Delivery Panel — accessible via mobile, tablet, and desktop devices.
              Built to streamline every aspect of meal subscription management.
            </motion.p>

            <motion.div className="about__highlights" variants={containerVariants}>
              {highlights.map((item) => (
                <motion.div
                  key={item.text}
                  className="about__highlight"
                  variants={itemVariants}
                  whileHover={{ scale: 1.02 }}
                >
                  <span className="about__highlight-icon">{item.icon}</span>
                  <span className="about__highlight-text">{item.text}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
