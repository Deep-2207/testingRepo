import { useEffect, useState } from 'react';

interface ConfettiPiece {
  id: number;
  x: number;
  y: number;
  color: string;
  delay: number;
}

const Confetti = ({ show }: { show: boolean }) => {
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([]);

  useEffect(() => {
    if (show) {
      const pieces: ConfettiPiece[] = [];
      for (let i = 0; i < 50; i++) {
        pieces.push({
          id: i,
          x: Math.random() * 100,
          y: -10,
          color: ['#FF69B4', '#FFB6C1', '#DDA0DD', '#98FB98', '#F0E68C'][Math.floor(Math.random() * 5)],
          delay: Math.random() * 3,
        });
      }
      setConfetti(pieces);
      
      // Clear confetti after animation
      setTimeout(() => setConfetti([]), 4000);
    }
  }, [show]);

  if (!show || confetti.length === 0) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {confetti.map((piece) => (
        <div
          key={piece.id}
          className="absolute w-3 h-3 animate-bounce"
          style={{
            left: `${piece.x}%`,
            backgroundColor: piece.color,
            animationDelay: `${piece.delay}s`,
            animationDuration: '3s',
            transform: 'rotate(45deg)',
          }}
        />
      ))}
    </div>
  );
};

export default Confetti;