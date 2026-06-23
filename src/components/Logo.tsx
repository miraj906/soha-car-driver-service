import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  showText?: boolean;
}

export default function Logo({ className = '', size = 'md', showText = true }: LogoProps) {
  const sizeClasses = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-10 h-10',
    xl: 'w-16 h-16',
    '2xl': 'w-24 h-24'
  };

  const textClasses = {
    sm: 'text-base',
    md: 'text-xl',
    lg: 'text-2xl',
    xl: 'text-4xl',
    '2xl': 'text-5xl'
  };

  const subTextClasses = {
    sm: 'text-[8px]',
    md: 'text-[9px]',
    lg: 'text-[10px]',
    xl: 'text-[11px]',
    '2xl': 'text-xs'
  };

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Clean Abstract Mark */}
      <div className={`relative flex items-center justify-center shrink-0 ${sizeClasses[size]}`}>
        <div className="absolute inset-0 bg-transparent border border-amber-500/30 rounded-full rotate-45 flex items-center justify-center">
            <div className="w-[70%] h-[70%] bg-gradient-to-br from-amber-400 to-amber-600 rounded-full"></div>
        </div>
        <svg viewBox="0 0 100 100" className="w-full h-full relative z-10 p-1">
          <path d="M 65 35 C 65 25 55 25 50 25 C 40 25 35 30 35 40 C 35 55 65 50 65 65 C 65 75 55 75 50 75 C 40 75 35 70 35 60" fill="none" stroke="#18181b" strokeWidth="6" strokeLinecap="round" />
        </svg>
      </div>

      {/* Neat Typography */}
      {showText && (
        <div className="flex flex-col justify-center">
          <span className={`font-medium tracking-widest text-white leading-none ${textClasses[size]} uppercase`} style={{ fontFamily: 'Inter, sans-serif' }}>SOHA</span>
          <span className={`font-medium tracking-[0.3em] text-zinc-500 uppercase leading-none mt-1.5 ${subTextClasses[size]}`}>Car & Driver</span>
        </div>
      )}
    </div>
  );
}
