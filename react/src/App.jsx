import Nav from './components/sections/Nav.jsx';
import Hero from './components/sections/Hero.jsx';
import About from './components/sections/About.jsx';
import Skills from './components/sections/Skills.jsx';
import Experience from './components/sections/Experience.jsx';
import Projects from './components/sections/Projects.jsx';
import Background from './components/sections/Background.jsx';
import Contact from './components/sections/Contact.jsx';
import Footer from './components/sections/Footer.jsx';
import { projects } from './data/site.js';

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        {/* projects.show: false in data/site.json hides this section */}
        {projects.show !== false && <Projects />}
        <Background />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
