import { motion, AnimatePresence } from "motion/react";
import { Play, Instagram, ArrowRight, Menu, Shield, Sparkles, Cpu, CheckCircle2, ArrowUpRight, Code, Terminal, Globe, ArrowUp } from "lucide-react";
import { useState, useEffect } from "react";
import { Card3D } from "./components/Card3D";
import { Carousel3D } from "./components/Carousel3D";

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedSolution, setSelectedSolution] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;
      if (scrollPosition > 350) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    document.documentElement.scrollTo({ top: 0, behavior: "smooth" });
    document.body.scrollTo({ top: 0, behavior: "smooth" });
  };

  const solutions = [
    {
      id: "01",
      title: "Nous innovons",
      subtitle: "R&D numérique sur mesure et ingénierie haute vélocité",
      icon: Sparkles,
      description: "Nous concevons et développons des architectures logicielles sur mesure, des systèmes web de pointe et des applications haute performance conçues pour devancer la concurrence. Notre approche de développement allie rapidité et normes d'ingénierie rigoureuses.",
      benefits: [
        "Frameworks web et micro-frontends à ultra-basse latence",
        "Génération de code assistée par IA et outils de développement modernes",
        "Prototypage à haute vélocité avec des bases de code TypeScript robustes"
      ],
      metricLabel: "Amélioration moyenne de la vitesse",
      metricValue: "+150%",
      color: "#be0a46",
    },
    {
      id: "02",
      title: "Nous sécurisons",
      subtitle: "Infrastructure cryptographique et cybernétique de nouvelle génération",
      icon: Shield,
      description: "La sécurité n'est pas une réflexion après coup ; elle est tissée au cœur même de nos applications. Nous construisons des passerelles cloud sécurisées, mettons en œuvre une isolation multi-locataire et construisons des défenses résilientes pour garantir la protection de vos actifs contre les vecteurs de menace modernes.",
      benefits: [
        "Règles de sécurité Firebase, OAuth2 et PKCE avancées",
        "Chiffrement de bout en bout des charges utiles et transit sécurisé",
        "Audits de sécurité automatisés rigoureux et analyse statique"
      ],
      metricLabel: "Taux d'atténuation des menaces",
      metricValue: "99.999%",
      color: "#7a0424",
    },
    {
      id: "03",
      title: "Nous transformons",
      subtitle: "Infrastructure sans serveur évolutive et modernisation",
      icon: Cpu,
      description: "Transformez vos architectures monolithiques à goulots d'étranglement en plateformes sans serveur hautement optimisées, à mise à l'échelle automatique et décentralisées. Nous exploitons la conteneurisation moderne et l'hébergement en périphérie (edge) pour rendre vos solutions ultra-rapides à l'échelle mondiale.",
      benefits: [
        "Serveurs cloud routés en périphérie et réseaux de diffusion de contenu",
        "Infrastructure as Code (IaC) avec retours en arrière instantanés",
        "Orchestration optimisée des ressources pour réduire les coûts d'hébergement"
      ],
      metricLabel: "Réduction des coûts opérationnels",
      metricValue: "-75%",
      color: "#d91252",
    }
  ];

  return (
    <div className="bg-black text-white font-sans selection:bg-[#be0a46] selection:text-white overflow-x-hidden scroll-smooth">
      
      {/* SECTION 1: HERO (Immersive Full Screen with Video Background) */}
      <section className="relative min-h-screen flex flex-col justify-between">
        {/* BACKGROUND VIDEO */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none"
        >
          <source src="https://files.catbox.moe/fpdnnk.mp4" type="video/mp4" />
        </video>

        {/* HEADER NAVIGATION */}
        <header className="relative w-full max-w-7xl mx-auto px-6 md:px-12 py-8 flex items-center justify-between z-50">
          <nav className="hidden md:flex items-center space-x-12">
            {[
              { id: "home", label: "Accueil" },
              { id: "about", label: "À propos" },
              { id: "services", label: "Services" },
              { id: "clients", label: "Clients" }
            ].map((link) => (
              <a
                key={link.id}
                href={link.id === "services" ? "#services" : `#${link.id}`}
                className="text-[#a3a3a3] hover:text-white text-[15px] font-medium tracking-wide transition-colors duration-300 relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#be0a46] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Mobile menu toggle (only visible on mobile) */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white hover:text-[#be0a46] transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>

          {/* MENU BUTTON (Capsule with Gradient and Division) */}
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })}
            className="flex items-center bg-gradient-to-r from-[#be0a46] to-[#7a0424] hover:from-[#d91252] hover:to-[#91052c] text-white rounded-full py-3 px-6 shadow-lg shadow-[#be0a46]/20 transition-all duration-300 cursor-pointer group"
          >
            <span className="text-[15px] font-medium tracking-wide pr-4">Menu</span>
            <div className="w-[1px] h-4 bg-white/30 self-center" />
            <span className="text-[15px] font-medium tracking-widest pl-4 flex space-x-1 group-hover:translate-x-0.5 transition-transform duration-300">
              <span>•</span>
              <span>•</span>
            </span>
          </motion.button>
        </header>

        {/* MOBILE NAV MENU (Slide-down) */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-24 left-0 w-full bg-black/95 border-b border-[#be0a46]/20 py-6 px-8 flex flex-col space-y-4 md:hidden z-40"
          >
            {[
              { id: "home", label: "Accueil" },
              { id: "about", label: "À propos" },
              { id: "services", label: "Services" },
              { id: "clients", label: "Clients" }
            ].map((link) => (
              <a
                key={link.id}
                href={link.id === "services" ? "#services" : `#${link.id}`}
                onClick={() => setIsMenuOpen(false)}
                className="text-gray-300 hover:text-white text-lg font-medium transition-colors"
              >
                {link.label}
              </a>
            ))}
          </motion.div>
        )}

        {/* HERO HERO BODY */}
        <main className="relative w-full max-w-7xl mx-auto px-6 md:px-12 flex-grow flex flex-col justify-center py-12 md:py-20 z-10">
          <div className="max-w-2xl flex flex-col space-y-8">
            
            {/* BRAND LOGO SVG (NEONIX) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="w-[280px] sm:w-[360px] md:w-[420px]"
            >
              <svg
                viewBox="0 0 380 70"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-auto drop-shadow-[0_0_15px_rgba(190,10,70,0.15)]"
              >
                {/* N */}
                <path
                  d="M 15,65 L 15,10 L 55,65 L 55,10"
                  stroke="white"
                  strokeWidth="11"
                  strokeLinecap="square"
                  strokeLinejoin="miter"
                />
                {/* E */}
                <path
                  d="M 125,10 L 80,10 L 80,65 L 125,65 M 80,37.5 L 115,37.5"
                  stroke="white"
                  strokeWidth="11"
                  strokeLinecap="square"
                  strokeLinejoin="miter"
                />
                {/* O */}
                <rect
                  x="145"
                  y="10"
                  width="55"
                  height="55"
                  rx="15"
                  fill="none"
                  stroke="white"
                  strokeWidth="11"
                  strokeLinejoin="miter"
                />
                {/* N */}
                <path
                  d="M 220,65 L 220,10 L 260,65 L 260,10"
                  stroke="white"
                  strokeWidth="11"
                  strokeLinecap="square"
                  strokeLinejoin="miter"
                />
                {/* I */}
                <path
                  d="M 290,10 L 290,65"
                  stroke="white"
                  strokeWidth="11"
                  strokeLinecap="square"
                />
                {/* X */}
                {/* White Diagonal (Top-Left to Bottom-Right) */}
                <path
                  d="M 315,10 L 365,65"
                  stroke="white"
                  strokeWidth="11"
                  strokeLinecap="square"
                />
                {/* Crimson Diagonal (Bottom-Left to Top-Right) */}
                <path
                  d="M 315,65 L 365,10"
                  stroke="#be0a46"
                  strokeWidth="11"
                  strokeLinecap="square"
                />
              </svg>
            </motion.div>

            {/* SUBTITLE */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="text-[#cccccc] text-base md:text-[18px] font-normal leading-relaxed tracking-wide max-w-[560px]"
            >
              Nous innovons. Nous sécurisons. Nous transformons. Entrez dans l'avenir grâce à nos solutions de pointe.
            </motion.p>

            {/* CALL TO ACTIONS */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              className="flex flex-col sm:flex-row items-start sm:items-center space-y-6 sm:space-y-0 sm:space-x-8 pt-4"
            >
              {/* Discover Button */}
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })}
                className="flex items-center bg-gradient-to-r from-[#be0a46] to-[#7a0424] hover:from-[#d91252] hover:to-[#91052c] text-white rounded-full py-4 px-8 shadow-lg shadow-[#be0a46]/20 transition-all duration-300 cursor-pointer group"
              >
                <span className="text-[16px] font-medium tracking-wide pr-6">Découvrir</span>
                <span className="text-[16px] font-medium tracking-widest flex space-x-1 group-hover:translate-x-1 transition-transform duration-300">
                  <span>•</span>
                  <span>•</span>
                </span>
              </motion.button>

              {/* Connect Discord Button */}
              <a
                href="https://discord.gg"
                target="_blank"
                rel="noreferrer"
                className="flex items-center space-x-4 group cursor-pointer"
              >
                <div className="w-14 h-14 rounded-full border border-[#be0a46] flex items-center justify-center text-[#be0a46] group-hover:bg-[#be0a46] group-hover:text-white transition-all duration-300">
                  <svg
                    viewBox="0 0 24 24"
                    className="w-6 h-6 fill-current"
                  >
                    <path d="M19.27 4.73a15.44 15.44 0 0 0-3.8-1.18.05.05 0 0 0-.05.02 10.7 10.7 0 0 0-.47.97 14.25 14.25 0 0 0-5.9 0 10.7 10.7 0 0 0-.47-.97.05.05 0 0 0-.05-.02 15.44 15.44 0 0 0-3.8 1.18.05.05 0 0 0-.02.02A16.2 16.2 0 0 0 2 16.82a.05.05 0 0 0 .02.04 15.65 15.65 0 0 0 4.7 2.33.05.05 0 0 0 .06-.02 11.09 11.09 0 0 0 .97-1.57.05.05 0 0 0-.03-.07 10.24 10.24 0 0 1-1.48-.7.05.05 0 0 1-.01-.08c.1-.07.2-.15.3-.23a.05.05 0 0 1 .05-.01c3.1 1.41 6.44 1.41 9.5 0a.05.05 0 0 1 .06.01c.1.08.2.16.3.23a.05.05 0 0 1-.01.08 10.12 10.12 0 0 1-1.48.7.05.05 0 0 0-.03.07 11.23 11.23 0 0 0 .97 1.57.05.05 0 0 0 .06.02 15.6 15.6 0 0 0 4.7-2.33.05.05 0 0 0 .02-.04 16.2 16.2 0 0 0-2.65-12.07.05.05 0 0 0-.02-.02zM9.67 13.52c-.93 0-1.7-.85-1.7-1.89s.75-1.89 1.7-1.89 1.7.85 1.7 1.89-.75 1.89-1.7 1.89zm4.66 0c-.93 0-1.7-.85-1.7-1.89s.75-1.89 1.7-1.89 1.7.85 1.7 1.89-.75 1.89-1.7 1.89z" />
                  </svg>
                </div>
                <span className="text-white text-[15px] font-medium tracking-wide group-hover:text-[#be0a46] transition-colors duration-300">
                  Rejoignez-nous
                </span>
              </a>
            </motion.div>
          </div>
        </main>

        {/* FOOTER BOTTOM BAR */}
        <footer className="relative w-full border-t border-[#be0a46]/20 bg-black/60 backdrop-blur-md z-10">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 items-stretch">
            
            {/* PLAY TRAILER COLUMN */}
            <div className="md:col-span-3 p-6 md:p-8 flex items-center justify-start border-b md:border-b-0 md:border-r border-[#be0a46]/20 group cursor-pointer">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="w-14 h-14 rounded-full bg-gradient-to-r from-[#be0a46] to-[#7a0424] flex items-center justify-center mr-4 shadow-md shadow-[#be0a46]/10"
              >
                <Play className="w-5 h-5 fill-white text-white translate-x-0.5" />
              </motion.div>
              <span className="text-white text-xs md:text-sm font-semibold tracking-widest uppercase group-hover:text-[#be0a46] transition-colors duration-300">
                VOIR LA BANDE-ANNONCE
              </span>
            </div>

            {/* CARD 1 COLUMN */}
            <div className="md:col-span-4 p-6 md:p-8 flex items-start space-x-4 border-b md:border-b-0 md:border-r border-[#be0a46]/20">
              <div className="w-8 h-8 rounded-full border border-[#be0a46] flex items-center justify-center shrink-0">
                <span className="text-white text-xs font-semibold">1</span>
              </div>
              <p className="text-gray-400 text-xs leading-relaxed max-w-sm">
                Fournir des solutions numériques innovantes et sécurisées permettant aux entreprises d'exceller et de s'adapter dans un monde technologique en constante évolution.
              </p>
            </div>

            {/* CARD 2 COLUMN WITH ARROW */}
            <div className="md:col-span-3 p-6 md:p-8 flex items-start space-x-4">
              <div className="w-8 h-8 rounded-full border border-[#be0a46] flex items-center justify-center shrink-0">
                <span className="text-white text-xs font-semibold">2</span>
              </div>
              <div className="flex-grow flex items-end justify-between">
                <p className="text-gray-400 text-xs leading-relaxed max-w-xs pr-4">
                  Être un leader mondial de l'innovation numérique, pionnier de technologies et d'expériences fluides et sécurisées qui renforcent le potentiel humain dans le monde entier.
                </p>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })}
                  className="w-8 h-8 rounded-full border border-[#be0a46] flex items-center justify-center text-white hover:bg-[#be0a46] transition-all duration-300 shrink-0 cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>
            </div>

            {/* SOCIAL MEDIA COLUMN */}
            <div className="md:col-span-2 p-6 md:p-8 flex items-center justify-center md:justify-end space-x-8 border-t md:border-t-0 border-[#be0a46]/20 bg-black/40">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="text-gray-400 hover:text-white transition-colors duration-300 text-lg font-medium"
              >
                f
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="text-gray-400 hover:text-white transition-colors duration-300 text-base font-medium"
              >
                in
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="text-gray-400 hover:text-white transition-colors duration-300 flex items-center justify-center"
              >
                <Instagram className="w-[18px] h-[18px]" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="text-gray-400 hover:text-white transition-colors duration-300 text-base font-bold"
              >
                X
              </a>
            </div>

          </div>
        </footer>
      </section>

      {/* SECTION 2: CUTTING-EDGE SOLUTIONS */}
      <section id="services" className="relative min-h-screen bg-[#050505] text-white py-24 md:py-32 flex flex-col justify-center border-t border-[#be0a46]/10 z-10">
        
        {/* Decorative Grid Light leaks & Accents */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.005)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.005)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none opacity-40" />
        <div className="absolute top-0 left-1/4 w-[350px] h-[350px] bg-[#be0a46]/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[#be0a46]/3 rounded-full blur-[140px] pointer-events-none" />

        <div className="relative w-full max-w-7xl mx-auto px-6 md:px-12">
          
          {/* Section Header */}
          <div className="max-w-3xl mb-16 md:mb-24">
            <span className="font-mono text-xs uppercase tracking-widest text-[#be0a46] block mb-3 font-semibold">
              // SOLUTIONS & COMPÉTENCES
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-medium tracking-tight text-white mb-6">
              Architecturer des systèmes à haute vélocité. <span className="text-[#be0a46]">Sécurisés garantis.</span>
            </h2>
            <p className="text-gray-400 text-base md:text-lg leading-relaxed max-w-2xl">
              Des développements sur mesure ultra-rapides aux réseaux d'infrastructure impénétrables, nos compétences techniques approfondies permettent aux entreprises modernes d'opérer avec efficacité et confiance.
            </p>
          </div>

          {/* 3D Cyberpunk Showcase Carousel exactly like reference */}
          <div className="mb-20">
            <Carousel3D />
          </div>

          {/* Interactive Bento Showcase Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Left Column: Solutions List Selector */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
              <div className="space-y-4">
                {solutions.map((sol, index) => {
                  const SolIcon = sol.icon;
                  const isSelected = selectedSolution === index;
                  return (
                    <Card3D
                      key={sol.id}
                      className="w-full"
                    >
                      <div
                        onClick={() => setSelectedSolution(index)}
                        className={`p-6 rounded-2xl cursor-pointer border transition-all duration-300 relative overflow-hidden group h-full ${
                          isSelected
                            ? "bg-[#120106]/40 border-[#be0a46]/40 shadow-md shadow-[#be0a46]/5"
                            : "bg-black/20 border-white/5 hover:border-white/10 hover:bg-white/5"
                        }`}
                        style={{ transformStyle: "preserve-3d" }}
                      >
                        {/* Glowing highlight indicator */}
                        {isSelected && (
                          <div className="absolute top-0 left-0 w-1 h-full bg-[#be0a46]" />
                        )}

                        <div className="flex items-center justify-between" style={{ transform: "translateZ(25px)" }}>
                          <div className="flex items-center space-x-4">
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center border transition-all duration-300 ${
                              isSelected 
                                ? "border-[#be0a46] bg-[#be0a46]/10 text-[#be0a46]" 
                                : "border-white/10 text-gray-400 group-hover:text-white group-hover:border-white/20"
                            }`} style={{ transform: "translateZ(10px)" }}>
                              <SolIcon className="w-5 h-5" />
                            </div>
                            <div style={{ transform: "translateZ(15px)" }}>
                              <span className="font-mono text-xs text-[#be0a46] block font-bold mb-0.5">
                                {sol.id}
                              </span>
                              <h3 className="text-lg font-medium text-white tracking-wide">
                                {sol.title}
                              </h3>
                            </div>
                          </div>
                          
                          <ArrowRight className={`w-5 h-5 transition-transform duration-300 ${
                            isSelected 
                              ? "text-[#be0a46] translate-x-1" 
                              : "text-gray-600 group-hover:text-gray-400"
                          }`} style={{ transform: "translateZ(20px)" }} />
                        </div>
                      </div>
                    </Card3D>
                  );
                })}
              </div>

              {/* Extra technical specifications tag card */}
              <Card3D className="mt-4">
                <div className="p-6 rounded-2xl bg-gradient-to-br from-[#120106] to-black border border-[#be0a46]/10 h-full" style={{ transformStyle: "preserve-3d" }}>
                  <div className="flex items-center space-x-2 text-white/90 font-mono text-xs mb-3" style={{ transform: "translateZ(20px)" }}>
                    <Terminal className="w-4 h-4 text-[#be0a46]" />
                    <span>TÉLÉMÉTRIE D'INFRASTRUCTURE COMMUNE</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4" style={{ transform: "translateZ(15px)" }}>
                    <div>
                      <span className="text-[10px] text-gray-500 block uppercase">MOTEURS</span>
                      <span className="text-white text-xs font-mono font-semibold">React, Vite, ESM</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-gray-500 block uppercase">LATENCE</span>
                      <span className="text-[#be0a46] text-xs font-mono font-semibold">Moins de 12ms global</span>
                    </div>
                  </div>
                </div>
              </Card3D>
            </div>

            {/* Right Column: Dynamic Content Detail Panel */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedSolution}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                  className="h-full"
                >
                  <Card3D className="h-full p-8 md:p-12 rounded-3xl bg-gradient-to-b from-[#0e0e0e] to-black border border-white/5 flex flex-col justify-between relative overflow-hidden shadow-2xl">
                    {/* Decorative glowing gradient sphere in detail card */}
                    <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-[#be0a46]/5 rounded-full blur-[60px] pointer-events-none" />

                    <div className="space-y-8" style={{ transform: "translateZ(40px)", transformStyle: "preserve-3d" }}>
                      {/* Header line */}
                      <div className="flex items-center justify-between" style={{ transform: "translateZ(20px)" }}>
                        <span className="font-mono text-xs text-gray-500 tracking-wider">
                          MODULE DE CAPACITÉ NEONIX
                        </span>
                        <div className="flex items-center space-x-1 px-3 py-1 rounded-full border border-white/10 bg-white/5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#be0a46] animate-pulse" />
                          <span className="font-mono text-[10px] text-gray-400 uppercase tracking-wide">ACTIF</span>
                        </div>
                      </div>

                      {/* Titles */}
                      <div style={{ transform: "translateZ(30px)" }}>
                        <h3 className="text-2xl md:text-3xl font-display font-medium text-white mb-2">
                          {solutions[selectedSolution].title}
                        </h3>
                        <p className="text-[#be0a46] text-sm font-semibold tracking-wide">
                          {solutions[selectedSolution].subtitle}
                        </p>
                      </div>

                      {/* Description Paragraph */}
                      <p className="text-gray-400 text-[15px] leading-relaxed" style={{ transform: "translateZ(25px)" }}>
                        {solutions[selectedSolution].description}
                      </p>

                      {/* Benefits List */}
                      <div className="space-y-3 pt-2" style={{ transform: "translateZ(35px)" }}>
                        <span className="font-mono text-[11px] text-gray-500 block uppercase tracking-widest">
                          Avantages clés :
                        </span>
                        {solutions[selectedSolution].benefits.map((benefit, bIdx) => (
                          <div key={bIdx} className="flex items-start space-x-3 text-sm text-gray-300">
                            <CheckCircle2 className="w-5 h-5 text-[#be0a46] shrink-0 mt-0.5" />
                            <span>{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Metrics footer section of the detail card */}
                    <div className="border-t border-white/5 pt-8 mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6 items-center" style={{ transform: "translateZ(45px)", transformStyle: "preserve-3d" }}>
                      <div style={{ transform: "translateZ(25px)" }}>
                        <span className="text-gray-500 text-xs block mb-1">
                          {solutions[selectedSolution].metricLabel}
                        </span>
                        <span className="text-3xl md:text-4xl font-display font-bold text-white tracking-tight">
                          {solutions[selectedSolution].metricValue}
                        </span>
                      </div>

                      <div className="flex justify-start sm:justify-end" style={{ transform: "translateZ(30px)" }}>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="flex items-center space-x-2 bg-white/5 hover:bg-[#be0a46]/20 border border-white/10 hover:border-[#be0a46]/40 text-white rounded-full py-3 px-6 transition-colors duration-300 cursor-pointer"
                        >
                          <span className="text-xs font-semibold uppercase tracking-wider">Configurer la pile</span>
                          <ArrowUpRight className="w-4 h-4 text-[#be0a46]" />
                        </motion.button>
                      </div>
                    </div>

                  </Card3D>
                </motion.div>
              </AnimatePresence>
            </div>

          </div>

          {/* Interactive micro-action below the grid */}
          <div className="mt-16 p-8 rounded-3xl bg-gradient-to-r from-black via-[#0d0104] to-black border border-[#be0a46]/20 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-full border border-[#be0a46]/30 bg-[#be0a46]/5 flex items-center justify-center text-[#be0a46]">
                <Globe className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-base font-semibold tracking-wide">Prêt à concevoir votre évolution numérique ?</h4>
                <p className="text-xs text-gray-400">Contactez-nous directement ou rejoignez notre communauté d'ingénieurs performance.</p>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
              <button 
                onClick={() => alert("Merci pour votre intérêt ! Connexion initiée.")}
                className="bg-[#be0a46] hover:bg-[#d91252] text-white rounded-full py-3 px-6 text-xs font-semibold uppercase tracking-widest transition-colors duration-300 cursor-pointer text-center"
              >
                Démarrer une consultation gratuite
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 3: FOOTER (EXACTLY MATCHING THE REFERENCE) */}
      <footer className="bg-[#070707] text-white border-t border-neutral-900 pt-16 pb-12 relative z-10 font-sans">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          {/* Part 1: Contact highlights (bordered top & bottom) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-8 border-t border-b border-neutral-900">
            {/* Find us Column */}
            <div className="space-y-1">
              <h4 className="text-white text-lg font-bold tracking-wide">Nous trouver</h4>
              <p className="text-gray-400 text-sm">Abidjan</p>
            </div>
            {/* Call us Column */}
            <div className="space-y-1">
              <h4 className="text-white text-lg font-bold tracking-wide">Nous appeler</h4>
              <p className="text-gray-400 text-sm">0769991089</p>
            </div>
            {/* Mail us Column */}
            <div className="space-y-1">
              <h4 className="text-white text-lg font-bold tracking-wide">Nous écrire</h4>
              <p className="text-gray-400 text-sm">yaodadysamuelulrich@gmail.com</p>
            </div>
          </div>

          {/* Part 2: Main Footer Body */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 py-16">
            
            {/* Left Column (Brand + Desc + Follow) */}
            <div className="lg:col-span-5 space-y-8">
              <div className="flex items-center space-x-4">
                <span className="text-[64px] font-black tracking-tighter text-white leading-none">YS</span>
              </div>
              
              <p className="text-gray-400 text-sm leading-relaxed max-w-md">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut consectetur adipiscing elit. Lorem ipsum dolor sit amet.
              </p>

              <div className="space-y-3 pt-2">
                <h5 className="text-white text-base font-bold tracking-wide">Nous suivre</h5>
                <div className="flex items-center space-x-6 text-sm text-gray-400 font-medium">
                  <a href="#facebook" className="hover:text-[#be0a46] transition-colors duration-300">Facebook</a>
                  <a href="#twitter" className="hover:text-[#be0a46] transition-colors duration-300">Twitter</a>
                  <a href="#google" className="hover:text-[#be0a46] transition-colors duration-300">Google+</a>
                </div>
              </div>
            </div>

            {/* Middle Column (Useful Links) */}
            <div className="lg:col-span-4 space-y-8">
              <h5 className="text-white text-lg font-bold tracking-wide relative pb-2 after:absolute after:bottom-0 after:left-0 after:w-12 after:h-[2px] after:bg-[#be0a46]">
                Liens utiles
              </h5>
              
              <div className="grid grid-cols-2 gap-y-3 gap-x-4 pt-2">
                <div className="flex flex-col space-y-3 text-sm">
                  <a href="#home" className="text-gray-400 hover:text-[#be0a46] transition-colors duration-300">Accueil</a>
                  <a href="#services" className="text-gray-400 hover:text-[#be0a46] transition-colors duration-300">Services</a>
                  <a href="#contact" className="text-gray-400 hover:text-[#be0a46] transition-colors duration-300">Contact</a>
                  <a href="#our-services" className="text-gray-400 hover:text-[#be0a46] transition-colors duration-300">Nos services</a>
                  <a href="#contact-us" className="text-gray-400 hover:text-[#be0a46] transition-colors duration-300">Nous contacter</a>
                </div>
                <div className="flex flex-col space-y-3 text-sm">
                  <a href="#about" className="text-gray-400 hover:text-[#be0a46] transition-colors duration-300">À propos</a>
                  <a href="#portfolio" className="text-gray-400 hover:text-[#be0a46] transition-colors duration-300">Portfolio</a>
                  <a href="#about-us" className="text-gray-400 hover:text-[#be0a46] transition-colors duration-300">À propos de nous</a>
                  <a href="#expert-team" className="text-gray-400 hover:text-[#be0a46] transition-colors duration-300">Équipe d'experts</a>
                  <a href="#latest-news" className="text-gray-400 hover:text-[#be0a46] transition-colors duration-300">Actualités</a>
                </div>
              </div>
            </div>

            {/* Right Column (Subscribe) */}
            <div className="lg:col-span-3 space-y-6">
              <h5 className="text-white text-lg font-bold tracking-wide relative pb-2 after:absolute after:bottom-0 after:left-0 after:w-12 after:h-[2px] after:bg-[#be0a46]">
                S'abonner
              </h5>
              
              <p className="text-gray-400 text-sm leading-relaxed">
                Ne manquez pas de vous abonner à nos nouveaux flux. Veuillez remplir le formulaire ci-dessous.
              </p>

              {/* Subscribe Input Form with Red Accent */}
              <form 
                onSubmit={(e) => { e.preventDefault(); alert('Inscription réussie !'); }} 
                className="relative flex items-stretch bg-neutral-900 border border-neutral-800 rounded overflow-hidden focus-within:border-[#be0a46] transition-colors duration-300"
              >
                <input 
                  type="email" 
                  placeholder="Adresse e-mail" 
                  required
                  className="w-full bg-transparent px-4 py-3.5 text-sm text-white placeholder-neutral-500 focus:outline-none"
                />
                <button 
                  type="submit"
                  className="bg-[#be0a46] hover:bg-[#d91252] text-white px-5 transition-colors duration-300 flex items-center justify-center cursor-pointer"
                >
                  <ArrowRight className="w-5 h-5" />
                </button>
              </form>
            </div>

          </div>

          {/* Part 3: Copyright and Legal links */}
          <div className="border-t border-neutral-900 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
            <span>
              © 2026 Dady Samuel Ulrich Yao | Développeur Full Stack. Tous droits réservés.
            </span>
            <div className="flex items-center space-x-6">
              <a href="#home" className="hover:text-[#be0a46] transition-colors duration-300">Accueil</a>
              <a href="#terms" className="hover:text-[#be0a46] transition-colors duration-300">Conditions</a>
              <a href="#privacy" className="hover:text-[#be0a46] transition-colors duration-300">Confidentialité</a>
              <a href="#policy" className="hover:text-[#be0a46] transition-colors duration-300">Politique</a>
              <a href="#contact" className="hover:text-[#be0a46] transition-colors duration-300">Contact</a>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
