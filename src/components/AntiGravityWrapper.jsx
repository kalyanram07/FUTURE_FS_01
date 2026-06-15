import React, { useId } from 'react';

const AntiGravityWrapper = ({ 
  children, 
  floatSpeed = 4,      // Speed in seconds for a full loop
  floatIntensity = 15, // Up/Down movement in pixels
  className = '' 
}) => {
  const animationId = useId().replace(/:/g, ''); // Generate unique name for keyframes

  return (
    <>
      <style>
        {`
          @keyframes float-anim-${animationId} {
            0% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-${floatIntensity}px) rotate(0.5deg); }
            100% { transform: translateY(0px) rotate(0deg); }
          }
        `}
      </style>

      <div
        className={`${className}`}
        style={{
          animation: `float-anim-${animationId} ${floatSpeed}s ease-in-out infinite`,
          willChange: 'transform'
        }}
      >
        {children}
      </div>
    </>
  );
};

export default AntiGravityWrapper;