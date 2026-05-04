import React from 'react';

export default function AnimatedBg({ variant = 1 }) {
  return (
    <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
      {variant === 1 && (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" className="w-full h-full">
          <rect width="100%" height="100%" fill="#000B18" />
          <g transform="translate(960 540)">
            <g>
              <circle cx="0" cy="0" r="200" fill="none" stroke="#00A3FF" strokeWidth="3" opacity="0.6">
                <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="20s" repeatCount="indefinite" />
              </circle>
              <circle cx="0" cy="0" r="100" fill="#00A3FF" opacity="0.15">
                <animate attributeName="opacity" values="0.1;0.4;0.1" dur="5s" repeatCount="indefinite" />
              </circle>
            </g>
          </g>
        </svg>
      )}

      {variant === 2 && (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" className="w-full h-full">
          <rect width="100%" height="100%" fill="#000B18" />
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#00FF88" strokeWidth="0.5" opacity="0.2" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)">
            <animate attributeName="opacity" values="0.2;0.6;0.2" dur="6s" repeatCount="indefinite" />
          </rect>
          <circle cx="960" cy="540" r="150" fill="none" stroke="#00FF88" strokeWidth="2" opacity="0.4">
            <animate attributeName="r" values="140;160;140" dur="4s" repeatCount="indefinite" />
          </circle>
        </svg>
      )}

      {variant === 3 && (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" className="w-full h-full">
          <rect width="100%" height="100%" fill="#000B18" />
          <polygon points="960,200 1400,880 520,880" fill="none" stroke="#FF0033" strokeWidth="3" opacity="0.5">
            <animate attributeName="opacity" values="0.3;0.7;0.3" dur="5s" repeatCount="indefinite" />
          </polygon>
          <circle cx="960" cy="540" r="80" fill="#FF0033" opacity="0.2">
            <animate attributeName="r" values="70;90;70" dur="3s" repeatCount="indefinite" />
          </circle>
        </svg>
      )}
    </div>
  );
}
