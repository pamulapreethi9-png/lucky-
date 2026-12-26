import { useEffect, useState } from 'react';
import { ScrollTrigger, initScroll } from './lib/motion';
import { Preloader } from './components/Preloader';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { Story } from './components/Story';
import { Dishes } from './components/Dishes';
import { Menu } from './components/Menu';
import { Offers } from './components/Offers';
import { Gallery } from './components/Gallery';
import { Experience } from './components/Experience';
import { Reviews } from './components/Reviews';
import { Reserve } from './components/Reserve';
import { Cta, Footer } from './components/Footer';
import { Cart } from './components/Cart';

initScroll();

export default function App() {
  const [go, setGo] = useState(false);

  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener('load', refresh);
    // photos keep their own shape, so re-measure scroll positions as they arrive
    let t = 0;
    const onImage = () => { clearTimeout(t); t = window.setTimeout(refresh, 200); };
    document.addEventListener('load', onImage, true);
    return () => { window.removeEventListener('load', refresh); document.removeEventListener('load', onImage, true); clearTimeout(t); };
  }, []);

  return (
    <>
      <a className="skip" href="#story">Skip to content</a>
      <Preloader onDone={() => setGo(true)} />
      <Nav />
      <main>
        <Hero go={go} />
        <Story />
        <Dishes />
        <Menu />
        <Offers />
        <Gallery />
        <Experience />
        <Reviews />
        <Reserve />
        <Cta />
      </main>
      <Footer />
      <Cart />
    </>
  );
}
