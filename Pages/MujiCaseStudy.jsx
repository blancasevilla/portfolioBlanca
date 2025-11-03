import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Target, Users, Lightbulb, Palette, Box, CheckCircle, Watch } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";

const translations = {
  en: {
    backToWork: "Back to Work",
    overview: "Project Overview",
    problem: "Problem Statement",
    research: "Brand Analysis",
    process: "Design Process",
    solutions: "Solutions & Features",
    prototypes: "Final Design",
    results: "Results & Learnings",
    projectInfo: {
      duration: "3 months",
      role: "Individual Project",
      tools: "SolidWorks, SolidWorks Visualize, Procreate"
    },
    sections: {
      overview: "A smartwatch design for the Muji brand that embodies the company's core values of simplicity, material consciousness, and manufacturing optimization. The design features clean lines, minimal interface elements, and a focus on essential functionality.",
      problem: "Create a wearable device that maintains Muji's philosophy of 'no-brand quality goods' while incorporating modern smartwatch capabilities. The challenge was to design both the physical product and the main interface screens while staying true to the brand's minimalist aesthetic.",
      research: [
        "Product Simplification: Reducing components to essential elements only",
        "Material Consciousness: Careful selection of sustainable and quality materials",
        "Manufacturing Optimization: Streamlined production processes",
        "Aesthetic Philosophy: Clean, unbranded, functional design language"
      ],
      processSteps: [
        {
          title: "Brand Study & Inspiration",
          desc: "Deep dive into Muji's design philosophy, product range, and brand identity. Created mood boards reflecting their minimalist approach and material choices"
        },
        {
          title: "Sketching & Exploration",
          desc: "Generated multiple concept sketches exploring circular, organic, and geometric forms that align with Muji's aesthetic. Focused on simplicity and ergonomics"
        },
        {
          title: "Concept Refinement",
          desc: "Developed three distinct concepts through digital rendering in Procreate, evaluating each against Muji's brand values"
        },
        {
          title: "3D Modeling & Detailing",
          desc: "Created precise CAD model in SolidWorks with attention to wearability, button placement, and sensor integration"
        },
        {
          title: "UI/UX Design",
          desc: "Designed main interface screens including clock face, sleep tracking, sports mode, and health metrics with minimal, intuitive layouts"
        }
      ],
      solutions: [
        {
          title: "Circular Minimalist Form",
          desc: "Clean circular watch face with subtle curves and 4cm diameter. Simple silicone band with stainless steel pin for durability and comfort."
        },
        {
          title: "Material Selection",
          desc: "Mineral crystal display for scratch resistance, medical-grade silicone band, stainless steel components. Neutral color palette: white, gray, and orange accent."
        },
        {
          title: "Essential Functionality",
          desc: "Heart rate monitor, oximetric sensor, sleep tracking, sports mode, and time display. Each feature designed with purpose, nothing superfluous."
        },
        {
          title: "Interface Design",
          desc: "Monochromatic UI with orange accents. Large, readable typography and intuitive data visualization. Screens for sleep analysis, activity tracking, and basic time display."
        }
      ],
      technicalDetails: [
        { name: "Display", detail: "Circular mineral crystal, 4cm diameter" },
        { name: "Band Material", detail: "Medical-grade silicone with stainless steel pin" },
        { name: "Sensors", detail: "Heart rate monitor, oximetric sensor" },
        { name: "Body Material", detail: "Lightweight polymer with matte finish" },
        { name: "Button", detail: "Single power/navigation button with tactile feedback" },
        { name: "Software", detail: "Custom UI designed in Procreate, modeled in SolidWorks" }
      ],
      results: [
        "Successfully created a smartwatch design that embodies Muji's minimalist philosophy",
        "Designed complete UI system with 4+ main interface screens",
        "Developed 3 distinct concepts and refined the strongest into final design",
        "Learned SolidWorks Visualize for photorealistic rendering",
        "Gained deep understanding of brand-focused product design",
        "Created comprehensive technical specifications ready for manufacturing consideration"
      ]
    }
  },
  es: {
    backToWork: "Volver al Trabajo",
    overview: "Descripción General",
    problem: "Planteamiento del Problema",
    research: "Análisis de Marca",
    process: "Proceso de Diseño",
    solutions: "Soluciones y Características",
    prototypes: "Diseño Final",
    results: "Resultados y Aprendizajes",
    projectInfo: {
      duration: "3 meses",
      role: "Proyecto Individual",
      tools: "SolidWorks, SolidWorks Visualize, Procreate"
    },
    sections: {
      overview: "Un diseño de smartwatch para la marca Muji que encarna los valores fundamentales de la empresa: simplicidad, conciencia material y optimización de fabricación. El diseño presenta líneas limpias, elementos de interfaz mínimos y un enfoque en la funcionalidad esencial.",
      problem: "Crear un dispositivo wearable que mantenga la filosofía de Muji de 'productos de calidad sin marca' mientras incorpora capacidades modernas de smartwatch. El desafío era diseñar tanto el producto físico como las pantallas principales de interfaz mientras se mantiene fiel a la estética minimalista de la marca.",
      research: [
        "Simplificación del Producto: Reducción de componentes solo a elementos esenciales",
        "Conciencia Material: Selección cuidadosa de materiales sostenibles y de calidad",
        "Optimización de Fabricación: Procesos de producción simplificados",
        "Filosofía Estética: Lenguaje de diseño limpio, sin marca, funcional"
      ],
      processSteps: [
        {
          title: "Estudio de Marca e Inspiración",
          desc: "Inmersión profunda en la filosofía de diseño de Muji, rango de productos e identidad de marca. Creé moodboards reflejando su enfoque minimalista y elecciones de materiales"
        },
        {
          title: "Bocetado y Exploración",
          desc: "Generé múltiples bocetos de conceptos explorando formas circulares, orgánicas y geométricas que se alinean con la estética de Muji. Enfoque en simplicidad y ergonomía"
        },
        {
          title: "Refinamiento de Conceptos",
          desc: "Desarrollé tres conceptos distintos mediante renderizado digital en Procreate, evaluando cada uno contra los valores de marca de Muji"
        },
        {
          title: "Modelado 3D y Detallado",
          desc: "Creé modelo CAD preciso en SolidWorks con atención a la portabilidad, colocación de botones e integración de sensores"
        },
        {
          title: "Diseño UI/UX",
          desc: "Diseñé pantallas principales de interfaz incluyendo esfera del reloj, seguimiento de sueño, modo deportivo y métricas de salud con diseños mínimos e intuitivos"
        }
      ],
      solutions: [
        {
          title: "Forma Circular Minimalista",
          desc: "Esfera de reloj circular limpia con curvas sutiles y 4cm de diámetro. Banda de silicona simple con pin de acero inoxidable para durabilidad y comodidad."
        },
        {
          title: "Selección de Materiales",
          desc: "Pantalla de cristal mineral para resistencia a rayones, banda de silicona de grado médico, componentes de acero inoxidable. Paleta de colores neutral: blanco, gris y acento naranja."
        },
        {
          title: "Funcionalidad Esencial",
          desc: "Monitor de frecuencia cardíaca, sensor oximétrico, seguimiento de sueño, modo deportivo y visualización de hora. Cada función diseñada con propósito, nada superfluo."
        },
        {
          title: "Diseño de Interfaz",
          desc: "UI monocromática con acentos naranjas. Tipografía grande y legible y visualización de datos intuitiva. Pantallas para análisis de sueño, seguimiento de actividad y visualización básica de hora."
        }
      ],
      technicalDetails: [
        { name: "Pantalla", detail: "Cristal mineral circular, 4cm de diámetro" },
        { name: "Material de Banda", detail: "Silicona de grado médico con pin de acero inoxidable" },
        { name: "Sensores", detail: "Monitor de frecuencia cardíaca, sensor oximétrico" },
        { name: "Material del Cuerpo", detail: "Polímero ligero con acabado mate" },
        { name: "Botón", detail: "Botón único de encendido/navegación con feedback táctil" },
        { name: "Software", detail: "UI personalizada diseñada en Procreate, modelado en SolidWorks" }
      ],
      results: [
        "Creé con éxito un diseño de smartwatch que encarna la filosofía minimalista de Muji",
        "Diseñé sistema UI completo con más de 4 pantallas principales de interfaz",
        "Desarrollé 3 conceptos distintos y refiné el más fuerte en diseño final",
        "Aprendí SolidWorks Visualize para renderizado fotorrealista",
        "Obtuve comprensión profunda del diseño de producto enfocado en marca",
        "Creé especificaciones técnicas integrales listas para consideración de fabricación"
      ]
    }
  }
};

export default function MujiCaseStudy() {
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
      <div className="relative h-[60vh] bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1600&q=80')] bg-cover bg-center opacity-20" />
        <div className="relative z-10 text-center px-6">
          <Badge className="mb-4 bg-gray-800 text-white">
            {labels.projectInfo.role}
          </Badge>
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-4">
            Muji Smartwatch
          </h1>
          <p className="text-2xl text-gray-700">
            {language === 'en' ? 'Minimalist Wearable Design' : 'Diseño Wearable Minimalista'}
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
      <div className="bg-white border-b border-gray-200 py-6">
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
            <Watch className="w-8 h-8 text-gray-700" />
            <h2 className="text-4xl font-bold text-gray-900">{labels.overview}</h2>
          </div>
          <p className="text-xl text-gray-600 leading-relaxed">
            {t.overview}
          </p>
        </section>

        {/* Problem Statement */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <Target className="w-8 h-8 text-gray-700" />
            <h2 className="text-4xl font-bold text-gray-900">{labels.problem}</h2>
          </div>
          <Card className="p-8 bg-gradient-to-br from-gray-50 to-gray-100 border-gray-200">
            <p className="text-lg text-gray-700 leading-relaxed">
              {t.problem}
            </p>
          </Card>
        </section>

        {/* Brand Analysis */}
        <section>
 