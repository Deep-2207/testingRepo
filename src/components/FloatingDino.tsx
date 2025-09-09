import { useEffect, useState } from 'react';

interface DinoProps {
  delay?: number;
  duration?: number;
}

const FloatingDino = ({ delay = 0, duration = 3 }: DinoProps) => {
  const [position, setPosition] = useState({
    x: Math.random() * 80 + 10, // 10% to 90% of screen width
    y: Math.random() * 80 + 10, // 10% to 90% of screen height
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setPosition({
        x: Math.random() * 80 + 10,
        y: Math.random() * 80 + 10,
      });
    }, 8000 + Math.random() * 4000); // Random repositioning every 8-12 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="fixed text-2xl opacity-30 pointer-events-none z-10 transition-all duration-[8000ms] ease-in-out"
      style={{
        left: `${position.x}%`,
        top: `${position.y}%`,
        animationDelay: `${delay}s`,
        animationDuration: `${duration}s`,
      }}
    >
      <span className="animate-float">🦖</span>
    </div>
  );
};

export default FloatingDino;