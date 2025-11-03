import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Target, Users, Lightbulb, Palette, Box, CheckCircle, Volume2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";

const translations = {
  en: {
    backToWork: "Back to Work",
    overview: "Project Overview",
    problem: "Problem Statement",
    research: "Research & Analysis",
    process: "Design Process",
    solutions: "Solutions & Features",
    prototypes: "Final Prototypes",
    results: "Results & Learnings",
    projectInfo: {
      duration: "3 months",
      role: "Group Project",
      tools: "SolidWorks, Keyshot, 3D Printing"
    },
    sections: {
      overview: "Mondo is a wireless speaker that can be rotated in all 360° directions to direct sound in any position. The unique ball-and-socket base design allows users to aim the speaker for optimal sound quality regardless of room layout or listening position.",
      problem: "Traditional wireless speakers have fixed sound direction, forcing users to position them carefully or accept suboptimal audio quality. This limitation becomes particularly problematic in dynamic environments where listening positions change or in rooms with challenging acoustics.",
      research: [
        "Acoustic Study: Analyzed how speaker placement and direction affect sound quality and dispersion patterns",
        "Internal Components: Studied battery placement, circuit board positioning, and driver specifications",
        "Design Considerations: 2mm wall thickness, easy assembly/disassembly, optimal component placement",
        "User Testing: Observed how people interact with speakers in different room configurations"
      ],
      processSteps: [
        {
          title: "Acoustic Research",
          desc: "Studied sound wave propagation, speaker driver specifications, and how enclosure design affects audio quality. Analyzed internal component requirements including battery, circuit board, and driver specifications"
        },
        {
          title: "Conceptual Exploration",
          desc: "Created moodboards exploring simple, interactive forms. Sketched various organic and geometric shapes that could accommodate rotation mechanism while maintaining aesthetic appeal"
        },
        {
          title: "3D Modeling & Engineering",
          desc: "Developed CAD models in SolidWorks with precise internal architecture. Designed snap-fit assembly system, integrated ribs for structural support, and optimized wall thickness"
        },
        {
          title: "Prototyping",
          desc: "3D printed functional prototype with working rotation mechanism. Tested assembly, fit, and rotation smoothness. Integrated actual speaker components to validate acoustic performance"
        }
      ],
      solutions: [
        {
          title: "360° Rotation System",
          desc: "Spherical speaker body rests on concave base platform, allowing smooth rotation in any direction. The ball-and-socket joint provides stable positioning while enabling effortless adjustment."
        },
        {
          title: "Modular Assembly",
          desc: "Four-piece construction: fabric grille, top cap, main body, and base. Snap-fit connections allow easy disassembly for maintenance or component replacement. No tools required."
        },
        {
          title: "Optimized Internals",
          desc: "Careful component placement ensures balanced weight distribution. Battery positioned low for stability, circuit board and driver precisely positioned for optimal acoustics. Internal ribs provide structure without adding bulk."
        },
        {
          title: "Minimal Aesthetic",
          desc: "Clean spherical form with simple controls. Matte black body with contrasting base (shown in burgundy). Single LED indicator for power status. Fabric grille provides acoustic transparency."
        }
      ],
      technicalDetails: [
        { component: "Main Body", detail: "2mm wall thickness, injection molded polymer, internal ribs" },
        { component: "Base Platform", detail: "Concave surface for ball joint, non-slip bottom" },
        { component: "Grille", detail: "Fabric stretched over frame, acoustically transparent" },
        { component: "Top Cap", detail: "Snap-fit attachment with access port" },
        { component: "Electronics", detail: "Bluetooth circuit board, rechargeable battery, speaker driver" },
        { component: "Assembly", detail: "Snap-fit connections, no screws required" }
      ],
      results: [
        "Created fully functional prototype with working rotation mechanism",
        "Validated acoustic performance with real speaker components",
        "Developed comprehensive technical drawings and assembly instructions",
        "Learned advanced prototyping including 3D printing and electronic integration",
        "Gained experience in collaborative design and group project management",
        "Successfully balanced aesthetic design with acoustic engineering requirements",
        "Created design ready for manufacturing consideration"
      ]
    }
  },
  es: {
    backToWork: "Volver al Trabajo",
    overview: "Descripción General",
    problem: "Planteamiento del Problema",
    research: "Investigación y Análisis",
    process: "Proceso de Diseño",
    solutions: "Soluciones y Características",
    prototypes: "Prototipos Finales",
    results: "Resultados y Aprendizajes",
    projectInfo: {
      duration: "3 meses",
      role: "Proyecto en Grupo",
      tools: "SolidWorks, Keyshot, Impresión 3D"
    },
    sections: {
      overview: "Mondo es un altavoz inalámbrico que puede rotarse en todas las direcciones 360° para dirigir el sonido en cualquier posición. El diseño único de base tipo rótula permite a los usuarios orientar el altavoz para una calidad de sonido óptima independientemente de la disposición de la habitación o posición de escucha.",
      problem: "Los altavoces inalámbricos tradicionales tienen dirección de sonido fija, obligando a los usuarios a posicionarlos cuidadosamente o aceptar calidad de audio subóptima. Esta limitación se vuelve particularmente problemática en entornos dinámicos donde las posiciones de escucha cambian o en habitaciones con acústica desafiante.",
      research: [
        "Estudio Acústico: Analicé cómo la colocación y dirección del altavoz afectan la calidad del sonido y patrones de dispersión",
        "Componentes Internos: Estudié la colocación de batería, posicionamiento de placa de circuito y especificaciones del driver",
        "Consideraciones de Diseño: Grosor de pared de 2mm, fácil montaje/desmontaje, colocación óptima de componentes",
        "Pruebas de Usuario: Observé cómo las personas interactúan con altavoces en diferentes configuraciones de habitación"
      ],
      processSteps: [
        {
          title: "Investigación Acústica",
          desc: "Estudié la propagación de ondas sonoras, especificaciones de driver del altavoz y cómo el diseño del recinto afecta la calidad del audio. Analicé requisitos de componentes internos incluyendo batería, placa de circuito y especificaciones del driver"
        },
        {
          title: "Exploración Conceptual",
          desc: "Creé moodboards explorando formas simples e interactivas. Boceté varias formas orgánicas y geométricas que pudieran acomodar el mecanismo de rotación mientras mantienen atractivo estético"
        },
        {
          title: "Modelado 3D e Ingeniería",
          desc: "Desarrollé modelos CAD en SolidWorks con arquitectura interna precisa. Diseñé sistema de ensamblaje a presión, nervios integrados para soporte estructural y grosor de pared optimizado"
        },
        {
          title: "Prototipado",
          desc: "Imprimí prototipo funcional en 3D con mecanismo de rotación operativo. Probé ensamblaje, ajuste y suavidad de rotación. Integré componentes reales de altavoz para validar rendimiento acústico"
        }
      ],
      solutions: [
        {
          title: "Sistema de Rotación 360°",
          desc: "Cuerpo esférico del altavoz descansa sobre plataforma base cóncava, permitiendo rotación suave en cualquier dirección. La junta tipo rótula proporciona posicionamiento estable mientras permite ajuste sin esfuerzo."
        },
        {
          title: "Ensamblaje Modular",
          desc: "Construcción de cuatro piezas: rejilla de tela, tapa superior, cuerpo principal y base. Conexiones a presión permiten desmontaje fácil para mantenimiento o reemplazo de componentes. No se requieren herramientas."
        },
        {
          title: "Internos Optimizados",
          desc: "Colocación cuidadosa de componentes asegura distribución de peso equilibrada. Batería posicionada baja para estabilidad, placa de circuito y driver posicionados precisamente para acústica óptima. Nervios internos proporcionan estructura sin añadir volumen."
        },
        {
          title: "Estética Minimal",
          desc: "Forma esférica limpia con controles simples. Cuerpo negro mate con base contrastante (mostrado en burdeos). Indicador LED único para estado de encendido. Rejilla de tela proporciona transparencia acústica."
        }
      ],
      technicalDetails: [
        { component: "Cuerpo Principal", detail: "Grosor de pared 2mm, polímero moldeado por inyección, nervios internos" },
        { component: "Plataforma Base", detail: "Superficie cóncava para junta esférica, fondo antideslizante" },
        { component: "Rejilla", detail: "Tela estirada sobre marco, acústicamente transparente" },
        { component: "Tapa Superior", detail: "Fijación a presión con puerto de acceso" },
        { component: "Electrónica", detail: "Placa de circuito Bluetooth, batería recargable, driver de altavoz" },
        { component: "Ensamblaje", detail: "Conexiones a presión, no se requieren tornillos" }
      ],
      results: [
        "Creé prototipo totalmente funcional con mecanismo de rotación operativo",
        "Validé rendimiento acústico con componentes reales de altavoz",
        "Desarrollé planos técnicos comprensivos e instrucciones de ensamblaje",
        "Aprendí prototipado avanzado incluyendo impresión 3D e integración electrónica",
        "Obtuve experiencia en diseño colaborativo y gestión de proyectos en grupo",
        "Equilibré con éxito diseño estético con requisitos de ingeniería acústica",
        "Creé diseño listo para consideración de fabricación"
      ]
    }
  }
};

export default function MondoCaseStudy() {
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
      <div className="relative h-[60vh] bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1545127398-14699f92334b?w=1600&q=80')] bg-cover bg-center opacity-30" />
        <div className="relative z-10 text-center px-6">
          <Badge className="mb-4 bg-red-600 text-white">
            {labels.projectInfo.role}
          </Badge>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">
            Mondo
          </h1>
          <p className="text-2xl text-gray-200">
            {language === 'en' ? '360° Rotatable Wireless Speaker' : 'Altavoz Inalámbrico Rotable 360°'}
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
            <Volume2 className="w-8 h-8 text-gray-800" />
            <h2 className="text-4xl font-bold text-gray-900">{labels.overview}</h2>
          </div>
          <p className="text-xl text-gray-600 leading-relaxed">
            {t.overview}
          </p>
        </section>

        {/* Problem Statement */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <Target className="w-8 h-8 text-gray-800" />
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
            <Users className="w-8 h-8 text-gray-800" />
            <h2 className="text-4xl font-bold text-gray-900">{labels.research}</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {t.research.map((item, index) => (
 