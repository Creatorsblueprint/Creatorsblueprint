import { lazy, Suspense, useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Home from './Home/Home.jsx';
import Footer from './Footer/Footer.jsx';
import Nav from './Nav/Nav.jsx';
import useSeo from './useSeo.js';

// Pages other than the homepage load on demand, so the homepage ships less JavaScript.
// Pre-rendered pages keep their server HTML on screen while their chunk loads.
const Waitlist = lazy(() => import('./Waitlist/Waitlist.jsx'));
const Privacy = lazy(() => import('./Privacy/Privacy.jsx'));
const Terms = lazy(() => import('./Terms/Terms.jsx'));
const Event = lazy(() => import('./Event/Event.jsx'));

// Admin-only screens (QR scanner etc.) load on demand, keeping them out of the public bundle.
const AdminLogin = lazy(() => import('./Event/admin/loginForm/login.jsx'));
const Checkin = lazy(() => import('./Event/admin/Checkin/Checkin.jsx'));

function App() {

  const [navActive, setNavActive] = useState(true);
  const location = useLocation();
  useSeo();

  useEffect(() => {
    if (location.pathname === '/pricing') {
      setTimeout(() => {
        document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
      return;
    }
    // If we have a hash in the URL, don't scroll to top, let the anchor work
    if (!location.hash && location.pathname !== '/proof') {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.hash]);


  const isWaitlist = location.pathname.startsWith('/waitlist');
  const isEvent = location.pathname.startsWith('/event') || location.pathname.startsWith('/events');
  const isAdmin = location.pathname.includes('/admin');

  return (
    <MotionConfig reducedMotion="user">
      {!isWaitlist && !isAdmin && navActive && (
        <Nav />
      )}


      <div className="content">
        <Suspense fallback={null}>
        <Routes>
          {/* Main SaaS Landing Page */}
          <Route path="/" element={<Home setNavActive={setNavActive} />} />

          {/* Arabic homepage */}
          <Route path="/ar" element={<Home setNavActive={setNavActive} />} />

          {/* Pricing route */}
          <Route path="/pricing" element={<Home setNavActive={setNavActive} />} />

          {/* Proof page route */}
          <Route path="/proof" element={<Home setNavActive={setNavActive} />} />

          {/* Legacy Waitlist */}
          <Route path="/waitlist" element={<Waitlist />} />

          {/* Flow & Fortune Event Route */}
          <Route path="/event" element={<Event />} />
          <Route path="/events" element={<Event />} />

          {/* Admin Login Routes */}
          <Route path="/admin" element={<AdminLogin />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/event/admin" element={<AdminLogin />} />
          <Route path="/event/admin/login" element={<AdminLogin />} />

          {/* Admin Checkin / Scanner Routes */}
          <Route path="/admin/checkin" element={<Checkin />} />
          <Route path="/admin/Checkin" element={<Checkin />} />
          <Route path="/event/admin/checkin" element={<Checkin />} />
          <Route path="/event/admin/Checkin" element={<Checkin />} />


          {/* Legal routes */}
          <Route path="/legal/privacy" element={<Privacy />} />
          <Route path="/legal/terms" element={<Terms />} />

          {/* Redirect all other obsolete routes to Home */}
          <Route path="*" element={<Home setNavActive={setNavActive} />} />
        </Routes>
        </Suspense>
      </div>

      {!isWaitlist && !isAdmin && (
        <Footer />
      )}
    </MotionConfig>
  );
}

export default App;
