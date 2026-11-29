import { useState, useEffect } from 'react';
import { content } from './data/content';
import { Language } from './types';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Location from './components/Location';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { Reveal } from './components/Reveal';
import WhatsAppButton from './components/WhatsAppButton';

const sectionByPath: Record<string, string> = {
  about: 'about',
  contact: 'contact',
  hizmetler: 'services',
  iletisim: 'contact',
  konum: 'location',
  location: 'location',
  services: 'services',
};

function App() {
  const [language, setLanguage] = useState<Language>(() => {
    const requestedLanguage = new URLSearchParams(window.location.search).get('lang');
    if (requestedLanguage === 'en' || requestedLanguage === 'tr') {
      return requestedLanguage;
    }

    return window.location.pathname.split('/')[1] === 'tr' ? 'tr' : 'en';
  });
  const currentContent = content[language];

  useEffect(() => {
    const [, firstSegment, secondSegment] = window.location.pathname.split('/');
    const sectionPath = firstSegment === 'tr' ? secondSegment : firstSegment;
    const sectionId = window.location.hash.slice(1) || sectionByPath[sectionPath];
    if (!sectionId) return;

    const frame = window.requestAnimationFrame(() => {
      document.getElementById(sectionId)?.scrollIntoView();
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = language === 'en'
      ? 'OZDEMIR Law Office | Legal Services in Kusadasi'
      : 'ÖZDEMİR Hukuk Bürosu | Kuşadası Hukuk Hizmetleri';
  }, [language]);

  return (
    <div className="min-h-screen">
      <Navbar
        content={currentContent}
        language={language}
        setLanguage={setLanguage}
      />
      <Hero content={currentContent} />

      <Reveal width="100%">
        <About content={currentContent} />
      </Reveal>

      <Reveal width="100%">
        <Services content={currentContent} />
      </Reveal>

      <Reveal width="100%">
        <Location content={currentContent} />
      </Reveal>

      <Reveal width="100%">
        <Contact content={currentContent} />
      </Reveal>

      <Footer content={currentContent} />
      <WhatsAppButton content={currentContent} />
    </div>
  );
}

export default App;