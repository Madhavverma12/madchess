import React from 'react';
import { ScrollText } from 'lucide-react';

interface MoveHistoryProps {
  moves: string[];
}

const MoveHistory: React.FC<MoveHistoryProps> = ({ moves }) => {
  const movePairs = [];
  for (let i = 0; i < moves.length; i += 2) {
    movePairs.push({
      number: Math.floor(i / 2) + 1,
      white: moves[i],
      black: moves[i + 1] || ''
    });
  }

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 shadow-xl border border-white/20 max-h-80 overflow-hidden">
      <div className="flex items-center gap-2 mb-3">
        <ScrollText size={20} className="text-cyan-400" />
        <h3 className="text-white font-semibold">Move History</h3>
      </div>
      
      <div className="overflow-y-auto max-h-60 pr-2 custom-scrollbar">
        {movePairs.length === 0 ? (
          <p className="text-white/60 italic text-sm">No moves yet</p>
        ) : (
          <div className="space-y-1">
            {movePairs.map(({ number, white, black }) => (
              <div key={number} className="flex items-center gap-4 text-sm">
                <span className="text-cyan-400 font-medium w-6">{number}.</span>
                <span className="text-white font-mono bg-white/10 px-2 py-1 rounded min-w-[50px] text-center">
                  {white}
                </span>
                {black && (
                  <span className="text-white font-mono bg-white/10 px-2 py-1 rounded min-w-[50px] text-center">
                    {black}
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MoveHistory;