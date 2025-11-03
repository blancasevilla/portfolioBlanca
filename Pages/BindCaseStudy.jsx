import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Target, Users, Lightbulb, Palette, Box, CheckCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";

const translations = {
  en: {
    backToWork: "Back to Work",
    overview: "Project Overview",
    problem: "Problem Statement",
    research: "User Research & Analysis",
    process: "Design Process",
    solutions: "Solutions & Features",
    prototypes: "Final Prototypes",
    results: "Results & Learnings",
    projectInfo: {
      duration: "6 months",
      role: "Individual Project",
      tools: "SolidWorks, Keyshot, Laser Cutting"
    },
    sections: {
      overview: "Bind is a puzzle board game designed for visually impaired children, consisting of a magnetic circuit formed by joining 3D textured pieces. The game allows children to trace paths with their fingers, developing spatial awareness and problem-solving skills through tactile exploration.",
      problem: "Children with visual disabilities have limited options for engaging board games that develop spatial reasoning and tactile skills. Traditional puzzle games rely heavily on visual cues, excluding this important demographic from enriching play experiences.",
      research: [
        "Studied tactile learning methods for visually impaired children",
        "Analyzed existing games and their accessibility limitations",
        "Explored 3D texture applications and magnetic connection systems",
        "Researched origami-inspired folding patterns for packaging"
      ],
      processSteps: [
        {
          title: "Moodboard & Inspiration",
          desc: "Explored tactile textures, 3D surfaces, origami patterns, and modular puzzle concepts to create an engaging sensory experience"
        },
        {
          title: "Sketching & Ideation",
          desc: "Generated multiple concepts for piece shapes, connection methods, and board layouts that would be intuitive through touch"
        },
        {
          title: "3D Modeling",
          desc: "Created detailed models in SolidWorks with precise rail heights and magnetic placement for seamless connections"
        },
        {
          title: "Prototyping",
          desc: "Laser-cut MDF pieces with layered construction, created custom foam mat with magnetic attachment system"
        }
      ],
      solutions: [
        {
          title: "6 Unique Piece Types",
          desc: "Each piece features distinct 3D rail patterns that connect to form paths. Pieces include straight, curved, T-junction, and circular elements for endless combinations."
        },
        {
          title: "Magnetic Play Mat",
          desc: "Orange leather surface with embedded magnets keeps pieces in place. Four-layer construction: leather exterior, foam for comfort, rigid cardboard base, and black fabric interior protection."
        },
        {
          title: "Multiple Game Modes",
          desc: "Various difficulty levels and play styles depending on skills being developed and number of players, from solo puzzles to collaborative challenges."
        },
        {
          title: "Expandable System",
          desc: "Two expansion packs: Rocky Mountains (textured terrain pieces) and Towers & Bridges (vertical elements that add height to gameplay)."
        }
      ],
      materials: [
        { name: "Pieces", material: "2-layer MDF (5mm each), laser-cut and assembled" },
        { name: "Play Mat", material: "Leather, foam, cardboard, fabric with embedded magnets" },
        { name: "Packaging", material: "Cardboard with origami-inspired folding design" }
      ],
      results: [
        "Successfully created a fully functional prototype with 30+ unique pieces",
        "Designed comprehensive brand identity including logo, colors, and packaging",
        "Developed two expansion packs that increase complexity and replayability",
        "Learned advanced prototyping techniques including laser cutting and multi-material assembly",
        "Gained insights into inclusive design and accessibility considerations"
      ]
    }
  },
  es: {
    backToWork: "Volver al Trabajo",
    overview: "Descripción General",
    problem: "Planteamiento del Problema",
    research: "Investigación y Análisis de Usuario",
    process: "Proceso de Diseño",
    solutions: "Soluciones y Características",
    prototypes: "Prototipos Finales",
    results: "Resultados y Aprendizajes",
    projectInfo: {
      duration: "6 meses",
      role: "Proyecto Individual",
      tools: "SolidWorks, Keyshot, Corte Láser"
    },
    sections: {
      overview: "Bind es un juego de mesa tipo puzzle diseñado para niños con discapacidad visual, que consiste en un circuito magnético formado por la unión de piezas texturizadas en 3D. El juego permite a los niños trazar caminos con los dedos, desarrollando conciencia espacial y habilidades de resolución de problemas a través de la exploración táctil.",
      problem: "Los niños con discapacidades visuales tienen opciones limitadas de juegos de mesa atractivos que desarrollen el razonamiento espacial y las habilidades táctiles. Los juegos de puzzle tradicionales dependen en gran medida de señales visuales, excluyendo a esta importante demografía de experiencias de juego enriquecedoras.",
      research: [
        "Estudié métodos de aprendizaje táctil para niños con discapacidad visual",
        "Analicé juegos existentes y sus limitaciones de accesibilidad",
        "Exploré aplicaciones de texturas 3D y sistemas de conexión magnética",
        "Investigué patrones de plegado inspirados en origami para el empaquetado"
      ],
      processSteps: [
        {
          title: "Moodboard e Inspiración",
          desc: "Exploré texturas táctiles, superficies 3D, patrones de origami y conceptos de puzzle modulares para crear una experiencia sensorial atractiva"
        },
        {
          title: "Bocetado e Ideación",
          desc: "Generé múltiples conceptos para formas de piezas, métodos de conexión y diseños de tablero que serían intuitivos al tacto"
        },
        {
          title: "Modelado 3D",
          desc: "Creé modelos detallados en SolidWorks con alturas de carril precisas y colocación magnética para conexiones perfectas"
        },
        {
          title: "Prototipado",
          desc: "Corté con láser piezas de MDF con construcción en capas, creé tapiz de espuma personalizado con sistema de sujeción magnética"
        }
      ],
      solutions: [
        {
          title: "6 Tipos de Piezas Únicas",
          desc: "Cada pieza presenta patrones de carril 3D distintos que se conectan para formar caminos. Las piezas incluyen elementos rectos, curvos, en T y circulares para infinitas combinaciones."
        },
        {
          title: "Tapiz Magnético",
          desc: "Superficie de cuero naranja con imanes integrados mantiene las piezas en su lugar. Construcción de cuatro capas: exterior de cuero, espuma para comodidad, base de cartón rígido y protección interior de tela negra."
        },
        {
          title: "Múltiples Modos de Juego",
          desc: "Varios niveles de dificultad y estilos de juego dependiendo de las habilidades a desarrollar y número de jugadores, desde puzzles individuales hasta desafíos colaborativos."
        },
        {
          title: "Sistema Expandible",
          desc: "Dos packs de expansión: Montañas Rocosas (piezas de terreno texturizado) y Torres y Puentes (elementos verticales que añaden altura al juego)."
        }
      ],
      materials: [
        { name: "Piezas", material: "MDF de 2 capas (5mm cada una), cortado y ensamblado con láser" },
        { name: "Tapiz", material: "Cuero, espuma, cartón, tela con imanes integrados" },
        { name: "Empaquetado", material: "Cartón con diseño de plegado inspirado en origami" }
      ],
      results: [
        "Creé con éxito un prototipo totalmente funcional con más de 30 piezas únicas",
        "Diseñé una identidad de marca integral incluyendo logo, colores y empaquetado",
        "Desarrollé dos packs de expansión que aumentan la complejidad y rejugabilidad",
        "Aprendí técnicas avanzadas de prototipado incluyendo corte láser y ensamblaje de múltiples materiales",
        "Obtuve conocimientos sobre diseño inclusivo y consideraciones de accesibilidad"
      ]
    }
  }
};

export default function BindCaseStudy() {
  const navigate = useNavigate();
  const [language, setLanguage] = useState(() => {
    const browserLanguage = navigator.language || navigator.userLanguage;
    return browserLanguage.toLowerCase().startsWith('es') ? 'es' : 'en';
  });

  const t = translations[language].sections;
  const labels = translations[language];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAFAF9]">
      {/* Hero Section */}
      <div className="relative h-[60vh] bg-gradient-to-br from-emerald-100 to-teal-100 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=1600&q=80')] bg-cover bg-center opacity-20" />
        <div className="relative z-10 text-center px-6">
          <Badge className="mb-4 bg-emerald-600 text-white">
            {labels.projectInfo.role}
          </Badge>
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-4">
            Bind
          </h1>
          <p className="text-2xl text-gray-700">
            {language === 'en' ? 'Board Game for Visually Impaired Children' : 'Juego de Mesa para Niños con Discapacidad Visual'}
          </p>
        </div>
        <Button
          variant="outline"
          className="absolute top-8 left-8 bg-white/80 backdrop-blur-sm"
          onClick={() => navigate(createPageUrl("Home"))}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          {labels.backToWork}
        </Button>
      </div>

      {/* Project Info Bar */}
      <div className="bg-white border-b border-emerald-100 py-6">
        <div className="max-w-6xl mx-auto px-6 flex flex-wrap gap-8 justify-center">
          <div className="text-center">
            <p className="text-sm text-gray-500 mb-1">{language === 'en' ? 'Duration' : 'Duración'}</p>
            <p className="font-semibold text-gray-900">{labels.projectInfo.duration}</p>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-500 mb-1">{language === 'en' ? 'Role' : 'Rol'}</p>
            <p className="font-semibold text-gray-900">{labels.projectInfo.role}</p>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-500 mb-1">{language === 'en' ? 'Tools' : 'Herramientas'}</p>
            <p className="font-semibold text-gray-900">{labels.projectInfo.tools}</p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-20 space-y-20">
        {/* Overview */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <Box className="w-8 h-8 text-emerald-600" />
            <h2 className="text-4xl font-bold text-gray-900">{labels.overview}</h2>
          </div>
          <p className="text-xl text-gray-600 leading-relaxed">
            {t.overview}
          </p>
        </section>

        {/* Problem Statement */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <Target className="w-8 h-8 text-emerald-600" />
            <h2 className="text-4xl font-bold text-gray-900">{labels.problem}</h2>
          </div>
          <Card className="p-8 bg-gradient-to-br from-red-50 to-orange-50 border-red-100">
            <p className="text-lg text-gray-700 leading-relaxed">
              {t.problem}
            </p>
          </Card>
        </section>

        {/* Research */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <Users className="w-8 h-8 text-emerald-600" />
            <h2 className="text-4xl font-bold text-gray-900">{labels.research}</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {t.research.map((item, index) => (
              <Card key={index} className="p-6 border-emerald-100 hover:shadow-lg transition-shadow">
                <div className="flex gap-4">
                  <CheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
                  <p className="text-gray-700">{item}</p>
                </div>
              </Card>
            ))}
          </div>
        </section>

 