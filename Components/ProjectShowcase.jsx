
import React, { useState, useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react"; // Changed import from ArrowUpRight, Eye
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";

const translations = {
  en: {
    title: "Selected Works",
    subtitle: "2021 - 2025",
    viewCase: "View Case Study",
    projects: [
      {
        title: "Bind",
        subtitle: "Board Game",
        description: "Puzzle game consisting of a magnetic circuit formed by joining pieces with a 3D rail for children with visual disabilities",
        tags: ["Product Design", "Prototyping", "3D Modeling"],
        link: "BindCaseStudy",
        year: "2024"
      },
      {
        title: "Muji",
        subtitle: "Smartwatch",
        description: "Smartwatch design for the Muji brand that complies with brand values and aesthetics, designing main screens and clock face",
        tags: ["UI/UX", "Wearable", "Brand Design"],
        link: "MujiCaseStudy",
        year: "2023"
      },
      {
        title: "Mondo",
        subtitle: "Speaker",
        description: "Wireless speaker that can be rotated in all 360° directions to direct the sound in any position for better sound quality",
        tags: ["Industrial Design", "Acoustics", "CMF"],
        link: "MondoCaseStudy",
        year: "2023"
      },
      {
        title: "Culinaria System",
        subtitle: "Packaging Design",
        description: "Comprehensive design project for gastronomic brand including identity, packaging system, catalog and web design",
        tags: ["Branding", "Packaging", "Graphic Design"],
        link: "CulinariaSystemCaseStudy",
        year: "2025"
      }
    ]
  },
  es: {
    title: "Trabajos Seleccionados",
    subtitle: "2021 - 2025",
    viewCase: "Ver Caso",
    projects: [
      {
        title: "Bind",
        subtitle: "Juego de Mesa",
        description: "Juego de puzzle que consiste en un circuito magnético formado por la unión de piezas con un carril 3D para niños con discapacidad visual",
        tags: ["Diseño de Producto", "Prototipado", "Modelado 3D"],
        link: "BindCaseStudy",
        year: "2024"
      },
      {
        title: "Muji",
        subtitle: "Smartwatch",
        description: "Diseño de smartwatch para la marca Muji que cumple con los valores y estética de la marca, diseñando pantallas principales y esfera del reloj",
        tags: ["UI/UX", "Wearable", "Diseño de Marca"],
        link: "MujiCaseStudy",
        year: "2023"
      },
      {
        title: "Mondo",
        subtitle: "Altavoz",
        description: "Altavoz inalámbrico que puede ser rotado en todas las direcciones 360° para direccionar el sonido en cualquier posición y tener mejor calidad",
        tags: ["Diseño Industrial", "Acústica", "CMF"],
        link: "MondoCaseStudy",
        year: "2023"
      },
      {
        title: "Culinaria System",
        subtitle: "Diseño de Packaging",
        description: "Proyecto integral de diseño para marca gastronómica incluyendo identidad, sistema de packaging, catálogo y diseño web",
        tags: ["Branding", "Packaging", "Diseño Gráfico"],
        link: "CulinariaSystemCaseStudy",
        year: "2025"
      }
    ]
  }
};

const projectImages = [
  {
    image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=1200&q=80"
  },
  {
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1200&q=80"
  },
  {
    image: "https://images.unsplash.com/photo-1545127398-14699f92334b?w=1200&q=80"
  },
  {
    image: "https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?w=1200&q=80"
  }
];
