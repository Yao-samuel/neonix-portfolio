import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Sparkles, Eye } from "lucide-react";

export interface CarouselCardItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  accentColor: string;
}

const DEFAULT_CARDS: CarouselCardItem[] = [
  {
    id: "soc-surveillance",
    title: "SOC 24/7 & Détection",
    category: "CYBERSÉCURITÉ ACTIVE",
    imageUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80",
    accentColor: "#be0a46"
  },
  {
    id: "zero-trust-infra",
    title: "Architecture Zero-Trust",
    category: "SÉCURITÉ DES RÉSEAUX",
    imageUrl: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
    accentColor: "#3b82f6"
  },
  {
    id: "it-helpdesk",
    title: "Support IT & Helpdesk",
    category: "ASSISTANCE N1 / N2 / N3",
    imageUrl: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=800&q=80",
    accentColor: "#10b981"
  },
  {
    id: "anti-ransomware",
    title: "Protection Anti-Ransomware",
    category: "DÉFENSE ENDPOINT",
    imageUrl: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
    accentColor: "#be0a46"
  },
  {
    id: "pentest-audit",
    title: "Audit & Tests d'Intrusion",
    category: "PENTESTING & CONFORMITÉ",
    imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
    accentColor: "#f59e0b"
  },
  {
    id: "backup-pca",
    title: "Sauvegarde & PRA / PCA",
    category: "RÉSILIENCE DES SI",
    imageUrl: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=800&q=80",
    accentColor: "#06b6d4"
  },
  {
    id: "supervision-mco",
    title: "Supervision Infrastructure",
    category: "MAINTENANCE OPÉRATIONNELLE",
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    accentColor: "#8b5cf6"
  }
];

export function Carousel3D({ cards = DEFAULT_CARDS }: { cards?: CarouselCardItem[] }) {
  const [activeIndex, setActiveIndex] = useState(Math.floor(cards.length / 2));

  const handlePrev = () => {
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : cards.length - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev < cards.length - 1 ? prev + 1 : 0));
  };

  return (
    <div className="relative w-full py-12 overflow-hidden select-none">
      
      {/* 3D Stage / Cylinder Viewport */}
      <div className="relative flex items-center justify-center min-h-[460px] md:min-h-[580px] perspective-[1400px]">
        <div 
          className="relative w-full flex items-center justify-center transform-style-3d transition-transform duration-700 ease-out"
        >
          {cards.map((card, idx) => {
            // Calculate relative position (-3 to +3)
            let offset = idx - activeIndex;

            // Handle shortest loop wrap around for visual smoothness if needed
            if (offset > Math.floor(cards.length / 2)) {
              offset -= cards.length;
            } else if (offset < -Math.floor(cards.length / 2)) {
              offset += cards.length;
            }

            const isActive = offset === 0;
            const absOffset = Math.abs(offset);

            // Compute exact 3D cylinder/concave arc transformation
            // Cards angle inward toward the viewer center
            const translateX = offset * 210; // spacing between cards
            const translateZ = isActive ? 120 : -absOffset * 95;
            const rotateY = -offset * 24; // negative so left cards face right, right cards face left
            const scale = isActive ? 1.05 : Math.max(0.75, 1 - absOffset * 0.08);
            const opacity = absOffset > 3 ? 0 : 1;

            return (
              <div
                key={card.id}
                onClick={() => setActiveIndex(idx)}
                className={`absolute transition-all duration-700 cubic-bezier(0.25, 1, 0.5, 1) cursor-pointer rounded-[28px] overflow-hidden ${
                  isActive
                    ? "z-40 border-2 border-[#be0a46] shadow-[0_0_50px_rgba(190,10,70,0.35)] ring-4 ring-[#be0a46]/20"
                    : "z-10 border border-white/20 hover:border-white/40 shadow-2xl brightness-[0.65] hover:brightness-90"
                }`}
                style={{
                  width: "280px",
                  height: "420px",
                  transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                  opacity,
                  transformStyle: "preserve-3d",
                  boxShadow: isActive ? "0 25px 60px -15px rgba(0,0,0,0.9), 0 0 40px rgba(190,10,70,0.4)" : "0 20px 40px rgba(0,0,0,0.8)"
                }}
              >
                {/* Background Image */}
                <img
                  src={card.imageUrl}
                  alt={card.title}
                  className="w-full h-full object-cover pointer-events-none transform scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />

                {/* Cyberpunk Dotted / Mesh Overlay Texture simulating the reference */}
                <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.15)_1px,transparent_1px)] [background-size:8px_8px] pointer-events-none opacity-40 mix-blend-overlay" />

                {/* Dark Gradient Shading at bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-80" />

                {/* Metallic Gloss Reflection */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-white/5 pointer-events-none" />

                {/* Card Info Overlay */}
                <div className={`absolute bottom-0 inset-x-0 p-6 flex flex-col justify-end transition-opacity duration-300 ${isActive ? "opacity-100" : "opacity-60"}`}>
                  <div className="flex items-center space-x-2 mb-2">
                    <span 
                      className="w-2 h-2 rounded-full animate-ping" 
                      style={{ backgroundColor: card.accentColor }} 
                    />
                    <span className="font-mono text-[10px] text-gray-300 font-bold uppercase tracking-widest">
                      {card.category}
                    </span>
                  </div>
                  <h4 className="text-white text-xl font-display font-bold tracking-tight leading-snug">
                    {card.title}
                  </h4>

                  {isActive && (
                    <div className="mt-3 flex items-center space-x-2 text-xs font-semibold text-[#be0a46]">
                      <Eye className="w-3.5 h-3.5" />
                      <span className="tracking-wider uppercase">VUE ACTIVE</span>
                    </div>
                  )}
                </div>

                {/* Center Vertical Split Light line (cyber cyberpunk aesthetic) */}
                {isActive && (
                  <div className="absolute top-0 bottom-0 left-1/2 w-[2px] bg-gradient-to-b from-transparent via-[#be0a46] to-transparent opacity-75 blur-[1px] pointer-events-none" />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Navigation Controls Bar */}
      <div className="flex items-center justify-center space-x-6 mt-6 relative z-50">
        <button
          onClick={handlePrev}
          aria-label="Carte précédente"
          className="w-12 h-12 rounded-full border border-white/10 bg-white/5 hover:bg-[#be0a46] hover:border-[#be0a46] text-white flex items-center justify-center transition-all duration-300 cursor-pointer shadow-lg hover:scale-110 active:scale-95 group"
        >
          <ChevronLeft className="w-6 h-6 group-hover:-translate-x-0.5 transition-transform" />
        </button>

        {/* Pagination Dots indicator */}
        <div className="flex items-center space-x-2 px-4 py-2 rounded-full bg-black/60 border border-white/10 backdrop-blur-md">
          {cards.map((card, i) => (
            <button
              key={card.id}
              onClick={() => setActiveIndex(i)}
              aria-label={`Aller à la carte ${i + 1}`}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                activeIndex === i ? "w-8 bg-[#be0a46]" : "w-2 bg-gray-600 hover:bg-gray-400"
              }`}
            />
          ))}
        </div>

        <button
          onClick={handleNext}
          aria-label="Carte suivante"
          className="w-12 h-12 rounded-full border border-white/10 bg-white/5 hover:bg-[#be0a46] hover:border-[#be0a46] text-white flex items-center justify-center transition-all duration-300 cursor-pointer shadow-lg hover:scale-110 active:scale-95 group"
        >
          <ChevronRight className="w-6 h-6 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>

      {/* Instruction Tip */}
      <div className="text-center mt-4 text-gray-500 font-mono text-xs flex items-center justify-center space-x-2">
        <Sparkles className="w-3.5 h-3.5 text-[#be0a46]" />
        <span>CLIQUEZ SUR UNE CARTE OU UTILISEZ LES FLÈCHES POUR PIVOTER LE CYLINDRE 3D</span>
      </div>

    </div>
  );
}
