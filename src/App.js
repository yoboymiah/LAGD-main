import React, { useEffect } from 'react';
import AOS from 'aos';
import "aos/dist/aos.css";
import './index.css';
import {
  BrowserRouter as Router,
  Routes,
  Route
} from 'react-router-dom';

// All pages & components
import Home from './pages/Home';
import Contact from './pages/Contact';
import CompanyTeam from './components/CompanyTeam'; 
import MissionComponent from './components/MissionComponent'; 
import VisionComponent from './components/VisionComponent'; 

import { useDocTitle } from './components/CustomHook';
import ScrollToTop from './components/ScrollToTop';

function App() {
  useEffect(() => {
    const aos_init = () => {
      AOS.init({
        once: true,
        duration: 1000,
        easing: 'ease-out-cubic',
      });
    }

    window.addEventListener('load', () => {
      aos_init();
    });
  }, []);

  useDocTitle("MLD | Molad e Konsult - Bespoke Web and Mobile Applications");

  return (
    <>
      <Router>
        <ScrollToTop>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/team" element={<CompanyTeam />} />
            <Route path="/mission" element={<MissionComponent />} />
            <Route path="/vision" element={<VisionComponent />} />
          </Routes>
        </ScrollToTop>
      </Router>
    </>
  );
}

export default App;