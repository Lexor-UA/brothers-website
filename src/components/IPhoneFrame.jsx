import React from 'react';

export default function IPhoneFrame({
  children,
  className = '',
  imgSrc = null,
  imgAlt = 'iPhone Screen',
  screenClassName = '',
  showDynamicIsland = true,
  badge = null,
}) {
  return (
    <div className={`relative mx-auto select-none ${className}`}>
      {/* Outer Real Titanium Chassis */}
      <div className="relative rounded-[50px] p-[8px] sm:p-[10px] bg-gradient-to-b from-[#4A453F] via-[#242220] to-[#121110] shadow-[0_25px_80px_rgba(0,0,0,0.95),0_0_0_1px_rgba(255,255,255,0.1),0_0_30px_rgba(197,160,89,0.18)] border border-[#C5A059]/40 group">
        
        {/* Hardware Button: Action Button (Top Left) */}
        <div className="absolute -left-[3px] top-[85px] w-[3px] h-[22px] bg-[#5A544D] rounded-l-sm border-l border-y border-[#C5A059]/30" />
        
        {/* Hardware Button: Volume Up (Upper Left) */}
        <div className="absolute -left-[3px] top-[120px] w-[3px] h-[46px] bg-[#5A544D] rounded-l-sm border-l border-y border-[#C5A059]/30" />
        
        {/* Hardware Button: Volume Down (Lower Left) */}
        <div className="absolute -left-[3px] top-[176px] w-[3px] h-[46px] bg-[#5A544D] rounded-l-sm border-l border-y border-[#C5A059]/30" />
        
        {/* Hardware Button: Side / Power Button (Right) */}
        <div className="absolute -right-[3px] top-[135px] w-[3px] h-[68px] bg-[#5A544D] rounded-r-sm border-r border-y border-[#C5A059]/30" />

        {/* Top Speaker Micro-Ear-piece Slit */}
        <div className="absolute top-[4px] left-1/2 -translate-x-1/2 w-12 h-[3px] bg-[#0A0A0A] rounded-full border border-white/5 z-40" />

        {/* Inner Black Bezel Frame */}
        <div className="relative rounded-[40px] bg-black p-[2px] overflow-hidden shadow-inner ring-1 ring-black">
          
          {/* Real Display Screen (Aspect 472/1024 matching real screenshots) */}
          <div className={`relative rounded-[38px] overflow-hidden bg-[#050814] w-full aspect-[472/1024] ${screenClassName}`}>
            
            {/* Dynamic Island Pill */}
            {showDynamicIsland && (
              <div className="absolute top-[8px] left-1/2 -translate-x-1/2 z-30 pointer-events-none">
                <div className="w-[84px] h-[24px] bg-black rounded-full flex items-center justify-between px-2.5 shadow-[0_2px_8px_rgba(0,0,0,0.9)] border border-white/5">
                  {/* TrueDepth Front Camera with blue/purple reflection glint */}
                  <div className="w-2.5 h-2.5 rounded-full bg-[#080814] border border-[#1A1A30] flex items-center justify-center">
                    <div className="w-1 h-1 rounded-full bg-[#202058]" />
                  </div>
                  {/* Ambient Sensor */}
                  <div className="w-2 h-2 rounded-full bg-[#0A0A0E]" />
                </div>
              </div>
            )}

            {/* Subtle Screen Glass Specular Highlight Overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.04] to-transparent pointer-events-none z-20" />

            {/* Screen Content */}
            {imgSrc ? (
              <div className="relative w-full h-full">
                <img
                  src={imgSrc}
                  alt={imgAlt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.01]"
                />
              </div>
            ) : (
              children
            )}

            {/* Optional Bottom Tag Badge */}
            {badge && (
              <div className="absolute bottom-3 inset-x-3 z-30 text-center py-1.5 rounded-xl bg-[#050814]/90 backdrop-blur-md border border-[#D4AF37]/40 text-[10px] font-cinzel text-[#D4AF37] tracking-wider shadow-lg">
                {badge}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
