import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Dashboard.css';

gsap.registerPlugin(ScrollTrigger);

/* ────── initial data ────── */
const INITIAL_MEAL_TYPES = [
  { id: 1, name: 'Veg Meals', icon: '🥬', category: 'veg', subscribers: 42 },
  { id: 2, name: 'Non-Veg Meals', icon: '🍗', category: 'nonveg', subscribers: 38 },
  { id: 3, name: 'Special Diet', icon: '🥗', category: 'special', subscribers: 15 },
  { id: 4, name: 'Weekly Pack', icon: '📦', category: 'weekly', subscribers: 27 },
];

const DEMO_CUSTOMERS = [
  { id: 1, name: 'Arjun Nair', meal: 'Veg Meals', phone: '9847XXXX01', location: 'Kochi', avatar: 'AN', gender: 'm', status: 'active', daysLeft: 12 },
  { id: 2, name: 'Meera Pillai', meal: 'Non-Veg Meals', phone: '9847XXXX02', location: 'Trivandrum', avatar: 'MP', gender: 'f', status: 'active', daysLeft: 3 },
  { id: 3, name: 'Rahul Kumar', meal: 'Special Diet', phone: '9847XXXX03', location: 'Calicut', avatar: 'RK', gender: 'm', status: 'paused', daysLeft: 8 },
  { id: 4, name: 'Sneha Thomas', meal: 'Veg Meals', phone: '9847XXXX04', location: 'Thrissur', avatar: 'ST', gender: 'f', status: 'active', daysLeft: 25 },
  { id: 5, name: 'Vishnu Dev', meal: 'Non-Veg Meals', phone: '9847XXXX05', location: 'Kochi', avatar: 'VD', gender: 'm', status: 'active', daysLeft: 1 },
  { id: 6, name: 'Priya Menon', meal: 'Weekly Pack', phone: '9847XXXX06', location: 'Alappuzha', avatar: 'PM', gender: 'f', status: 'paused', daysLeft: 18 },
  { id: 7, name: 'Arun Balakrishnan', meal: 'Veg Meals', phone: '9847XXXX07', location: 'Kochi', avatar: 'AB', gender: 'm', status: 'active', daysLeft: 0 },
  { id: 8, name: 'Divya Raj', meal: 'Special Diet', phone: '9847XXXX08', location: 'Trivandrum', avatar: 'DR', gender: 'f', status: 'active', daysLeft: 6 },
];

const TABS = [
  { id: 'meal-types', label: 'Meal Types', ref: '3.7' },
  { id: 'pause', label: 'Pause Mechanism', ref: '3.8' },
  { id: 'active', label: 'Active Customers', ref: '3.9' },
  { id: 'pause-log', label: 'Pause Activity', ref: '3.10' },
  { id: 'sorting', label: 'Sorting', ref: '3.11' },
];

const EMOJI_OPTIONS = ['🍛', '🥬', '🍗', '🥗', '🐟', '🍲', '📦', '🥘', '🌿', '🍖'];

/* ────── helpers ────── */
const fmtTime = (d) => d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true });
const fmtDate = (d) => d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
const catClass = (meal) => {
  if (meal.includes('Veg') && !meal.includes('Non')) return 'veg';
  if (meal.includes('Non')) return 'nonveg';
  if (meal.includes('Special') || meal.includes('Diet')) return 'special';
  return 'weekly';
};

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('meal-types');
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.dashboard__header', {
        scrollTrigger: { trigger: '.dashboard', start: 'top 80%' },
        y: 40, opacity: 0, duration: 0.8, ease: 'power3.out',
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="dashboard" id="dashboard" ref={sectionRef}>
      <div className="dashboard__header">
        <span className="section-label">Admin Dashboard</span>
        <h2 className="section-title">Operations <span className="gradient-text">Control Panel</span></h2>
        <p className="section-subtitle">Manage meal types, pause subscriptions, track active customers, and sort orders — all SRS 3.7–3.11 features live.</p>
      </div>

      <div className="dashboard__tabs">
        {TABS.map((t) => (
          <button
            key={t.id}
            className={`dashboard__tab${activeTab === t.id ? ' dashboard__tab--active' : ''}`}
            onClick={() => setActiveTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35 }}
        >
          {activeTab === 'meal-types' && <MealTypePanel />}
          {activeTab === 'pause' && <PausePanel />}
          {activeTab === 'active' && <ActivePanel />}
          {activeTab === 'pause-log' && <PauseLogPanel />}
          {activeTab === 'sorting' && <SortingPanel />}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}

/* ===================================================================
   3.7  CUSTOM MEAL TYPE MANAGEMENT
   =================================================================== */
function MealTypePanel() {
  const [mealTypes, setMealTypes] = useState(INITIAL_MEAL_TYPES);
  const [newName, setNewName] = useState('');
  const [newEmoji, setNewEmoji] = useState('🍛');
  const nextId = useRef(5);

  const addMeal = () => {
    const trimmed = newName.trim();
    if (!trimmed) return;
    setMealTypes((prev) => [...prev, { id: nextId.current++, name: trimmed, icon: newEmoji, category: 'special', subscribers: 0 }]);
    setNewName('');
  };

  const removeMeal = (id) => setMealTypes((prev) => prev.filter((m) => m.id !== id));

  const total = mealTypes.reduce((s, m) => s + m.subscribers, 0) || 1;

  return (
    <div className="dashboard__panel">
      <div className="dashboard__panel-header">
        <h3 className="dashboard__panel-title">🍽️ Custom Meal Type Management</h3>
        <span style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>SRS 3.7</span>
      </div>
      <div className="dashboard__panel-body">
        <div className="mt-grid">
          {mealTypes.map((m) => (
            <motion.div
              key={m.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="mt-item"
            >
              <div className={`mt-item__icon mt-item__icon--${m.category}`}>{m.icon}</div>
              <div className="mt-item__info">
                <div className="mt-item__name">{m.name}</div>
                <div className="mt-item__count">{m.subscribers} subscribers</div>
              </div>
              <div className="mt-item__actions">
                <button className="mt-item__action" title="Remove" onClick={() => removeMeal(m.id)}>✕</button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-create">
          <input
            className="mt-create__input"
            placeholder="New meal type name…"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addMeal()}
          />
          <select className="mt-create__emoji-select" value={newEmoji} onChange={(e) => setNewEmoji(e.target.value)}>
            {EMOJI_OPTIONS.map((em) => <option key={em} value={em}>{em}</option>)}
          </select>
          <button className="mt-create__btn" onClick={addMeal}>+ Add Meal Type</button>
        </div>

        <div className="mt-report">
          <div className="mt-report__title">Subscriber distribution</div>
          <div className="mt-report__bars">
            {mealTypes.map((m) => (
              <div className="mt-report__bar" key={m.id}>
                <span className="mt-report__bar-label">{m.name}</span>
                <div className="mt-report__bar-track">
                  <div
                    className={`mt-report__bar-fill mt-report__bar-fill--${m.category}`}
                    style={{ width: `${(m.subscribers / total) * 100}%` }}
                  >
                    {m.subscribers}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ===================================================================
   3.8  PAUSE MECHANISM (midnight validation)
   =================================================================== */
function PausePanel() {
  const [now, setNow] = useState(new Date());
  const [cutoffHour, setCutoffHour] = useState(0);
  const [cutoffMinute, setCutoffMinute] = useState(0);
  const [customers, setCustomers] = useState(DEMO_CUSTOMERS.slice(0, 5));
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const isCutoffOpen = useCallback(() => {
    const cutoffTotal = cutoffHour * 60 + cutoffMinute;
    const nowTotal = now.getHours() * 60 + now.getMinutes();
    return nowTotal < cutoffTotal || cutoffTotal === 0;
  }, [cutoffHour, cutoffMinute, now]);

  const togglePause = (customerId) => {
    if (!isCutoffOpen()) {
      setToast({ type: 'pause', text: 'Cutoff time passed! Pause/resume locked for today.' });
      setTimeout(() => setToast(null), 3000);
      return;
    }
    setCustomers((prev) =>
      prev.map((c) => {
        if (c.id !== customerId) return c;
        const newStatus = c.status === 'paused' ? 'active' : 'paused';
        setToast({
          type: newStatus === 'paused' ? 'pause' : 'resume',
          text: `${c.name} has been <strong>${newStatus === 'paused' ? 'paused' : 'resumed'}</strong>.`,
        });
        setTimeout(() => setToast(null), 3000);
        return { ...c, status: newStatus };
      }),
    );
  };

  const open = isCutoffOpen();

  return (
    <div className="dashboard__panel">
      <div className="dashboard__panel-header">
        <h3 className="dashboard__panel-title">⏸️ Pause Mechanism</h3>
        <span style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>SRS 3.8</span>
      </div>
      <div className="dashboard__panel-body">
        <div className="pause-mech">
          {/* Live Clock */}
          <div className="pause-mech__clock">
            <div className="pause-mech__clock-display">{fmtTime(now)}</div>
            <div className="pause-mech__clock-info">
              <span className={`pause-mech__clock-status pause-mech__clock-status--${open ? 'open' : 'closed'}`}>
                <span style={{ width: 7, height: 7, borderRadius: '50%', background: open ? '#4ade80' : '#f87171', display: 'inline-block' }} />
                {open ? 'Pause window OPEN' : 'Pause window CLOSED'}
              </span>
              <div className="pause-mech__clock-cutoff">
                Cutoff: {String(cutoffHour).padStart(2, '0')}:{String(cutoffMinute).padStart(2, '0')} &middot; {fmtDate(now)}
              </div>
            </div>
          </div>

          {/* Config */}
          <div className="pause-mech__config">
            <span className="pause-mech__config-label">Set Cutoff Time</span>
            <input
              className="pause-mech__config-input"
              type="number"
              min="0"
              max="23"
              value={cutoffHour}
              onChange={(e) => setCutoffHour(Math.min(23, Math.max(0, +e.target.value)))}
              placeholder="HH"
            />
            <span style={{ color: 'var(--color-text-muted)' }}>:</span>
            <input
              className="pause-mech__config-input"
              type="number"
              min="0"
              max="59"
              value={cutoffMinute}
              onChange={(e) => setCutoffMinute(Math.min(59, Math.max(0, +e.target.value)))}
              placeholder="MM"
            />
          </div>

          {/* Customer demo */}
          <div className="pause-mech__demo">
            <div className="pause-mech__demo-title">Try pausing / resuming a customer</div>
            {customers.map((c) => (
              <div className="pause-mech__demo-customer" key={c.id}>
                <div className={`pause-mech__demo-avatar pause-mech__demo-avatar--${c.gender}`}>{c.avatar}</div>
                <div className="pause-mech__demo-info">
                  <div className="pause-mech__demo-name">{c.name}</div>
                  <div className="pause-mech__demo-meal">{c.meal}</div>
                </div>
                {c.status === 'paused' ? (
                  <button className="pause-mech__demo-btn pause-mech__demo-btn--resume" onClick={() => togglePause(c.id)}>Resume</button>
                ) : (
                  <button className="pause-mech__demo-btn pause-mech__demo-btn--pause" onClick={() => togglePause(c.id)}>Pause</button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div className="pause-toast" initial={{ x: 120, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 120, opacity: 0 }}>
            <span className={`pause-toast__icon pause-toast__icon--${toast.type}`}>{toast.type === 'pause' ? '⏸' : '▶️'}</span>
            <span className="pause-toast__text" dangerouslySetInnerHTML={{ __html: toast.text }} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ===================================================================
   3.9  DAILY ACTIVE CUSTOMERS
   =================================================================== */
function ActivePanel() {
  const [customers] = useState(DEMO_CUSTOMERS);
  const activeCustomers = customers.filter((c) => c.status === 'active' && c.daysLeft > 0);

  const counts = activeCustomers.reduce(
    (acc, c) => {
      acc.total++;
      const cat = catClass(c.meal);
      acc[cat] = (acc[cat] || 0) + 1;
      return acc;
    },
    { total: 0 },
  );

  return (
    <div className="dashboard__panel">
      <div className="dashboard__panel-header">
        <h3 className="dashboard__panel-title">📊 Daily Active Customers</h3>
        <div className="dashboard__panel-actions">
          <button className="dashboard__panel-btn dashboard__panel-btn--primary">Export Cooking List</button>
        </div>
      </div>
      <div className="dashboard__panel-body">
        <div className="daily-active">
          <div className="daily-active__stats">
            <div className="daily-active__stat"><div className="daily-active__stat-value daily-active__stat-value--total">{counts.total}</div><div className="daily-active__stat-label">Total Active</div></div>
            <div className="daily-active__stat"><div className="daily-active__stat-value daily-active__stat-value--veg">{counts.veg || 0}</div><div className="daily-active__stat-label">Veg</div></div>
            <div className="daily-active__stat"><div className="daily-active__stat-value daily-active__stat-value--nonveg">{counts.nonveg || 0}</div><div className="daily-active__stat-label">Non-Veg</div></div>
            <div className="daily-active__stat"><div className="daily-active__stat-value daily-active__stat-value--special">{counts.special || 0}</div><div className="daily-active__stat-label">Special / Weekly</div></div>
          </div>

          <table className="daily-active__table">
            <thead>
              <tr><th>#</th><th>Name</th><th>Meal Type</th><th>Location</th><th>Days Left</th></tr>
            </thead>
            <tbody>
              {activeCustomers.map((c, i) => (
                <tr key={c.id}>
                  <td>{i + 1}</td>
                  <td style={{ fontWeight: 600, color: 'var(--color-text)' }}>{c.name}</td>
                  <td><span className={`daily-active__table-badge daily-active__table-badge--${catClass(c.meal)}`}>{c.meal}</span></td>
                  <td>{c.location}</td>
                  <td style={{ fontWeight: 600, color: c.daysLeft <= 3 ? '#f87171' : 'var(--color-text)' }}>{c.daysLeft}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ===================================================================
   3.10  RECENT PAUSE ACTIVITY PANEL
   =================================================================== */
function PauseLogPanel() {
  const [logs, setLogs] = useState([
    { id: 1, name: 'Rahul Kumar', action: 'pause', time: '10:32 AM', date: 'Today', reason: 'Traveling' },
    { id: 2, name: 'Priya Menon', action: 'pause', time: '09:45 AM', date: 'Today', reason: 'Fasting' },
    { id: 3, name: 'Arjun Nair', action: 'resume', time: 'Yesterday', date: '11:15 PM', reason: '' },
    { id: 4, name: 'Sneha Thomas', action: 'pause', time: '08:20 AM', date: '2 days ago', reason: 'Out of town' },
    { id: 5, name: 'Vishnu Dev', action: 'resume', time: '07:00 PM', date: '2 days ago', reason: '' },
    { id: 6, name: 'Divya Raj', action: 'pause', time: '11:58 PM', date: '3 days ago', reason: 'Medical' },
  ]);

  const refresh = () => {
    const names = ['Ananya S', 'Karthik R', 'Lakshmi B', 'Suresh M', 'Revathi P'];
    const reasons = ['Traveling', 'Fasting', 'Medical', 'Personal', 'Festival'];
    const action = Math.random() > 0.5 ? 'pause' : 'resume';
    const newLog = {
      id: Date.now(),
      name: names[Math.floor(Math.random() * names.length)],
      action,
      time: fmtTime(new Date()),
      date: 'Just now',
      reason: action === 'pause' ? reasons[Math.floor(Math.random() * reasons.length)] : '',
    };
    setLogs((prev) => [newLog, ...prev].slice(0, 12));
  };

  return (
    <div className="dashboard__panel">
      <div className="dashboard__panel-header">
        <h3 className="dashboard__panel-title">📋 Recent Pause Activity</h3>
        <div className="dashboard__panel-actions">
          <button className="dashboard__panel-btn dashboard__panel-btn--primary" onClick={refresh}>⟳ Refresh</button>
        </div>
      </div>
      <div className="dashboard__panel-body">
        <div className="pause-log">
          <AnimatePresence initial={false}>
            {logs.map((l) => (
              <motion.div
                key={l.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="pause-log__item"
              >
                <span className={`pause-log__dot pause-log__dot--${l.action}`} />
                <div className="pause-log__info">
                  <div className="pause-log__name">{l.name}</div>
                  <div className="pause-log__action">
                    {l.action === 'pause' ? `Paused — ${l.reason}` : 'Resumed subscription'}
                  </div>
                </div>
                <div className="pause-log__time">{l.date} &middot; {l.time}</div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/* ===================================================================
   3.11  SUBSCRIPTION SORTING
   =================================================================== */
function SortingPanel() {
  const [sortBy, setSortBy] = useState('severity');
  const [filterStatus, setFilterStatus] = useState('all');

  const subsData = DEMO_CUSTOMERS.map((c) => {
    let severity = 'active';
    if (c.daysLeft === 0) severity = 'expired';
    else if (c.status === 'paused') severity = 'paused';
    else if (c.daysLeft <= 2) severity = 'expiring';
    else if (c.daysLeft <= 5) severity = 'warning';
    return { ...c, severity };
  });

  const SEVERITY_ORDER = { expired: 0, expiring: 1, warning: 2, paused: 3, active: 4 };

  const sorted = [...subsData]
    .filter((s) => filterStatus === 'all' || s.severity === filterStatus)
    .sort((a, b) => {
      if (sortBy === 'severity') return SEVERITY_ORDER[a.severity] - SEVERITY_ORDER[b.severity];
      if (sortBy === 'days') return a.daysLeft - b.daysLeft;
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'location') return a.location.localeCompare(b.location);
      return 0;
    });

  const SORT_OPTIONS = [
    { id: 'severity', label: 'By Severity' },
    { id: 'days', label: 'By Days Left' },
    { id: 'name', label: 'By Name' },
    { id: 'location', label: 'By Location' },
  ];

  const FILTER_OPTIONS = [
    { id: 'all', label: 'All' },
    { id: 'expiring', label: 'Expiring' },
    { id: 'warning', label: 'Warning' },
    { id: 'paused', label: 'Paused' },
    { id: 'active', label: 'Active' },
    { id: 'expired', label: 'Expired' },
  ];

  return (
    <div className="dashboard__panel">
      <div className="dashboard__panel-header">
        <h3 className="dashboard__panel-title">🔃 Subscription Sorting</h3>
        <span style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>SRS 3.11</span>
      </div>
      <div className="dashboard__panel-body">
        <div className="sub-sort">
          {/* Sort */}
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
            <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--color-text-muted)' }}>Sort:</span>
            <div className="sub-sort__filters">
              {SORT_OPTIONS.map((o) => (
                <button key={o.id} className={`sub-sort__filter${sortBy === o.id ? ' sub-sort__filter--active' : ''}`} onClick={() => setSortBy(o.id)}>{o.label}</button>
              ))}
            </div>
          </div>

          {/* Filter */}
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
            <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--color-text-muted)' }}>Filter:</span>
            <div className="sub-sort__filters">
              {FILTER_OPTIONS.map((o) => (
                <button key={o.id} className={`sub-sort__filter${filterStatus === o.id ? ' sub-sort__filter--active' : ''}`} onClick={() => setFilterStatus(o.id)}>{o.label}</button>
              ))}
            </div>
          </div>

          {/* List */}
          <div className="sub-sort__list">
            <AnimatePresence>
              {sorted.map((s) => (
                <motion.div
                  key={s.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={`sub-sort__item sub-sort__item--${s.severity}`}
                >
                  <span className={`sub-sort__badge sub-sort__badge--${s.severity}`}>{s.severity}</span>
                  <span className="sub-sort__name">{s.name}</span>
                  <div className="sub-sort__meta">
                    <span>{s.meal}</span>
                    <span>{s.location}</span>
                    <span className="sub-sort__days">{s.daysLeft}d left</span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {sorted.length === 0 && (
              <div style={{ textAlign: 'center', padding: 40, color: 'var(--color-text-muted)' }}>No subscriptions match filter.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
