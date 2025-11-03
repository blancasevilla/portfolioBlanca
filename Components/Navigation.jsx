import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

const translations = {
  en: {
    projects: "Work",
    about: "About",
    skills: "Skills",
    contact: "Contact",
    name: "Blanca Sevilla"
  },
  es: {
    projects: "Trabajo",
    about: "Acerca de",
    skills: "Habilidades",
    contact: "Contacto",
    name: "Blanca Sevilla"
  }
};

export default function Navigation({ language, setLanguage }) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "es" : "en");
  };

  const t = translations[language];

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-white/80 backdrop-blur-xl border-b border-black/5' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="flex items-center justify-between">
          {/* Logo/Name */}
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-base font-bold tracking-tight hover:opacity-70 transition-opacity"
          >
            {t.name}
          </button>

          {/* Center Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => scrollToSection('projects')}
              className="text-sm font-medium text-gray-900 hover:text-gray-600 transition-colors"
            >
              {t.projects}
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className="text-sm font-medium text-gray-900 hover:text-gray-600 transition-colors"
            >
              {t.about}
            </button>
            <button 
              onClick={() => scrollToSection('skills')}
              className="text-sm font-medium text-gray-900 hover:text-gray-600 transition-colors"
            >
              {t.skills}
            </button>
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-4">
            <button
              onClick={toggleLanguage}
              className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
            >
              {language === 'en' ? 'ES' : 'EN'}
            </button>
            <Button
              onClick={() => scrollToSection('contact')}
              className="bg-black hover:bg-gray-800 text-white px-6 py-2 rounded-full text-sm"
            >
              {t.contact}
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}