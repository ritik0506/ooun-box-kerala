import './Marquee.css';

const ITEMS = [
  { emoji: '🍛', text: 'Kerala Sadya' },
  { emoji: '🐟', text: 'Fish Curry' },
  { emoji: '🥥', text: 'Coconut Rice' },
  { emoji: '🍗', text: 'Chicken Fry' },
  { emoji: '🥬', text: 'Avial' },
  { emoji: '🍲', text: 'Sambar' },
  { emoji: '☕', text: 'Sulaimani Tea' },
  { emoji: '🥘', text: 'Biryani Box' },
  { emoji: '🫓', text: 'Appam & Stew' },
  { emoji: '🍌', text: 'Pazham Pori' },
];

export default function Marquee() {
  const doubled = [...ITEMS, ...ITEMS];
  return (
    <div className="marquee">
      <div className="marquee__track">
        {doubled.map((item, i) => (
          <span className="marquee__item" key={i}>
            <span>{item.emoji}</span> {item.text} <span className="marquee__dot" />
          </span>
        ))}
      </div>
    </div>
  );
}
