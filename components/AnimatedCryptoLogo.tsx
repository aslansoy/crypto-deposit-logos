import React, { useState } from 'react';
import { CryptoDepositLogo } from './CryptoDepositLogo';

type CryptoVariant = 'bitcoin' | 'ethereum' | 'usdt' | 'generic';

interface AnimatedCryptoLogoProps {
  size?: number;
  autoRotate?: boolean;
  rotateInterval?: number;
}

export const AnimatedCryptoLogo: React.FC<AnimatedCryptoLogoProps> = ({
  size = 200,
  autoRotate = true,
  rotateInterval = 3000
}) => {
  const variants: CryptoVariant[] = ['bitcoin', 'ethereum', 'usdt', 'generic'];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  React.useEffect(() => {
    if (!autoRotate || isHovered) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % variants.length);
    }, rotateInterval);

    return () => clearInterval(interval);
  }, [autoRotate, isHovered, rotateInterval]);

  const handleClick = () => {
    setCurrentIndex((prev) => (prev + 1) % variants.length);
  };

  return (
    <div 
      style={{
        position: 'relative',
        display: 'inline-block',
        cursor: 'pointer',
        transition: 'transform 0.3s ease',
        transform: isHovered ? 'scale(1.1)' : 'scale(1)'
      }}
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <CryptoDepositLogo 
        variant={variants[currentIndex]} 
        size={size} 
        animated={true}
      />
      
      {/* Indicator dots */}
      <div style={{
        position: 'absolute',
        bottom: '10px',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        gap: '6px'
      }}>
        {variants.map((_, index) => (
          <div
            key={index}
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: index === currentIndex ? '#10b981' : 'rgba(255,255,255,0.5)',
              transition: 'all 0.3s ease'
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default AnimatedCryptoLogo;