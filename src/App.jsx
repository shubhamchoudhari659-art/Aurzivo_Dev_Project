import {useEffect, useRef} from 'react';
import {AnimatePresence, MotionConfig, motion} from 'framer-motion';
import {Route, Routes, useLocation} from 'react-router-dom';
import ChatWidget from './components/ChatWidget.jsx';
import Footer from './components/Footer.jsx';
import GoogleAnalytics from './components/GoogleAnalytics.jsx';
import Header from './components/Header.jsx';
import WhatsAppButton from './components/WhatsAppButton.jsx';
import {isComingSoonEnabled} from './data/comingSoon.js';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import ComingSoon from './pages/ComingSoon.jsx';
import Digital from './pages/Digital.jsx';
import Energy from './pages/Energy.jsx';
import Home from './pages/Home.jsx';
import InsightArticle from './pages/InsightArticle.jsx';
import Insights from './pages/Insights.jsx';
import NotFound from './pages/NotFound.jsx';
import Portfolio from './pages/Portfolio.jsx';
import GymDemo from './pages/demos/GymDemo.jsx';
import RealEstateDemo from './pages/demos/RealEstateDemo.jsx';
import EcommerceDemo from './pages/demos/EcommerceDemo.jsx';
import RestaurantDemo from './pages/demos/RestaurantDemo.jsx';
import HealthcareDemo from './pages/demos/HealthcareDemo.jsx';
import EducationDemo from './pages/demos/EducationDemo.jsx';
import DigitalServiceDemo from './pages/demos/DigitalServiceDemo.jsx';

function ScrollToRouteTarget() {
  const {pathname, hash} = useLocation();
  const previousPathname = useRef(pathname);

  useEffect(() => {
    const routeChanged = previousPathname.current !== pathname;
    previousPathname.current = pathname;

    if (!hash) {
      window.scrollTo({top: 0, left: 0, behavior: 'instant'});
      return undefined;
    }

    if (routeChanged) {
      window.scrollTo({top: 0, left: 0, behavior: 'instant'});
    }

    let attempts = 0;
    let frame;
    function scrollToHash() {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView();
        return;
      }

      attempts += 1;
      if (attempts < 120) frame = requestAnimationFrame(scrollToHash);
    }

    frame = requestAnimationFrame(scrollToHash);
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash]);

  return null;
}

export default function App() {
  const location = useLocation();
  const isComingSoonHome = isComingSoonEnabled(import.meta.env.VITE_COMING_SOON) && location.pathname === '/';

  return (
    <MotionConfig reducedMotion="user">
      <>
        <GoogleAnalytics />
        {isComingSoonHome ? (
          <ComingSoon />
        ) : (
          <>
            <Header />
            <ScrollToRouteTarget />
            <AnimatePresence mode="wait">
              <motion.div
                key={location.pathname}
                initial={{opacity: 0, y: 8}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, y: -6}}
                transition={{duration: 0.18}}
              >
                <Routes location={location}>
                  <Route path="/" element={<Home />} />
                  <Route path="/digital" element={<Digital />} />
                  <Route path="/energy" element={<Energy />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/work" element={<Portfolio />} />
                  <Route path="/insights" element={<Insights />} />
                  <Route path="/insights/:slug" element={<InsightArticle />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/demos/gym" element={<GymDemo />} />
                  <Route path="/demos/real-estate" element={<RealEstateDemo />} />
                  <Route path="/demos/ecommerce" element={<EcommerceDemo />} />
                  <Route path="/demos/restaurant" element={<RestaurantDemo />} />
                  <Route path="/demos/healthcare" element={<HealthcareDemo />} />
                  <Route path="/demos/education" element={<EducationDemo />} />
                  <Route path="/demos/digital/:serviceId" element={<DigitalServiceDemo />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </motion.div>
            </AnimatePresence>
            <Footer />
            <ChatWidget />
          </>
        )}
        <WhatsAppButton />
      </>
    </MotionConfig>
  );
}
