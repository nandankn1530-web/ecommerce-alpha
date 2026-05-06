import React from 'react';

const SkyBackground = () => {
  // Generate random bubbles
  const bubbles = Array.from({ length: 20 }).map((_, i) => ({
    id: i,
    size: Math.random() * 60 + 20, // 20px to 80px
    left: Math.random() * 100, // 0% to 100%
    animationDuration: Math.random() * 10 + 10, // 10s to 20s
    animationDelay: Math.random() * 10, // 0s to 10s
  }));

  // Generate random gliding birds
  const birds = Array.from({ length: 6 }).map((_, i) => {
    const isFlyingRight = Math.random() > 0.5;
    return {
      id: i,
      size: Math.random() * 40 + 30, // 30px to 70px
      top: Math.random() * 40 + 5, // 5% to 45% (upper half of screen)
      animationDuration: Math.random() * 20 + 20, // 20s to 40s
      animationDelay: Math.random() * -20, // Negative delay so some start on screen
      directionClass: isFlyingRight ? 'fly-right' : 'fly-left',
      scaleX: isFlyingRight ? -1 : 1, // SVG naturally faces left, so flip if right
    };
  });

  return (
    <div className="sky-container">
      {bubbles.map(bubble => (
        <div
          key={`bubble-${bubble.id}`}
          className="bubble"
          style={{
            width: `${bubble.size}px`,
            height: `${bubble.size}px`,
            left: `${bubble.left}%`,
            animationDuration: `${bubble.animationDuration}s`,
            animationDelay: `${bubble.animationDelay}s`,
          }}
        />
      ))}

      {birds.map(bird => (
        <div
          key={`bird-${bird.id}`}
          className={`bird ${bird.directionClass}`}
          style={{
            width: `${bird.size}px`,
            height: `${bird.size}px`,
            top: `${bird.top}%`,
            animationDuration: `${bird.animationDuration}s`,
            animationDelay: `${bird.animationDelay}s`,
          }}
        >
          <div style={{ transform: `scaleX(${bird.scaleX})`, width: '100%', height: '100%' }}>
            <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M10,50 Q30,20 50,40 Q70,20 90,50 Q70,30 50,60 Q30,30 10,50 Z" fill="currentColor" className="text-sky-300 opacity-60" />
            </svg>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SkyBackground;
