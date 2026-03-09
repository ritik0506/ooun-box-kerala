import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import './Roadmap.css';

const phases = [
  {
    badge: 'Completed',
    badgeCls: 'completed',
    title: 'Phase 1–3: Foundation',
    items: [
      { text: 'Customer Registration & Profiles', status: 'done' },
      { text: 'Basic Subscription Management', status: 'done' },
      { text: 'Admin Dashboard Setup', status: 'done' },
      { text: 'Delivery Panel & Routing', status: 'done' },
    ],
  },
  {
    badge: 'Completed',
    badgeCls: 'completed',
    title: 'Phase 4–5: Growth',
    items: [
      { text: 'Payment Integration', status: 'done' },
      { text: 'Notification System', status: 'done' },
      { text: 'Reports & Analytics', status: 'done' },
      { text: 'Multi-zone Delivery', status: 'done' },
    ],
  },
  {
    badge: 'In Progress',
    badgeCls: 'active',
    title: 'Phase 6: Advanced Features',
    active: true,
    items: [
      { text: 'Custom Meal Type Management', status: 'active' },
      { text: 'Midnight Pause Validation Logic', status: 'active' },
      { text: 'Daily Active Cooking Panel', status: 'active' },
      { text: 'Pause Activity Log with Refresh', status: 'active' },
      { text: 'Severity-based Subscription Sorting', status: 'active' },
    ],
  },
  {
    badge: 'Upcoming',
    badgeCls: 'upcoming',
    title: 'Phase 7: Expansion',
    items: [
      { text: 'Mobile App (iOS & Android)', status: 'pending' },
      { text: 'AI-based Meal Suggestions', status: 'pending' },
      { text: 'Multi-kitchen Management', status: 'pending' },
      { text: 'Customer Loyalty Program', status: 'pending' },
    ],
  },
];

const Roadmap = () => {
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: '-100px' });

  return (
    <section className="roadmap" id="roadmap">
      <div className="container">
        <motion.div
          className="roadmap__header"
          ref={headerRef}
          initial={{ opacity: 0, y: 40 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="section-label">Development Roadmap</span>
          <h2 className="section-title">
            Building The Future<br />Of Meal Delivery
          </h2>
          <p className="section-subtitle">
            From foundation to advanced features — each phase brings
            us closer to the most powerful meal subscription platform in Kerala.
          </p>
        </motion.div>

        <div className="roadmap__phases">
          {phases.map((phase, index) => (
            <PhaseCard key={index} phase={phase} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

const PhaseCard = ({ phase, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      className={`roadmap__phase ${phase.active ? 'roadmap__phase--active' : ''}`}
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ scale: 1.02 }}
    >
      <span className={`roadmap__phase-badge roadmap__phase-badge--${phase.badgeCls}`}>
        {phase.badge}
      </span>
      <h3 className="roadmap__phase-title">{phase.title}</h3>
      <div className="roadmap__phase-items">
        {phase.items.map((item, i) => (
          <div key={i} className="roadmap__phase-item">
            <span className={`roadmap__phase-item-dot roadmap__phase-item-dot--${item.status}`} />
            <span>{item.text}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default Roadmap;
