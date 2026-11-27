import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Architecture from './components/Architecture';
import Skills from './components/Skills';
import { Contact, Footer } from './components/Contact';
import RecruiterMode from './components/RecruiterMode';
import PhonePreview from './components/PhonePreview';

export default function App() {
  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-accent-400 focus:px-4 focus:py-2 focus:text-ink-950">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Architecture />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <RecruiterMode />
      <PhonePreview />
    </>
  );
}
