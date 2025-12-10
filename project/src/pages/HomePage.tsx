import Hero from '../components/Hero';
import Welcome from '../components/Welcome';
import Services from '../components/Services';
import Packages from '../components/Packages';
import About from '../components/About';
import Gallery from '../components/Gallery';
import Team from '../components/Team';
import Contact from '../components/Contact';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Welcome />
      <Services />
      <Packages />
      <About />
      <Gallery />
      <Team />
      <Contact />
    </>
  );
}