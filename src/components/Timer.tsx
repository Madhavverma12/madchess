import React, { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

interface TimerProps {
  isActive: boolean;
  initialTime: number;
  player: 'white' | 'black';
  onTimeUp: () => void;
}

const Timer: React.FC<TimerProps> = ({ isActive, initialTime, player, onTimeUp }) => {
  const [timeLeft, setTimeLeft] = useState(initialTime);

  useEffect(() => {
    setTimeLeft(initialTime);
  }, [initialTime]);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(time => {
          if (time <= 1) {
            onTimeUp();
            return 0;
          }
          return time - 1;
        });
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft, onTimeUp]);

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const isLowTime = timeLeft <= 60;
  const isVeryLowTime = timeLeft <= 10;

  return (
    <div className={`
      bg-white/10 backdrop-blur-md rounded-xl p-4 shadow-xl border border-white/20 transition-all duration-300
      ${isActive ? 'ring-2 ring-cyan-400 shadow-[0_0_20px_rgba(0,255,255,0.3)]' : ''}
      ${isVeryLowTime ? 'animate-pulse bg-red-500/20 ring-red-400' : ''}
    `}>
      <div className="flex items-center gap-2 mb-2">
        <Clock size={16} className={`${isActive ? 'text-cyan-400' : 'text-white/60'} ${isVeryLowTime ? 'text-red-400' : ''}`} />
        <span className={`text-sm font-medium capitalize ${isActive ? 'text-white' : 'text-white/60'}`}>
          {player}
        </span>
      </div>
      
      <div className={`
        text-2xl font-mono font-bold transition-colors duration-300
        ${isVeryLowTime ? 'text-red-400' : isLowTime ? 'text-yellow-400' : 'text-white'}
      `}>
        {formatTime(timeLeft)}
      </div>
    </div>
  );
};

export default Timer;