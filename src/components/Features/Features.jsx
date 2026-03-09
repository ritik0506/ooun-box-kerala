import { useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Features.css';

gsap.registerPlugin(ScrollTrigger);

const FeatureBlock = ({ number, tag, title, description, items, visual, reverse, id }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <div className={`feature-block ${reverse ? 'feature-block--reverse' : ''}`} id={id} ref={ref}>
      <motion.div
        className="feature-block__content"
        initial={{ opacity: 0, x: reverse ? 60 : -60 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <span className="feature-block__number">{number}</span>
        <span className="feature-block__tag">{tag}</span>
        <h3 className="feature-block__title">{title}</h3>
        <p className="feature-block__description">{description}</p>
        <div className="feature-block__list">
          {items.map((item, i) => (
            <motion.div
              key={i}
              className="feature-block__list-item"
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
            >
              <span className="feature-block__list-icon">✓</span>
              <span>{item}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div
        className="feature-block__visual"
        initial={{ opacity: 0, x: reverse ? -60 : 60 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      >
        {visual}
      </motion.div>
    </div>
  );
};

/* ---- Visual Components for each feature ---- */

const MealTypeVisual = () => (
  <div className="feature-visual-card">
    <div className="feature-visual-card__header">
      <span className="feature-visual-card__dot feature-visual-card__dot--red" />
      <span className="feature-visual-card__dot feature-visual-card__dot--yellow" />
      <span className="feature-visual-card__dot feature-visual-card__dot--green" />
      <span className="feature-visual-card__title">Meal Type Manager</span>
    </div>
    <div className="feature-visual-card__body">
      <div className="meal-type-grid">
        {[
          { icon: '🥗', name: 'Veg Meals', count: '124 subscribers' },
          { icon: '🍗', name: 'Non-Veg', count: '89 subscribers' },
          { icon: '🥙', name: 'Special Diet', count: '45 subscribers' },
          { icon: '📋', name: 'Weekly Plan', count: '67 subscribers' },
          { icon: '🍱', name: 'Lunch Box', count: '156 subscribers' },
          { icon: '🌿', name: 'Keto Plan', count: '23 subscribers' },
        ].map((meal) => (
          <motion.div
            key={meal.name}
            className="meal-type-item"
            whileHover={{ scale: 1.03 }}
          >
            <span className="meal-type-item__icon">{meal.icon}</span>
            <div className="meal-type-item__info">
              <span className="meal-type-item__name">{meal.name}</span>
              <span className="meal-type-item__count">{meal.count}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </div>
);

const PauseMechanismVisual = () => (
  <div className="feature-visual-card">
    <div className="feature-visual-card__header">
      <span className="feature-visual-card__dot feature-visual-card__dot--red" />
      <span className="feature-visual-card__dot feature-visual-card__dot--yellow" />
      <span className="feature-visual-card__dot feature-visual-card__dot--green" />
      <span className="feature-visual-card__title">Pause Validation</span>
    </div>
    <div className="feature-visual-card__body">
      <div className="pause-visual">
        <div className="pause-visual__timeline">
          {[
            { time: '11:30 PM', text: 'Customer requests pause for tomorrow\'s meal' },
            { time: '11:30 PM', text: 'System validates: Before 12:00 AM cutoff ✓' },
            { time: '11:31 PM', text: 'Pause confirmed — Admin notified instantly' },
            { time: '12:00 AM', text: 'Cutoff reached — No more pause requests accepted' },
          ].map((step, i) => (
            <div key={i} className="pause-visual__step">
              <div className="pause-visual__step-time">{step.time}</div>
              <div className="pause-visual__step-text">{step.text}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const DailyActiveVisual = () => (
  <div className="feature-visual-card">
    <div className="feature-visual-card__header">
      <span className="feature-visual-card__dot feature-visual-card__dot--red" />
      <span className="feature-visual-card__dot feature-visual-card__dot--yellow" />
      <span className="feature-visual-card__dot feature-visual-card__dot--green" />
      <span className="feature-visual-card__title">Daily Cooking Dashboard</span>
    </div>
    <div className="feature-visual-card__body">
      <div className="daily-active-visual">
        <div className="daily-active-visual__header">
          <span className="daily-active-visual__date">📅 Today — March 5, 2026</span>
          <span className="daily-active-visual__export">📥 Export</span>
        </div>
        <div className="daily-active-visual__bars">
          {[
            { label: 'Veg', width: '75%', value: '124', cls: 'veg' },
            { label: 'Non-Veg', width: '55%', value: '89', cls: 'nonveg' },
            { label: 'Special', width: '28%', value: '45', cls: 'special' },
            { label: 'Weekly', width: '42%', value: '67', cls: 'weekly' },
          ].map((bar) => (
            <div key={bar.label} className="daily-bar">
              <span className="daily-bar__label">{bar.label}</span>
              <div className="daily-bar__track">
                <div
                  className={`daily-bar__fill daily-bar__fill--${bar.cls}`}
                  style={{ width: bar.width }}
                >
                  {bar.value}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const PauseActivityVisual = () => (
  <div className="feature-visual-card">
    <div className="feature-visual-card__header">
      <span className="feature-visual-card__dot feature-visual-card__dot--red" />
      <span className="feature-visual-card__dot feature-visual-card__dot--yellow" />
      <span className="feature-visual-card__dot feature-visual-card__dot--green" />
      <span className="feature-visual-card__title">Recent Pause Activity</span>
    </div>
    <div className="feature-visual-card__body">
      <div className="pause-activity-visual">
        {[
          { name: 'Arjun M.', action: 'Paused tomorrow\'s meal', time: '2 min ago', type: 'pause', initials: 'AM' },
          { name: 'Priya K.', action: 'Resumed subscription', time: '15 min ago', type: 'resume', initials: 'PK' },
          { name: 'Rahul S.', action: 'Paused for 3 days', time: '1 hour ago', type: 'pause', initials: 'RS' },
          { name: 'Divya T.', action: 'Resumed subscription', time: '2 hours ago', type: 'resume', initials: 'DT' },
          { name: 'Vishnu R.', action: 'Paused tomorrow\'s meal', time: '3 hours ago', type: 'pause', initials: 'VR' },
        ].map((item, i) => (
          <motion.div
            key={i}
            className="pause-activity-item"
            whileHover={{ x: 4 }}
          >
            <div className={`pause-activity-item__avatar pause-activity-item__avatar--${item.type}`}>
              {item.initials}
            </div>
            <div className="pause-activity-item__info">
              <div className="pause-activity-item__name">{item.name}</div>
              <div className="pause-activity-item__action">{item.action}</div>
            </div>
            <span className="pause-activity-item__time">{item.time}</span>
          </motion.div>
        ))}
      </div>
    </div>
  </div>
);

const SubscriptionSortVisual = () => (
  <div className="feature-visual-card">
    <div className="feature-visual-card__header">
      <span className="feature-visual-card__dot feature-visual-card__dot--red" />
      <span className="feature-visual-card__dot feature-visual-card__dot--yellow" />
      <span className="feature-visual-card__dot feature-visual-card__dot--green" />
      <span className="feature-visual-card__title">Subscription Sorting</span>
    </div>
    <div className="feature-visual-card__body">
      <div className="sort-visual">
        {[
          { badge: 'Expiring Today', cls: 'expiring', name: 'Meera N.', meal: 'Veg Plan' },
          { badge: '1-3 Days Left', cls: 'warning', name: 'Anand P.', meal: 'Non-Veg' },
          { badge: 'Paused', cls: 'paused', name: 'Suresh K.', meal: 'Weekly Plan' },
          { badge: 'Active', cls: 'active', name: 'Lakshmi R.', meal: 'Special Diet' },
          { badge: 'Expired', cls: 'expired', name: 'Kumar V.', meal: 'Veg Plan' },
        ].map((item, i) => (
          <motion.div
            key={i}
            className={`sort-visual__item sort-visual__item--${item.cls}`}
            whileHover={{ x: 6 }}
          >
            <span className={`sort-visual__badge sort-visual__badge--${item.cls}`}>
              {item.badge}
            </span>
            <span className="sort-visual__name">{item.name}</span>
            <span className="sort-visual__meal">{item.meal}</span>
          </motion.div>
        ))}
      </div>
    </div>
  </div>
);

/* ---- Features Data ---- */
const featuresData = [
  {
    id: 'meal-types',
    number: '01',
    tag: 'Section 3.7 — Meal Management',
    title: 'Custom Meal Type Management',
    description:
      'Admin can create and manage custom meal types — from Veg and Non-Veg to Special Diets and Weekly Plans. Flexible, filterable, and ready for kitchen planning.',
    items: [
      'Admin creates custom meal types (Veg, Non-Veg, Special Diet, Weekly Plan)',
      'Customers assigned to custom meal plans',
      'Meal types filterable across dashboard and delivery panel',
      'Meal-type-wise reports for kitchen planning',
    ],
    visual: <MealTypeVisual />,
    reverse: false,
  },
  {
    id: 'pause-mechanism',
    number: '02',
    tag: 'Section 3.8 — Smart Pause',
    title: 'Midnight Pause Validation',
    description:
      'Customers can pause next day\'s meal before the midnight cutoff. The system validates timing automatically and notifies admin instantly — no confusion, no missed meals.',
    items: [
      'Pause allowed only before 12:00 AM for next day\'s meal',
      'Automatic timing validation by the system',
      'Instant admin notification on pause action',
      'Configurable cutoff timing for flexibility',
    ],
    visual: <PauseMechanismVisual />,
    reverse: true,
  },
  {
    id: 'daily-active',
    number: '03',
    tag: 'Section 3.9 — Kitchen Planning',
    title: 'Daily Active Customers Dashboard',
    description:
      'A dedicated tab showing exactly how many meals to prepare today. Automatically excludes paused and expired subscriptions with a full meal-type breakdown.',
    items: [
      'Dedicated daily cooking list tab',
      'Automatically excludes paused and expired subscriptions',
      'Displays meal-type breakdown for kitchen efficiency',
      'Export to Excel/PDF for offline use',
    ],
    visual: <DailyActiveVisual />,
    reverse: false,
  },
  {
    id: 'pause-activity',
    number: '04',
    tag: 'Section 3.10 — Activity Tracking',
    title: 'Recent Pause Activity Panel',
    description:
      'Stay on top of every pause and resume action with real-time activity tracking. See who paused, when, and get manual refresh for live updates.',
    items: [
      'Shows recently paused and resumed customers',
      'Displays date & time of each action',
      'Manual refresh for real-time updates',
      'Complete audit trail for accountability',
    ],
    visual: <PauseActivityVisual />,
    reverse: true,
  },
  {
    id: 'subscription-sorting',
    number: '05',
    tag: 'Section 3.11 — Smart Sorting',
    title: 'Severity-Based Subscription Sorting',
    description:
      'Subscriptions are intelligently sorted by urgency — from expiring today to expired. Filter by status, meal type, and location for instant insights.',
    items: [
      'Sorted by severity: Expiring Today → 1-3 Days → Paused → Active → Expired',
      'Sort by recent activity and latest added',
      'Filter by status, meal type, and location',
      'Instant visual priority indicators',
    ],
    visual: <SubscriptionSortVisual />,
    reverse: false,
  },
];

const Features = () => {
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: '-100px' });

  useEffect(() => {
    const blocks = document.querySelectorAll('.feature-block');
    blocks.forEach((block) => {
      gsap.fromTo(
        block,
        { opacity: 0.3 },
        {
          opacity: 1,
          scrollTrigger: {
            trigger: block,
            start: 'top 80%',
            end: 'top 30%',
            scrub: 1,
          },
        }
      );
    });

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  return (
    <section className="features" id="features">
      <div className="container">
        <motion.div
          className="features__header"
          ref={headerRef}
          initial={{ opacity: 0, y: 40 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="section-label">Core Features</span>
          <h2 className="section-title">
            Everything You Need.<br />
            Nothing You Don&apos;t.
          </h2>
          <p className="section-subtitle">
            Five powerful modules designed to streamline meal subscriptions,
            deliveries, and kitchen operations across Kerala.
          </p>
        </motion.div>

        <div className="features__showcase">
          {featuresData.map((feature) => (
            <FeatureBlock key={feature.id} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
