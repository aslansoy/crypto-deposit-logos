import React from 'react';

interface CryptoDepositLogoProps {
  size?: number;
  variant?: 'bitcoin' | 'ethereum' | 'usdt' | 'generic';
  animated?: boolean;
  className?: string;
}

export const CryptoDepositLogo: React.FC<CryptoDepositLogoProps> = ({
  size = 200,
  variant = 'bitcoin',
  animated = false,
  className = ''
}) => {
  const colors = {
    bitcoin: { start: '#f7931a', end: '#f2a900', accent: '#f7931a' },
    ethereum: { start: '#627eea', end: '#8a92b2', accent: '#627eea' },
    usdt: { start: '#26a17b', end: '#50af95', accent: '#26a17b' },
    generic: { start: '#6366f1', end: '#8b5cf6', accent: '#6366f1' }
  };

  const gradient = colors[variant];
  const gradientId = `gradient-${variant}-${Math.random().toString(36).substr(2, 9)}`;

  const renderSymbol = () => {
    switch (variant) {
      case 'bitcoin':
        return (
          <text 
            x="100" 
            y="125" 
            fontSize="70" 
            fontWeight="bold" 
            textAnchor="middle" 
            fill="white"
            fontFamily="Arial, sans-serif"
          >
            ₿
          </text>
        );
      
      case 'ethereum':
        return (
          <g transform="translate(100, 85)">
            <polygon points="0,-35 -25,0 0,12 25,0" fill="white" opacity="0.9"/>
            <polygon points="0,-35 25,0 0,12" fill="white" opacity="0.7"/>
            <polygon points="0,15 -25,5 0,45 25,5" fill="white" opacity="0.6"/>
            <polygon points="0,15 25,5 0,45" fill="white" opacity="0.4"/>
          </g>
        );
      
      case 'usdt':
        return (
          <>
            <text x="100" y="90" fontSize="32" fontWeight="bold" textAnchor="middle" fill={gradient.accent} fontFamily="Arial, sans-serif">USDT</text>
            <text x="100" y="125" fontSize="45" fontWeight="bold" textAnchor="middle" fill={gradient.accent} fontFamily="Arial, sans-serif">₮</text>
          </>
        );
      
      case 'generic':
        return (
          <>
            <g transform="translate(100, 90)">
              <g transform="translate(-30, 0)">
                <path d="M 0,-15 L 12,-8 L 0,-1 L -12,-8 Z" fill="white" opacity="0.9"/>
                <path d="M 12,-8 L 12,8 L 0,15 L 0,-1 Z" fill="white" opacity="0.7"/>
                <path d="M -12,-8 L -12,8 L 0,15 L 0,-1 Z" fill="white" opacity="0.5"/>
              </g>
              <g transform="translate(0, 0)">
                <path d="M 0,-15 L 12,-8 L 0,-1 L -12,-8 Z" fill="white" opacity="1"/>
                <path d="M 12,-8 L 12,8 L 0,15 L 0,-1 Z" fill="white" opacity="0.8"/>
                <path d="M -12,-8 L -12,8 L 0,15 L 0,-1 Z" fill="white" opacity="0.6"/>
              </g>
              <g transform="translate(30, 0)">
                <path d="M 0,-15 L 12,-8 L 0,-1 L -12,-8 Z" fill="white" opacity="0.9"/>
                <path d="M 12,-8 L 12,8 L 0,15 L 0,-1 Z" fill="white" opacity="0.7"/>
                <path d="M -12,-8 L -12,8 L 0,15 L 0,-1 Z" fill="white" opacity="0.5"/>
              </g>
            </g>
            <text x="100" y="130" fontSize="20" fontWeight="bold" textAnchor="middle" fill="white" fontFamily="Arial, sans-serif">CRYPTO</text>
          </>
        );
    }
  };

  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 200 200" 
      className={className}
      style={{
        filter: 'drop-shadow(0 4px 6px rgba(0, 0, 0, 0.1))'
      }}
    >
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={gradient.start} stopOpacity="1" />
          <stop offset="100%" stopColor={gradient.end} stopOpacity="1" />
        </linearGradient>
        {animated && (
          <style>{`
            @keyframes pulse-${variant} {
              0%, 100% { opacity: 0.2; }
              50% { opacity: 0.4; }
            }
            @keyframes rotate-${variant} {
              from { transform: rotate(0deg); }
              to { transform: rotate(360deg); }
            }
            .pulse-${variant} { 
              animation: pulse-${variant} 2s ease-in-out infinite; 
            }
          `}</style>
        )}
      </defs>
      
      {/* Dış çember (glow) */}
      <circle 
        cx="100" 
        cy="100" 
        r="95" 
        fill={`url(#${gradientId})`} 
        className={animated ? `pulse-${variant}` : ''}
        opacity="0.2"
      />
      
      {/* Ana çember */}
      <circle cx="100" cy="100" r="85" fill={`url(#${gradientId})`} />
      
      {/* İç daire (variant'a göre) */}
      {(variant === 'bitcoin' || variant === 'usdt') && (
        <>
          <circle cx="100" cy="100" r="75" fill="white"/>
          {variant === 'bitcoin' && <circle cx="100" cy="100" r="65" fill={`url(#${gradientId})`}/>}
          {variant === 'usdt' && <circle cx="100" cy="100" r="70" fill="white"/>}
        </>
      )}
      
      {/* Kripto sembolü */}
      {renderSymbol()}
      
      {/* Deposit ok göstergesi */}
      <g transform="translate(100, 165)">
        <circle r="18" fill="#10b981"/>
        <path d="M 0,-8 L -6,-2 L -3,-2 L -3,6 L 3,6 L 3,-2 L 6,-2 Z" fill="white"/>
      </g>
    </svg>
  );
};

export default CryptoDepositLogo;