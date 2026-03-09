import { useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './KeralaCuisine.css';

gsap.registerPlugin(ScrollTrigger);

const DISHES = [
  { emoji: '🍛', name: 'Kerala Sadya', desc: 'A grand feast of 24+ dishes served on a banana leaf, the soul of every celebration.' },
  { emoji: '🐟', name: 'Meen Curry', desc: 'Tangy, spicy fish curry cooked in raw mango and coconut oil — a coastal classic.' },
  { emoji: '🥥', name: 'Avial', desc: 'Mixed vegetables in a creamy coconut-yogurt sauce, finished with curry leaves.' },
  { emoji: '🫓', name: 'Appam & Stew', desc: 'Lace-edged rice hoppers paired with a fragrant coconut milk stew.' },
  { emoji: '🍌', name: 'Pazham Pori', desc: 'Golden-fried ripe banana fritters — the beloved monsoon evening snack.' },
  { emoji: '🍲', name: 'Sambar & Rice', desc: 'Lentil-based vegetable stew tempered with mustard seeds and asafoetida.' },
];

const STORIES = [
  {
    tag: 'Our Heritage',
    title: 'Rooted in Kerala\'s Food Culture',
    text: 'Every meal we deliver carries the warmth of a Kerala kitchen. From hand-ground masalas to coconut oil tempered curry leaves, our recipes honor generations of culinary tradition. Ooun Box brings this neighborhood mess culture to your doorstep.',
    emoji: '🌴',
  },
  {
    tag: 'Farm to Table',
    title: 'Fresh, Local & Sustainable',
    text: 'We partner with local farmers across Kochi, Thrissur, and Alappuzha to source the freshest produce daily. No frozen ingredients, no artificial preservatives — just honest Kerala cooking the way it\'s meant to be.',
    emoji: '🌾',
    reverse: true,
  },
];

const STATS = [
  { value: '500+', label: 'Active Subscribers' },
  { value: '24', label: 'Dishes per Sadya' },
  { value: '12', label: 'Kerala Districts Served' },
  { value: '98%', label: 'Customer Satisfaction' },
];

export default function KeralaCuisine() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.kerala-cuisine__card', {
        scrollTrigger: { trigger: '.kerala-cuisine__gallery', start: 'top 85%' },
        y: 50, opacity: 0, stagger: 0.12, duration: 0.7, ease: 'power3.out',
      });
      gsap.from('.kerala-cuisine__stat', {
        scrollTrigger: { trigger: '.kerala-cuisine__stats', start: 'top 85%' },
        y: 30, opacity: 0, stagger: 0.1, duration: 0.6, ease: 'power3.out',
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="kerala-cuisine" id="cuisine" ref={sectionRef}>
      <div className="kerala-cuisine__bg-glow kerala-cuisine__bg-glow--1" />
      <div className="kerala-cuisine__bg-glow kerala-cuisine__bg-glow--2" />

      <div className="kerala-cuisine__header">
        <span className="section-label">The Taste of Kerala</span>
        <h2 className="section-title">Authentic <span className="gradient-text">Kerala Cuisine</span></h2>
        <p className="section-subtitle">From banana-leaf Sadya to monsoon-evening Pazham Pori — explore the flavours that inspire every Ooun Box meal.</p>
      </div>

      {/* Horizontal Dish Gallery */}
      <div className="kerala-cuisine__gallery">
        {DISHES.map((d, i) => (
          <motion.div
            key={i}
            className="kerala-cuisine__card"
            whileHover={{ scale: 1.03 }}
          >
            <div className="kerala-cuisine__card-visual">{d.emoji}</div>
            <div className="kerala-cuisine__card-body">
              <div className="kerala-cuisine__card-name">{d.name}</div>
              <div className="kerala-cuisine__card-desc">{d.desc}</div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Story Blocks */}
      {STORIES.map((s, i) => (
        <StoryBlock key={i} {...s} />
      ))}

      {/* Stats */}
      <div className="kerala-cuisine__stats">
        {STATS.map((s, i) => (
          <div className="kerala-cuisine__stat" key={i}>
            <div className="kerala-cuisine__stat-value">{s.value}</div>
            <div className="kerala-cuisine__stat-label">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function StoryBlock({ tag, title, text, emoji, reverse }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      className={`kerala-cuisine__story${reverse ? ' kerala-cuisine__story--reverse' : ''}`}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7 }}
    >
      <div className="kerala-cuisine__story-content">
        <span className="kerala-cuisine__story-tag">{tag}</span>
        <h3 className="kerala-cuisine__story-title">{title}</h3>
        <p className="kerala-cuisine__story-text">{text}</p>
      </div>
      <div className="kerala-cuisine__story-visual">{emoji}</div>
    </motion.div>
  );
}
