
import React, { useState, useEffect, useRef } from "react";
import { Badge } from "@/components/ui/badge"; // This import is no longer strictly needed if Badge is replaced by span, but keeping it doesn't hurt.
import { Card } from "@/components/ui/card"; // This import is no longer strictly needed if Card is replaced by div, but keeping it doesn't hurt.
import { Palette, Code, BarChart, Zap } from "lucide-react";

const translations = {
  en: {
    title: "Skills & Expertise",
    subtitle: "A versatile toolkit that brings ideas to life and solves complex challenges",
    categories: [
      { 
        title: "Design Skills", 
        skills: ["Hand & Digital Sketching", "3D Modeling", "Illustration", "Prototyping", "Concept Development", "CMF (Color, Material, Finish)"]
      },
      { 
        title: "Software", 
        skills: ["Adobe Photoshop", "Adobe Illustrator", "Affinity", "Keyshot", "SolidWorks", "Rhinoceros", "Fusion 360", "Blender", "3ds Max"]
      },
      { 
        title: "Research & Analysis", 
        skills: ["Analogical Research", "User Research", "Market Analysis", "Prototyping", "Testing", "Documentation"]
      },
      { 
        title: "Languages", 
        skills: ["Spanish (Native)", "English (C1)", "German (B1)", "French (A2)"]
      }
    ],
    experienceTitle: "Education & Experience",
    experience: [
      { 
        year: "Sep 2025-Present", 
        role: "Graphic Designer", 
        company: "Gastronomic Brand Project", 
        desc: "Comprehensive design project for gastronomic brand: identity, packaging, catalog and website"
      },
      { 
        year: "Oct-Dec 2024", 
        role: "3D Modeling & Animation with Blender", 
        company: "Cámara de Comercio de Murcia", 
        desc: "Specialized course in advanced 3D modeling and animation"
      },
      { 
        year: "2019-2024", 
        role: "Industrial Design Engineering", 
        company: "Universidad Politécnica de Valencia", 
        desc: "Product design and development degree"
      },
      { 
        year: "2023", 
        role: "Product Design (Erasmus)", 
        company: "L'École de design Nantes Atlantique", 
        desc: "International exchange program"
      },
      { 
        year: "2021-2023", 
        role: "Collaborations & Workshops", 
        company: "YUDesign & Linxens", 
        desc: "Student association projects and water quality device design"
      }
    ]
  },
  es: {
    title: "Habilidades y Competencias",
    subtitle: "Un conjunto versátil de herramientas que da vida a las ideas y resuelve desafíos complejos",
    categories: [
      { 
        title: "Habilidades de Diseño", 
        skills: ["Bocetado a Mano y Digital", "Modelado 3D", "Ilustración", "Prototipado", "Desarrollo de Conceptos", "CMF (Color, Material, Acabado)"]
      },
      { 
        title: "Software", 
        skills: ["Adobe Photoshop", "Adobe Illustrator", "Affinity", "Keyshot", "SolidWorks", "Rhinoceros", "Fusion 360", "Blender", "3ds Max"]
      },
      { 
        title: "Investigación y Análisis", 
        skills: ["Investigación Analógica", "Investigación de Usuarios", "Análisis de Mercado", "Prototipado", "Testing", "Documentación"]
      },
      { 
        title: "Idiomas", 
        skills: ["Español (Nativo)", "Inglés (C1)", "Alemán (B1)", "Francés (A2)"]
      }
    ],
    experienceTitle: "Educación y Competencias",
    experience: [
      { 
        year: "Sep 2025-Presente", 
        role: "Diseñadora Gráfica", 
        company: "Proyecto Marca Gastronómica", 
        desc: "Proyecto integral de diseño para marca gastronómica: identidad, packaging, catálogo y web"
      },
      { 
        year: "Oct-Dic 2024", 
        role: "Modelado 3D y Animación con Blender", 
        company: "Cámara de Comercio de Murcia", 
        desc: "Curso especializado en modelado 3D y animación avanzada"
      },
      { 
        year: "2019-2024", 
        role: "Ingeniería de Diseño Industrial", 
        company: "Universidad Politécnica de Valencia", 
