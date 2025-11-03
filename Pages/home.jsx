import React, { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";
import ProjectShowcase from "../components/portfolio/ProjectShowcase";
import SkillsSection from "../components/portfolio/SkillsSection";
import AboutSection from "../components/portfolio/AboutSection";
import ContactSection from "../components/portfolio/ContactSection";
import Navigation from "../components/portfolio/Navigation";

const translations = {
  en: {
    viewWork: "View My Work",
    getInTouch: "Get In Touch",
    footer: "© 2025 Blanca Sevilla Van Iseghem. Industrial Design Portfolio.",
    intro: "Hi, I'm Blanca, graduated in Industrial Design Engineering.",
    introDetail: "Specialized in 3D Modeling, Prototyping, CMF, and Product Development with expertise in SolidWorks, Keyshot, and comprehensive design processes."
  },
  es: {
    viewWork: "Ver Mi Trabajo",
    getInTouch: "Contactar",
    footer: "© 2025 Blanca Sevilla Van Iseghem. Portfolio de Diseño Industrial.",
    intro: "Hola, soy Blanca, graduada en Ingeniería de Diseño Industrial.",
    introDetail: "Especializada en Modelado 3D, Prototipado, CMF y Desarrollo de Producto con experiencia en SolidWorks, Keyshot y procesos de diseño integrales."
  }
};

export default function Home() {
  const [scrollY, setScrollY] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });
  const [mouseVelocity, setMouseVelocity] = useState(0);
  const lastMousePos = useRef({ x: 50, y: 50, time: Date.now() });
  
  const [floatingShapes, setFloatingShapes] = useState([
    { id: 1, x: 10, y: 15, size: 200, speed: 0.02 },
    { id: 2, x: 85, y: 25, size: 150, speed: 0.015 },
    { id: 3, x: 15, y: 75, size: 180, speed: 0.018 },
    { id: 4, x: 80, y: 80, size: 160, speed: 0.025 }
  ]);
  
  const detectLanguage = () => {
    const browserLanguage = navigator.language || navigator.userLanguage;
    return browserLanguage.toLowerCase().startsWith('es') ? 'es' : 'en';
  };
  
  const [language, setLanguage] = useState(detectLanguage());

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      
      const now = Date.now();
      const timeDiff = now - lastMousePos.current.time;
      const distance = Math.sqrt(
        Math.pow(x - lastMousePos.current.x, 2) + 
        Math.pow(y - lastMousePos.current.y, 2)
      );
      const velocity = distance / (timeDiff || 1);
      
      setMouseVelocity(velocity);
      setMousePosition({ x, y });
      lastMousePos.current = { x, y, time: now };
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Animate floating shapes
  useEffect(() => {
    const interval = setInterval(() => {
      setFloatingShapes(prev => prev.map(shape => ({
        ...shape,
        x: (shape.x + shape.speed + 100) % 100,
        y: (shape.y + shape.speed * 0.7 + 100) % 100
      })));
    }, 50);
    
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const t = translations[language];

  // Calculate letter sway based on mouse position and velocity
  const getLetterTransform = (index, totalLetters, word) => {
    const centerX = 50;
    const centerY = 50;
    const distanceFromCenter = Math.sqrt(
      Math.pow(mousePosition.x - centerX, 2) + 
      Math.pow(mousePosition.y - centerY, 2)
    );
    
    const swayAmount = Math.min(mouseVelocity * 3, 15);
    const angle = Math.atan2(mousePosition.y - centerY, mousePosition.x - centerX);
    
    const offsetX = Math.sin((index / totalLetters) * Math.PI) * swayAmount * Math.cos(angle);
    const offsetY = Math.cos((index / totalLetters) * Math.PI) * swayAmount * Math.sin(angle);
    const rotation = (mousePosition.x - centerX) * 0.05 * (index - totalLetters / 2) / totalLetters;
    
    return {
      transform: `translate(${offsetX}px, ${offsetY}px) rotate(${rotation}deg)`,
      transition: `transform ${0.3 + (index * 0.02)}s cubic-bezier(0.34, 1.56, 0.64, 1)`
    };
  };

  const blancaLetters = "BLANCA".split("");
  const sevillaLetters = "SEVILLA".split("");

  return (
    <div className="bg-white min-h-screen">
      <Navigation language={language} setLanguage={setLanguage} />
      
      {/* Hero Section - Interactive */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 py-20">
        {/* Background Logo - Very Light */}
        <div 
          className="absolute inset-0 flex items-center justify-center opacity-[0.02] pointer-events-none"
          style={{
            transform: `translate(${(mousePosition.x - 50) * 0.3}px, ${(mousePosition.y - 50) * 0.3}px) scale(2)`
          }}
        >
          <img 
            src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6907afa6b75fc9802d70328e/b0d95210c_LOGO.png"
            alt="Background logo"
            className="w-full h-full object-contain"
          />
        </div>

        {/* Floating Shapes */}
        {floatingShapes.map((shape) => (
          <div
            key={shape.id}
            className="absolute rounded-full border border-black/5 pointer-events-none transition-all duration-1000 ease-out"
            style={{
              left: `${shape.x}%`,
              top: `${shape.y}%`,
              width: `${shape.size}px`,
              height: `${shape.size}px`,
              transform: `translate(-50%, -50%) translate(${(mousePosition.x - shape.x) * 0.3}px, ${(mousePosition.y - shape.y) * 0.3}px)`
            }}
          />
        ))}

        {/* Main Name - Giant Typography with Hanging Animation */}
        <div className="relative z-10 text-center">
          <h1 className="text-[15vw] md:text-[12vw] font-bold leading-none tracking-tighter mb-4">
            {blancaLetters.map((letter, index) => (
              <span
                key={`blanca-${index}`}
                className="inline-block"
                style={getLetterTransform(index, blancaLetters.length, 'blanca')}
              >
                {letter}
              </span>
            ))}
          </h1>
          <h1 className="text-[15vw] md:text-[12vw] font-bold leading-none tracking-tighter">
            {sevillaLetters.map((letter, index) => (
              <span
                key={`sevilla-${index}`}
                className="inline-block"
                style={getLetterTransform(index, sevillaLetters.length, 'sevilla')}
              >
                {letter}
              </span>
            ))}
          </h1>
        </div>

        {/* Scroll indicator */}
        <button 
          onClick={() => scrollToSection('intro')}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full border border-black/20 flex items-center justify-center hover:bg-black hover:text-white transition-all duration-300"
          style={{ opacity: Math.max(0, 1 - scrollY / 300) }}
        >
          <ArrowDown className="w-5 h-5" />
        </button>
      </section>

      {/* Intro Section */}
      <section id="intro" className="py-20 md:py-32 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
            <div>
              <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
                {t.intro}
              </h2>
            </div>
            <div>
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-8">
                {t.introDetail}
              </p>
              <div className="flex gap-4">
                <Button 
                  onClick={() => scrollToSection('projects')}
                  className="bg-black hover:bg-black/90 text-white px-8 py-6 rounded-full"
                >
                  {t.viewWork}
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => scrollToSection('contact')}
                  className="border-black text-black hover:bg-black hover:text-white px-8 py-6 rounded-full"
                >
                  {t.getInTouch}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 md:py-32 px-6 bg-neutral-50">
        <ProjectShowcase language={language} />
      </section>

      {/* About Section */}
      <section id="about" className="py-20 md:py-32 px-6 bg-white">
        <AboutSection language={language} />
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 md:py-32 px-6 bg-neutral-50">
        <SkillsSection language={language} />
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 md:py-32 px-6 bg-black text-white">
        <ContactSection language={language} />
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 bg-black text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-400">{t.footer}</p>
          <div className="flex gap-6">
            <a href="https://linkedin.com/in/blanca-sevilla" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors text-sm">
              LinkedIn
            </a>
            <a href="mailto:blancasevillavi@gmail.com" className="text-gray-400 hover:text-white transition-colors text-sm">
              Email
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}