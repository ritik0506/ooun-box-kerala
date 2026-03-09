import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import './CursorFollower.css';

export default function CursorFollower() {
  const dotRef = useRef(null);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const el = dotRef.current;
    if (!el) return;
    const onMove = (e) => {
      gsap.to(el, { x: e.clientX - el.offsetWidth / 2, y: e.clientY - el.offsetHeight / 2, duration: 0.35, ease: 'power2.out' });
    };
    const onEnter = () => setHovering(true);
    const onLeave = () => setHovering(false);

    window.addEventListener('mousemove', onMove);
    const interactives = document.querySelectorAll('a, button, .mt-item, .meal-card, .sub-sort__item');
    interactives.forEach((n) => { n.addEventListener('mouseenter', onEnter); n.addEventListener('mouseleave', onLeave); });

    return () => {
      window.removeEventListener('mousemove', onMove);
      interactives.forEach((n) => { n.removeEventListener('mouseenter', onEnter); n.removeEventListener('mouseleave', onLeave); });
    };
  }, []);

  return <div ref={dotRef} className={`cursor-follower${hovering ? ' cursor-follower--hover' : ''}`} />;
}
