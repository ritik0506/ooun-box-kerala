import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import './MealBooking.css';

const mealsData = [
  { id: 1, emoji: '🍚', title: 'Kerala Sadya Meals', type: 'veg', desc: 'Traditional feast with rice, sambar, avial, olan, thoran, payasam and more. Pure vegetarian bliss.', price: 120, per: 'day' },
  { id: 2, emoji: '🍗', title: 'Non-Veg Thali', type: 'nonveg', desc: 'Rice with chicken curry, fish fry, egg roast, sambar, rasam and poriyal. Full non-veg spread.', price: 160, per: 'day' },
  { id: 3, emoji: '🐟', title: 'Fish Special Box', type: 'nonveg', desc: 'Karimeen pollichathu, meen curry, rice and sides. Fresh catch daily from Kerala backwaters.', price: 180, per: 'day' },
  { id: 4, emoji: '🥗', title: 'Keto Diet Plan', type: 'special', desc: 'Low-carb Kerala meals with coconut-based preparations, grilled meats and fresh salads.', price: 220, per: 'day' },
  { id: 5, emoji: '🍱', title: 'Weekly Lunch Box', type: 'weekly', desc: '5-day rotating menu. Monday to Friday packed lunch box with traditional Kerala home cooking.', price: 499, per: 'week' },
  { id: 6, emoji: '🌿', title: 'Ayurvedic Meals', type: 'special', desc: 'Balanced dosha meals with medicinal herbs, turmeric rice, and healing broths from Kerala tradition.', price: 200, per: 'day' },
  { id: 7, emoji: '🥘', title: 'Biryani Box', type: 'nonveg', desc: 'Malabar biryani with raita, pickle and boiled egg. Fragrant basmati rice layered with spiced chicken.', price: 150, per: 'day' },
  { id: 8, emoji: '🫘', title: 'Veg Lunch Economy', type: 'veg', desc: 'Simple and wholesome — rice, sambar, one dry curry and buttermilk. Affordable daily meals.', price: 70, per: 'day' },
];

const filters = ['All', 'Veg', 'Non-Veg', 'Special Diet', 'Weekly Plan'];
const filterMap = { 'All': null, 'Veg': 'veg', 'Non-Veg': 'nonveg', 'Special Diet': 'special', 'Weekly Plan': 'weekly' };

const MealBooking = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [bookedMeals, setBookedMeals] = useState(new Set());
  const [modalMeal, setModalMeal] = useState(null);
  const [formState, setFormState] = useState({ name: '', phone: '', duration: '7' });
  const [showSuccess, setShowSuccess] = useState(false);
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: '-100px' });

  const filtered = activeFilter === 'All'
    ? mealsData
    : mealsData.filter(m => m.type === filterMap[activeFilter]);

  const handleBook = (meal) => {
    setModalMeal(meal);
    setShowSuccess(false);
    setFormState({ name: '', phone: '', duration: '7' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.phone.trim()) return;
    setBookedMeals(prev => new Set([...prev, modalMeal.id]));
    setShowSuccess(true);
  };

  return (
    <section className="meal-booking" id="meal-booking">
      <div className="container">
        <motion.div
          className="meal-booking__header"
          ref={headerRef}
          initial={{ opacity: 0, y: 40 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="section-label">Book Your Meals</span>
          <h2 className="section-title">
            Taste of Kerala,<br />Delivered Fresh
          </h2>
          <p className="section-subtitle">
            Choose from authentic Kerala meal plans. Subscribe daily, weekly, or go
            with a special diet — pause anytime before midnight.
          </p>
        </motion.div>

        <div className="meal-booking__filters">
          {filters.map(f => (
            <button
              key={f}
              className={`meal-filter ${activeFilter === f ? 'meal-filter--active' : ''}`}
              onClick={() => setActiveFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <motion.div className="meal-booking__grid" layout>
          <AnimatePresence mode="popLayout">
            {filtered.map(meal => (
              <motion.div
                key={meal.id}
                className="meal-card"
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35 }}
              >
                <div
                  className="meal-card__img"
                  style={{
                    background: `linear-gradient(135deg, rgba(255,118,72,0.15), rgba(111,227,201,0.1)), var(--color-panel-soft)`,
                  }}
                >
                  <span className={`meal-card__badge meal-card__badge--${meal.type}`}>
                    {meal.type === 'nonveg' ? 'Non-Veg' : meal.type === 'veg' ? 'Veg' : meal.type === 'special' ? 'Special' : 'Weekly'}
                  </span>
                  <span style={{ position: 'absolute', bottom: 12, left: 20, fontSize: '2.8rem', zIndex: 2 }}>
                    {meal.emoji}
                  </span>
                </div>
                <div className="meal-card__body">
                  <h3 className="meal-card__title">{meal.title}</h3>
                  <p className="meal-card__desc">{meal.desc}</p>
                  <div className="meal-card__footer">
                    <div className="meal-card__price">
                      ₹{meal.price} <span>/{meal.per}</span>
                    </div>
                    <button
                      className={`meal-card__btn ${bookedMeals.has(meal.id) ? 'meal-card__btn--booked' : ''}`}
                      onClick={() => bookedMeals.has(meal.id) ? null : handleBook(meal)}
                    >
                      {bookedMeals.has(meal.id) ? '✓ Booked' : 'Subscribe'}
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {modalMeal && (
          <motion.div
            className="booking-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalMeal(null)}
          >
            <motion.div
              className="booking-modal"
              initial={{ scale: 0.85, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0, y: 30 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={e => e.stopPropagation()}
            >
              <button className="booking-modal__close" onClick={() => setModalMeal(null)}>✕</button>

              {showSuccess ? (
                <div className="booking-modal__success">
                  <div className="booking-modal__success-icon">🎉</div>
                  <div className="booking-modal__success-title">Subscription Confirmed!</div>
                  <p className="booking-modal__success-text">
                    Your {modalMeal.title} plan starts tomorrow. You can pause anytime before midnight.
                  </p>
                  <button className="booking-modal__submit" onClick={() => setModalMeal(null)}>
                    Done
                  </button>
                </div>
              ) : (
                <>
                  <div className="booking-modal__emoji">{modalMeal.emoji}</div>
                  <h3 className="booking-modal__title">{modalMeal.title}</h3>
                  <div className="booking-modal__type">
                    {modalMeal.type === 'nonveg' ? 'Non-Veg' : modalMeal.type === 'veg' ? 'Vegetarian' : modalMeal.type === 'special' ? 'Special Diet' : 'Weekly Plan'}
                    {' · '}₹{modalMeal.price}/{modalMeal.per}
                  </div>
                  <p className="booking-modal__desc">{modalMeal.desc}</p>

                  <form className="booking-modal__form" onSubmit={handleSubmit}>
                    <div className="booking-modal__field">
                      <label className="booking-modal__label">Your Name</label>
                      <input
                        className="booking-modal__input"
                        type="text"
                        placeholder="Enter your name"
                        value={formState.name}
                        onChange={e => setFormState(p => ({ ...p, name: e.target.value }))}
                        required
                      />
                    </div>
                    <div className="booking-modal__field">
                      <label className="booking-modal__label">Phone Number</label>
                      <input
                        className="booking-modal__input"
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={formState.phone}
                        onChange={e => setFormState(p => ({ ...p, phone: e.target.value }))}
                        required
                      />
                    </div>
                    <div className="booking-modal__field">
                      <label className="booking-modal__label">Duration</label>
                      <select
                        className="booking-modal__select"
                        value={formState.duration}
                        onChange={e => setFormState(p => ({ ...p, duration: e.target.value }))}
                      >
                        <option value="7">7 Days</option>
                        <option value="15">15 Days</option>
                        <option value="30">30 Days (Monthly)</option>
                      </select>
                    </div>
                    <button type="submit" className="booking-modal__submit">
                      Confirm Subscription · ₹{modalMeal.price * parseInt(formState.duration)} total
                    </button>
                  </form>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default MealBooking;
