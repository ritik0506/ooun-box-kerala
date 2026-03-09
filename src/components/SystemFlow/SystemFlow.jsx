import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import './SystemFlow.css';

const steps = [
  {
    icon: '👤',
    label: 'Step 01',
    title: 'Customer Subscribes',
    text: 'Customer selects a meal plan, chooses meal type (Veg, Non-Veg, Special), and starts their subscription via the portal.',
  },
  {
    icon: '🍽️',
    label: 'Step 02',
    title: 'Meal Plan Assigned',
    text: 'Admin assigns the customer to a custom meal plan. The subscription appears on the dashboard with full details.',
  },
  {
    icon: '⏸️',
    label: 'Step 03',
    title: 'Pause Before Midnight',
    text: 'Before 12:00 AM, customers can pause the next day\'s meal. System validates the cutoff and updates cooking count automatically.',
  },
  {
    icon: '📊',
    label: 'Step 04',
    title: 'Daily Cooking List Updates',
    text: 'The system generates a live cooking list excluding paused and expired subscriptions, showing meal-type breakdown.',
  },
  {
    icon: '🚚',
    label: 'Step 05',
    title: 'Delivery Dispatched',
    text: 'Active subscriptions are routed to delivery panel. Drivers see optimized routes with meal type and customer details.',
  },
  {
    icon: '✅',
    label: 'Step 06',
    title: 'Delivery Confirmed',
    text: 'Delivery is marked complete. Admin dashboard updates in real-time with reports available for export.',
  },
];

const SystemFlow = () => {
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: '-100px' });

  return (
    <section className="system-flow" id="system-flow">
      <div className="system-flow__bg-gradient" />

      <div className="container">
        <motion.div
          className="system-flow__header"
          ref={headerRef}
          initial={{ opacity: 0, y: 40 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="section-label">System Flow</span>
          <h2 className="section-title">
            How It All<br />Comes Together
          </h2>
          <p className="section-subtitle">
            From subscription to delivery — every step is automated,
            validated, and tracked in real-time.
          </p>
        </motion.div>

        <div className="system-flow__timeline">
          <div className="system-flow__line" />

          {steps.map((step, index) => (
            <FlowStep key={index} step={step} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

const FlowStep = ({ step, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const isEven = index % 2 === 0;

  return (
    <motion.div
      className="system-flow__step"
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.1 }}
    >
      {isEven ? (
        <>
          <div className="system-flow__step-content">
            <div className="system-flow__step-number">{step.label}</div>
            <h4 className="system-flow__step-title">{step.title}</h4>
            <p className="system-flow__step-text">{step.text}</p>
          </div>
          <div className="system-flow__step-spacer" />
        </>
      ) : (
        <>
          <div className="system-flow__step-spacer" />
          <div className="system-flow__step-content">
            <div className="system-flow__step-number">{step.label}</div>
            <h4 className="system-flow__step-title">{step.title}</h4>
            <p className="system-flow__step-text">{step.text}</p>
          </div>
        </>
      )}

      <motion.div
        className="system-flow__step-node"
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : {}}
        transition={{ duration: 0.4, delay: 0.2, type: 'spring' }}
      >
        {step.icon}
      </motion.div>
    </motion.div>
  );
};

export default SystemFlow;
