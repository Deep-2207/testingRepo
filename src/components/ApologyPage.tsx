import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import FloatingDino from './FloatingDino';
import Confetti from './Confetti';

const ApologyPage = () => {
  const [showSecondMessage, setShowSecondMessage] = useState(false);
  const [showButton, setShowButton] = useState(false);
  const [isForgiven, setIsForgiven] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    // Show second message after 2 seconds
    const secondMessageTimer = setTimeout(() => {
      setShowSecondMessage(true);
    }, 2000);

    // Show button after 4 seconds
    const buttonTimer = setTimeout(() => {
      setShowButton(true);
    }, 4000);

    return () => {
      clearTimeout(secondMessageTimer);
      clearTimeout(buttonTimer);
    };
  }, []);

  const handleForgive = () => {
    setIsForgiven(true);
    setShowConfetti(true);
  };

  return (
    <div className="min-h-screen bg-gradient-soft flex items-center justify-center p-4 relative overflow-hidden">
      {/* Floating Dinos */}
      {Array.from({ length: 6 }).map((_, i) => (
        <FloatingDino 
          key={i} 
          delay={i * 2} 
          duration={3 + (i % 2)} 
        />
      ))}

      {/* Confetti */}
      <Confetti show={showConfetti} />

      {/* Main Content */}
      <div className="text-center space-y-8 max-w-2xl w-full">
        {!isForgiven ? (
          <>
            {/* First Message */}
            <div className="animate-bounce-in">
              <h1 className="text-5xl md:text-7xl font-cute text-foreground mb-4">
                I'm really sorry… 🦖
              </h1>
            </div>

            {/* Second Message */}
            {showSecondMessage && (
              <div className="animate-fade-in">
                <p className="text-2xl md:text-3xl font-soft font-light text-muted-foreground">
                  I hope you can forgive me.
                </p>
              </div>
            )}

            {/* Forgive Button */}
            {showButton && (
              <div className="animate-fade-in pt-8">
                <Button
                  onClick={handleForgive}
                  size="lg"
                  className="px-12 py-6 text-2xl font-soft font-semibold rounded-full bg-gradient-cute border-0 shadow-cute hover:shadow-soft transition-all duration-300 hover:scale-105 animate-pulse-cute"
                >
                  Forgive? 🥺
                </Button>
              </div>
            )}
          </>
        ) : (
          /* Success State */
          <div className="animate-bounce-in space-y-6">
            <div className="text-8xl animate-wiggle">
              😊
            </div>
            <h1 className="text-4xl md:text-6xl font-cute text-foreground animate-pulse-cute">
              Yay! Thank you Chapliiii 😭
            </h1>
            <p className="text-xl md:text-2xl font-soft font-light text-muted-foreground">
              You're the best! 🦆
            </p>
          </div>
        )}
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 text-4xl opacity-20 animate-float-slow">
        💕
      </div>
      <div className="absolute top-20 right-20 text-3xl opacity-25 animate-float">
        ✨
      </div>
      <div className="absolute bottom-20 left-20 text-3xl opacity-20 animate-float-slow">
        🌟
      </div>
      <div className="absolute bottom-10 right-10 text-4xl opacity-25 animate-float">
        💖
      </div>
    </div>
  );
};

export default ApologyPage;