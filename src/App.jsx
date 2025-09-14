import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';

// Layout Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Main Page Sections
import Hero from './components/Hero';
import Events from './components/Events';
import Schedule from './components/Schedule';
import Sponsors from './components/Sponsors';
import AboutUsCoer from './components/AboutusCoer';

// Page Components
import TeamPage from '/src/components/TeamPage.jsx';
import GalleryPage from '/src/components/GalleryPage.jsx';
import GuidelinePage from '/src/components/GuidelinePage.jsx';
import AboutManthanPage from '/src/components/AboutManthanPage.jsx';
import AboutDishaPage from '/src/components/AboutDishaPage.jsx';


export default function App() {
  const location = useLocation();

  // This effect handles smooth scrolling to a hash section whenever the URL changes.
  useEffect(() => {
    if (location.hash) {
      const el = document.getElementById(location.hash.slice(1));
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [location]); // Re-run this effect whenever the location (URL) changes

  return (
    <div className="bg-radial bg-[length:1200px_1200px] bg-no-repeat bg-center">
      <Navbar />
      <Routes>
        <Route path="/"
          element={
            <main>
              <section id="home">
                <Hero />
              </section>
              <section id="events">
                <Events />
              </section>
              <section id="schedule">
                <Schedule />
              </section>
              <section id="sponsors">
                <Sponsors />
              </section>
            </main>
          }
        />
        <Route path="/about/manthan" element={<AboutManthanPage />} />
        <Route path="/about/disha" element={<AboutDishaPage />} />
        <Route path="/about/coer" element={<AboutUsCoer />} />
        <Route path="/team" element={<TeamPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/guidelines/:eventId" element={<GuidelinePage />} />
      </Routes>
      <Footer />
    </div>
  );
}

