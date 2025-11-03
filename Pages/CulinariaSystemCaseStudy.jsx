import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Target, Users, Lightbulb, Palette, Box, CheckCircle, Package } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";

const translations = {
  en: {
    backToWork: "Back to Work",
    overview: "Project Overview",
    problem: "Problem Statement",
    research: "Brand Research",
    process: "Design Process",
    solutions: "Solutions & Features",
    prototypes: "Final Design System",
    results: "Results & Learnings",
    projectInfo: {
      duration: "Sep 2025 - Present",
      role: "Individual Project - Graphic Designer",
      tools: "Adobe Illustrator, Adobe Photoshop, Affinity"
    },
    sections: {
      overview: "Culinaria System is a comprehensive branding and packaging project for a gastronomic brand. The project encompasses complete brand identity development, packaging system design, product catalog, and web presence, creating a cohesive visual language that reflects the culinary essence of the brand.",
      problem: "The gastronomic brand needed a complete visual identity that would stand out in a competitive market while communicating quality, authenticity, and culinary excellence. The challenge was to create a flexible system that works across multiple touchpoints - from packaging to digital platforms - while maintaining brand consistency.",
      research: [
        "Market Analysis: Studied competitive landscape and identified visual opportunities in gastronomic branding",
        "Brand Values: Defined core values and visual language that reflects culinary craftsmanship",
        "Packaging Systems: Researched sustainable materials and functional packaging solutions for food products",
        "User Experience: Analyzed customer journey from product discovery to purchase"
      ],
      processSteps: [
        {
          title: "Brand Identity Development",
          desc: "Created comprehensive brand identity including logo, color palette, typography system, and visual guidelines that reflect the gastronomic nature of the brand"
        },
        {
          title: "Packaging System Design",
          desc: "Developed modular packaging system adaptable to different product types and sizes, considering both aesthetics and functionality for food products"
        },
        {
          title: "Catalog Design",
          desc: "Designed product catalog with editorial approach, showcasing products with appetizing photography, clear hierarchy, and brand storytelling"
        },
        {
          title: "Web Design",
          desc: "Created web presence that extends the brand experience digitally, with focus on product presentation, e-commerce functionality, and brand narrative"
        }
      ],
      solutions: [
        {
          title: "Complete Brand Identity",
          desc: "Developed cohesive visual system including logo variations, color palette inspired by culinary elements, typography hierarchy, and brand guidelines for consistent application."
        },
        {
          title: "Flexible Packaging System",
          desc: "Modular packaging design that adapts to various product formats while maintaining brand recognition. Emphasis on sustainable materials and practical functionality for food preservation."
        },
        {
          title: "Editorial Catalog",
          desc: "Product catalog designed with editorial quality, featuring high-quality product photography, storytelling elements, and clear product information hierarchy."
        },
        {
          title: "Digital Presence",
          desc: "Web design that translates brand identity to digital format, creating seamless experience from physical packaging to online platform."
        }
      ],
      deliverables: [
        { name: "Brand Identity", items: "Logo system, color palette, typography, guidelines" },
        { name: "Packaging System", items: "Multiple product formats, label designs, material specifications" },
        { name: "Product Catalog", items: "Editorial layout, product photography direction, print specifications" },
        { name: "Web Design", items: "Homepage, product pages, brand story, e-commerce integration" }
      ],
      results: [
        "Created comprehensive brand identity system ready for market launch",
        "Developed flexible packaging design adaptable to multiple product lines",
        "Designed professional catalog showcasing products with editorial quality",
        "Built cohesive web presence extending brand experience digitally",
        "Gained expertise in food industry branding and packaging regulations",
        "Mastered multi-touchpoint design consistency across physical and digital platforms",
        "Delivered complete brand toolkit for ongoing marketing applications"
      ]
    }
  },
  es: {
    backToWork: "Volver al Trabajo",
    overview: "Descripción General",
    problem: "Planteamiento del Problema",
    research: "Investigación de Marca",
    process: "Proceso de Diseño",
    solutions: "Soluciones y Características",
    prototypes: "Sistema de Diseño Final",
    results: "Resultados y Aprendizajes",
    projectInfo: {
      duration: "Sep 2025 - Presente",
      role: "Proyecto Individual - Diseñadora Gráfica",
      tools: "Adobe Illustrator, Adobe Photoshop, Affinity"
    },
    sections: {
      overview: "Culinaria System es un proyecto integral de branding y packaging para una marca gastronómica. El proyecto abarca el desarrollo completo de identidad de marca, diseño de sistema de packaging, catálogo de productos y presencia web, creando un lenguaje visual cohesivo que refleja la esencia culinaria de la marca.",
      problem: "La marca gastronómica necesitaba una identidad visual completa que destacara en un mercado competitivo mientras comunica calidad, autenticidad y excelencia culinaria. El desafío era crear un sistema flexible que funcione en múltiples puntos de contacto - desde packaging hasta plataformas digitales - manteniendo la consistencia de marca.",
      research: [
        "Análisis de Mercado: Estudié el panorama competitivo e identifiqué oportunidades visuales en branding gastronómico",
        "Valores de Marca: Definí valores fundamentales y lenguaje visual que refleja la artesanía culinaria",
        "Sistemas de Packaging: Investigué materiales sostenibles y soluciones de packaging funcionales para productos alimentarios",
        "Experiencia de Usuario: Analicé el recorrido del cliente desde el descubrimiento del producto hasta la compra"
      ],
      processSteps: [
        {
          title: "Desarrollo de Identidad de Marca",
          desc: "Creé identidad de marca integral incluyendo logo, paleta de colores, sistema tipográfico y guías visuales que reflejan la naturaleza gastronómica de la marca"
        },
        {
          title: "Diseño de Sistema de Packaging",
          desc: "Desarrollé sistema de packaging modular adaptable a diferentes tipos y tamaños de productos, considerando tanto estética como funcionalidad para productos alimentarios"
        },
        {
          title: "Diseño de Catálogo",
          desc: "Diseñé catálogo de productos con enfoque editorial, mostrando productos con fotografía apetitosa, jerarquía clara y narrativa de marca"
        },
        {
          title: "Diseño Web",
          desc: "Creé presencia web que extiende la experiencia de marca digitalmente, con enfoque en presentación de productos, funcionalidad e-commerce y narrativa de marca"
        }
      ],
      solutions: [
        {
          title: "Identidad de Marca Completa",
          desc: "Desarrollé sistema visual cohesivo incluyendo variaciones de logo, paleta de colores inspirada en elementos culinarios, jerarquía tipográfica y guías de marca para aplicación consistente."
        },
        {
          title: "Sistema de Packaging Flexible",
          desc: "Diseño de packaging modular que se adapta a varios formatos de producto mientras mantiene reconocimiento de marca. Énfasis en materiales sostenibles y funcionalidad práctica para conservación de alimentos."
        },
        {
          title: "Catálogo Editorial",
          desc: "Catálogo de productos diseñado con calidad editorial, presentando fotografía de producto de alta calidad, elementos narrativos y jerarquía clara de información de producto."
        },
        {
          title: "Presencia Digital",
          desc: "Diseño web que traduce la identidad de marca al formato digital, creando experiencia fluida desde el packaging físico hasta la plataforma online."
        }
      ],
      deliverables: [
        { name: "Identidad de Marca", items: "Sistema de logo, paleta de colores, tipografía, guías" },
        { name: "Sistema de Packaging", items: "Múltiples formatos de producto, diseños de etiquetas, especificaciones de materiales" },
        { name: "Catálogo de Productos", items: "Layout editorial, dirección de fotografía de producto, especificaciones de impresión" },
        { name: "Diseño Web", items: "Página principal, páginas de producto, historia de marca, integración e-commerce" }
      ],
      results: [
        "Creé sistema de identidad de marca integral listo para lanzamiento al mercado",
        "Desarrollé diseño de packaging flexible adaptable a múltiples líneas de producto",
        "Diseñé catálogo profesional mostrando productos con calidad editorial",
        "Construí presencia web cohesiva extendiendo experiencia de marca digitalmente",
        "Obtuve experiencia en branding de industria alimentaria y regulaciones de packaging",
        "Dominé consistencia de diseño multi-touchpoint a través de plataformas físicas y digitales",
        "Entregué toolkit de marca completo para aplicaciones de marketing continuas"
      ]
    }
  }
};

export default function CulinariaSystemCaseStudy() {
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
      <div className="relative h-[60vh] bg-gradient-to-br from-amber-100 to-orange-100 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?w=1600&q=80')] bg-cover bg-center opacity-20" />
        <div className="relative z-10 text-center px-6">
          <Badge className="mb-4 bg-amber-600 text-white">
            {labels.projectInfo.role}
          </Badge>
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-4">
            Culinaria System
          </h1>
          <p className="text-2xl text-gray-700">
            {language === 'en' ? 'Comprehensive Gastronomic Branding & Packaging' : 'Branding y Packaging Gastronómico Integral'}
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
      <div className="bg-white border-b border-amber-100 py-6">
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
            <Package className="w-8 h-8 text-amber-600" />
            <h2 className="text-4xl font-bold text-gray-900">{labels.overview}</h2>
          </div>
          <p className="text-xl text-gray-600 leading-relaxed">
            {t.overview}
          </p>
        </section>

        {/* Problem Statement */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <Target className="w-8 h-8 text-amber-600" />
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
            <Users className="w-8 h-8 text-amber-600" />
            <h2 className="text-4xl font-bold text-gray-900">{labels.research}</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {t.research.map((item, index) => (
              <Card key={index} className="p-6 border-amber-100 hover:shadow-lg transition-shadow">
                <div className="flex gap-4">
                  <CheckCircle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-1" />
                  <p className="text-gray-700">{item}</p>
 