
import React, { useState, useEffect, useRef } from "react";
// Removed Card import as it's no longer used
import { Lightbulb, Users, Rocket, Award } from "lucide-react";

const translations = {
  en: {
    heading: "Designing with purpose, creating with passion",
    para1: "Hi, I'm Blanca, a recently graduated Industrial Design Engineer with great creativity and eagerness to learn new things. My journey through engineering and design has equipped me with a comprehensive understanding of product development, from concept to prototype.",
    para2: "I believe great design is the perfect balance between aesthetics and functionality. My approach combines technical knowledge with creative problem-solving, always keeping the user at the center of every decision.",
    para3: "My experience includes an Erasmus exchange at L'École de design Nantes Atlantique, workshops on innovative gastronomic experiences and circular design, and collaboration with organizations like YUDesign and Linxens.",
    principlesTitle: "My Design Principles",
    principles: [
      {
        title: "User-Centric",
        description: "Every design decision starts with understanding user needs and creating intuitive experiences"
      },
      {
        title: "Collaborative",
        description: "Great design happens when diverse perspectives come together to solve problems"
      },
      {
        title: "Iterative",
        description: "Continuous improvement through prototyping, testing, learning, and refinement"
      },
      {
        title: "Technical Excellence",
        description: "Combining aesthetic vision with engineering precision in every project"
      }
    ]
  },
  es: {
    heading: "Diseñando con propósito, creando con pasión",
    para1: "Hola, soy Blanca, una recién graduada en Ingeniería de Diseño Industrial con gran creatividad y afán por aprender cosas nuevas. Mi recorrido por la ingeniería y el diseño me ha proporcionado una comprensión integral del desarrollo de producto, desde el concepto hasta el prototipo.",
    para2: "Creo que el gran diseño es el equilibrio perfecto entre estética y funcionalidad. Mi enfoque combina conocimiento técnico con resolución creativa de problemas, manteniendo siempre al usuario en el centro de cada decisión.",
    para3: "Mi experiencia incluye un intercambio Erasmus en L'École de design Nantes Atlantique, workshops sobre experiencias gastronómicas innovadoras y diseño circular, y colaboración con organizaciones como YUDesign y Linxens.",
    principlesTitle: "Mis Principios de Diseño",
    principles: [
      {
        title: "Centrado en el Usuario",
        description: "Cada decisión de diseño comienza entendiendo las necesidades del usuario y creando experiencias intuitivas"
      },
      {
        title: "Collaborative",
        description: "El gran diseño ocurre cuando diversas perspectivas se unen para resolver problemas"
      },
      {
        title: "Iterativo",
        description: "Mejora continua a través de prototipado, pruebas, aprendizaje y refinamiento"
      },
      {
        title: "Excelencia Técnica",
        description: "Combinando visión estética con precisión de ingeniería en cada proyecto"
      }
    ]
  }
};

const principleIcons = [Lightbulb, Users, Rocket, Award];

export default function AboutSection({ language = "en" }) {
  const [isVisible, setIsVisible] = useState(false);
  const [principlesVisible, setPrinciplesVisible] = useState(false);
  const sectionRef = useRef(null);
  const principlesRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    const principlesObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPrinciplesVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    
    if (principlesRef.current) {
      principlesObserver.observe(principlesRef.current);
    }

    return () => {
      observer.disconnect();
      principlesObserver.disconnect();
    };
  }, []);

  const t = translations[language];

