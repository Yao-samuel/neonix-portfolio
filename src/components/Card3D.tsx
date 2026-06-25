import React, { useState, useRef, MouseEvent } from "react";

interface Card3DProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  key?: React.Key;
}

export function Card3D({ children, className = "", style = {} }: Card3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    
    // Mouse coordinates relative to card center
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    // Normalise to -1 to 1 range
    const normalizedX = x / (rect.width / 2);
    const normalizedY = y / (rect.height / 2);

    setCoords({ x: normalizedX, y: normalizedY });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setCoords({ x: 0, y: 0 });
  };

  // Rotation settings: max tilt of 15 degrees
  const rotateX = isHovered ? -coords.y * 15 : 0;
  const rotateY = isHovered ? coords.x * 15 : 0;

  // Glare/highlight position based on mouse coordinate percentage
  const glareX = isHovered ? (coords.x + 1) * 50 : 50;
  const glareY = isHovered ? (coords.y + 1) * 50 : 50;

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative transition-all duration-200 ease-out select-none cursor-pointer ${className}`}
      style={{
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        transformStyle: "preserve-3d",
        ...style
      }}
    >
      {/* Dynamic radial spotlight reflection (glare effect) */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300 z-30"
        style={{
          opacity: isHovered ? 0.2 : 0,
          background: `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255, 255, 255, 0.9) 0%, transparent 60%)`,
        }}
      />
      
      {/* Background radial spotlight colored glow */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-500 z-0"
        style={{
          opacity: isHovered ? 0.08 : 0.02,
          background: `radial-gradient(circle at ${glareX}% ${glareY}%, #be0a46 0%, transparent 70%)`,
        }}
      />

      {children}
    </div>
  );
}
