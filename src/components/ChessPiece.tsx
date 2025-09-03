import React from 'react';
import { Square } from 'chess.js';

interface ChessPieceProps {
  piece: {
    type: string;
    color: 'w' | 'b';
  };
  square: Square;
  onDragStart: (square: Square, piece: any) => void;
  isSelected: boolean;
}

const ChessPiece: React.FC<ChessPieceProps> = ({ piece, square, onDragStart, isSelected }) => {
  const pieceSymbols = {
    'w': {
      'k': '♔', 'q': '♕', 'r': '♖', 'b': '♗', 'n': '♘', 'p': '♙'
    },
    'b': {
      'k': '♚', 'q': '♛', 'r': '♜', 'b': '♝', 'n': '♞', 'p': '♟'
    }
  };

  const symbol = pieceSymbols[piece.color][piece.type as keyof typeof pieceSymbols['w']];

  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.effectAllowed = 'move';
    onDragStart(square, piece);
  };

  return (
    <div
      className={`
        text-4xl select-none cursor-grab active:cursor-grabbing transition-all duration-300
        ${piece.color === 'w' ? 'text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]' : 'text-gray-900 drop-shadow-[0_2px_4px_rgba(255,255,255,0.3)]'}
        ${isSelected ? 'scale-110 animate-pulse filter drop-shadow-[0_0_10px_rgba(0,255,255,0.8)]' : 'hover:scale-105'}
      `}
      draggable
      onDragStart={handleDragStart}
    >
      {symbol}
    </div>
  );
};

export default ChessPiece;