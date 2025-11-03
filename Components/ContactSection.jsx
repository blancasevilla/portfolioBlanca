
import React, { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

const translations = {
  en: {
    title: "Let's work together",
    subtitle: "Have a project in mind? Let's create something amazing.",
    cards: [
      { title: "Email", info: "blancasevillavi@gmail.com" },
      { title: "Phone", info: "+34 650 17 86 89" },
      { title: "Location", info: "Murcia, España" }
    ],
    form: {
      nameLabel: "Name",
      namePlaceholder: "Your name",
      emailLabel: "Email",
      emailPlaceholder: "your@email.com",
      messageLabel: "Message",
      messagePlaceholder: "Tell me about your project...",
      submit: "Send Message"
    },
    successMessage: "Message sent! I'll get back to you soon."
  },
  es: {
    title: "Trabajemos juntos",
    subtitle: "¿Tienes un proyecto en mente? Creemos algo increíble.",
    cards: [
      { title: "Email", info: "blancasevillavi@gmail.com" },
      { title: "Teléfono", info: "+34 650 17 86 89" },
      { title: "Ubicación", info: "Murcia, España" }
    ],
    form: {
      nameLabel: "Nombre",
      namePlaceholder: "Tu nombre",
      emailLabel: "Email",
      emailPlaceholder: "tu@email.com",
      messageLabel: "Mensaje",
      messagePlaceholder: "Cuéntame sobre tu proyecto...",
      submit: "Enviar Mensaje"
    },
    successMessage: "¡Mensaje enviado! Te responderé pronto."
  }
};

export default function ContactSection({ language = "en" }) {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success(t.successMessage);
    setFormData({ name: "", email: "", message: "" });
  };

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const t = translations[language];

  return (
    <div ref={sectionRef} className="max-w-7xl mx-auto">
      <div className="grid md:grid-cols-2 gap-16 md:gap-24">
        {/* Left Side - Title & Contact Info */}
        <div>
          <h2 className={`text-5xl md:text-7xl font-bold mb-12 text-white transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            {t.title}
          </h2>
          
          <div className="space-y-8">
