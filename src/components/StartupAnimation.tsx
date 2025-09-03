import React, { useEffect, useState } from 'react';
import { Crown } from 'lucide-react';

interface StartupAnimationProps {
  onComplete: () => void;
}

const StartupAnimation: React.FC<StartupAnimationProps> = ({ onComplete }) => {
  const [phase, setPhase] = useState<'logo' | 'fade' | 'complete'>('logo');

  useEffect(() => {
    const logoTimer = setTimeout(() => setPhase('fade'), 2500);
    const completeTimer = setTimeout(() => {
      setPhase('complete');
      onComplete();
    }, 3500);

    return () => {
      clearTimeout(logoTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  if (phase === 'complete') return null;

  return (
    <div className={`fixed inset-0 z-50 bg-gradient-to-br from-blue-900 via-purple-900 to-blue-800 flex items-center justify-center transition-opacity duration-1000 ${
      phase === 'fade' ? 'opacity-0' : 'opacity-100'
    }`}>
      <div className="text-center">
        <div className="relative mb-8">
          <div className="absolute inset-0 animate-pulse">
            <Crown 
              size={120} 
              className="text-cyan-400 filter drop-shadow-[0_0_30px_rgba(0,255,255,0.7)] mx-auto animate-bounce"
            />
          </div>
          <Crown 
            size={120} 
            className="text-white mx-auto relative z-10"
          />
        </div>
        
        <h1 className="text-6xl font-bold text-white mb-4 animate-pulse">
          <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Mad
          </span>
          <span className="text-white">Chess</span>
        </h1>
        
        <p className="text-cyan-300 text-xl animate-fade-in-up">
          Play Smart
        </p>
        
        <div className="mt-8 flex justify-center">
          <div className="w-16 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-pulse"></div>
        </div>
      </div>
    </div>
  );
};

export default StartupAnimation;