import React from 'react';
import { RotateCcw, Crown, Settings } from 'lucide-react';

interface GameControlsProps {
  onReset: () => void;
  gameStatus: string;
  currentPlayer: 'white' | 'black';
}

const GameControls: React.FC<GameControlsProps> = ({ onReset, gameStatus, currentPlayer }) => {
  const getStatusColor = () => {
    if (gameStatus.includes('checkmate')) return 'text-red-400';
    if (gameStatus.includes('check')) return 'text-yellow-400';
    if (gameStatus.includes('draw') || gameStatus.includes('stalemate')) return 'text-blue-400';
    return 'text-cyan-400';
  };

  return (
    <div className="space-y-4">
      {/* Game Status */}
      <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 shadow-xl border border-white/20">
        <div className="flex items-center gap-2 mb-2">
          <Crown size={20} className="text-cyan-400" />
          <h3 className="text-white font-semibold">Game Status</h3>
        </div>
        
        <div className="space-y-2">
          <p className={`font-medium ${getStatusColor()}`}>
            {gameStatus}
          </p>
          
          {!gameStatus.includes('mate') && !gameStatus.includes('draw') && (
            <p className="text-white/80 text-sm">
              Current turn: <span className="capitalize font-medium text-cyan-400">{currentPlayer}</span>
            </p>
          )}
        </div>
      </div>

      {/* Controls */}
      <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 shadow-xl border border-white/20">
        <div className="flex items-center gap-2 mb-3">
          <Settings size={20} className="text-cyan-400" />
          <h3 className="text-white font-semibold">Controls</h3>
        </div>
        
        <button
          onClick={onReset}
          className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 
                   text-white font-semibold py-3 px-4 rounded-lg transition-all duration-300 
                   transform hover:scale-105 hover:shadow-lg active:scale-95
                   flex items-center justify-center gap-2"
        >
          <RotateCcw size={18} />
          New Game
        </button>
      </div>
    </div>
  );
};

export default GameControls;