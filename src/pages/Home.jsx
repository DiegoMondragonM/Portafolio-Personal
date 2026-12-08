import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import About from '../components/About.jsx';
import Hero from '../components/Hero.jsx';
import Experience from '../components/Experience.jsx';
import Projects from '../components/Projects.jsx';
import Skills from '../components/Skills.jsx';

function Home() {
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);

  return (
    <>
      <Hero />
      <Projects />
      <Experience />
      <Skills />
      <About />
    </>
  );
}

export default Home;
