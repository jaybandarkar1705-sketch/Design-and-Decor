import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { GalleryWall } from './components/GalleryWall';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { FeaturedProjects } from './components/FeaturedProjects';
import { ProcessSection } from './components/ProcessSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { GALLERY_WALL_ITEMS } from './data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  useEffect(() => {
    const handleLoad = () => {
      ScrollTrigger.refresh();
    };

    window.addEventListener('load', handleLoad);
    return () => {
      window.removeEventListener('load', handleLoad);
    };
  }, []);

  return (
    <>
      <a href="#main-content" className="sr-only">
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <GalleryWall items={GALLERY_WALL_ITEMS} />
        <AboutSection />
        <ServicesSection />
        <FeaturedProjects />
        <ProcessSection />
        <WhyChooseSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}

export default App;
