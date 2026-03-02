import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Header } from './components/Header/Header';
import { Footer } from './components/Footer/Footer';
import { LandingPage } from './pages/LandingPage/LandingPage';
import { CollectionPage } from './pages/CollectionPage/CollectionPage';
import { ProductPage } from './pages/ProductPage/ProductPage';
import { PageTransition } from './components/PageTransition/PageTransition';

function App() {
  const location = useLocation();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />
      <main style={{ flex: 1 }}>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageTransition><LandingPage /></PageTransition>} />
            <Route path="/collection" element={<PageTransition><CollectionPage /></PageTransition>} />
            <Route path="/product/:id" element={<PageTransition><ProductPage /></PageTransition>} />
            <Route path="*" element={<PageTransition><div style={{ padding: '20vh 0', textAlign: 'center' }}><h2>Page Not Found</h2></div></PageTransition>} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}

export default App;
