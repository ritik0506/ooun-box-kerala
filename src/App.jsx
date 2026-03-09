import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Marquee from './components/Marquee/Marquee';
import About from './components/About/About';
import KeralaCuisine from './components/KeralaCuisine/KeralaCuisine';
import MealBooking from './components/MealBooking/MealBooking';
import Dashboard from './components/Dashboard/Dashboard';
import Roadmap from './components/Roadmap/Roadmap';
import Footer from './components/Footer/Footer';
import CursorFollower from './components/CursorFollower/CursorFollower';
import './App.css';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(lenis.raf);
    };
  }, []);

  return (
    <div className="app">
      <div className="app__noise" />
      <CursorFollower />
      <Navbar />
      <Hero />
      <Marquee />
      <About />
      <KeralaCuisine />
      <MealBooking />
      <Dashboard />
      <Roadmap />
      <Footer />
    </div>
  );
}

export default App;
