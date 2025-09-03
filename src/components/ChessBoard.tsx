import React, { useState, useRef, useCallback } from 'react';
import { Chess, Square } from 'chess.js';
import ChessPiece from './ChessPiece';

interface ChessBoardProps {
  game: Chess;
  onMove: (from: Square, to: Square) => void;
}

const ChessBoard: React.FC<ChessBoardProps> = ({ game, onMove }) => {
  const [selectedSquare, setSelectedSquare] = useState<Square | null>(null);
  const [draggedPiece, setDraggedPiece] = useState<{square: Square, piece: any} | null>(null);
  const boardRef = useRef<HTMLDivElement>(null);

  const board = game.board();
  const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
  const ranks = ['8', '7', '6', '5', '4', '3', '2', '1'];

  const getSquareFromCoordinates = useCallback((x: number, y: number): Square | null => {
    if (!boardRef.current) return null;
    
    const rect = boardRef.current.getBoundingClientRect();
    const squareSize = rect.width / 8;
    const file = Math.floor((x - rect.left) / squareSize);
    const rank = Math.floor((y - rect.top) / squareSize);
    
    if (file >= 0 && file < 8 && rank >= 0 && rank < 8) {
      return `${files[file]}${ranks[rank]}` as Square;
    }
    return null;
  }, []);

  const handleSquareClick = (square: Square) => {
    if (selectedSquare) {
      if (selectedSquare === square) {
        setSelectedSquare(null);
      } else {
        onMove(selectedSquare, square);
        setSelectedSquare(null);
      }
    } else {
      const piece = game.get(square);
      if (piece) {
        setSelectedSquare(square);
      }
    }
  };

  const handleDragStart = (square: Square, piece: any) => {
    setDraggedPiece({ square, piece });
    setSelectedSquare(square);
  };

  const handleDragEnd = (e: React.DragEvent) => {
    e.preventDefault();
    const targetSquare = getSquareFromCoordinates(e.clientX, e.clientY);
    
    if (draggedPiece && targetSquare && draggedPiece.square !== targetSquare) {
      onMove(draggedPiece.square, targetSquare);
    }
    
    setDraggedPiece(null);
    setSelectedSquare(null);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const isLightSquare = (file: number, rank: number) => (file + rank) % 2 === 0;
  
  const isValidMove = (square: Square) => {
    if (!selectedSquare) return false;
    const moves = game.moves({ square: selectedSquare, verbose: true });
    return moves.some(move => move.to === square);
  };

  return (
    <div className="relative">
      <div 
        ref={boardRef}
        className="grid grid-cols-8 gap-0 w-96 h-96 border-4 border-white/20 rounded-xl overflow-hidden backdrop-blur-md bg-white/10 shadow-2xl"
        onDragOver={handleDragOver}
        onDrop={handleDragEnd}
      >
        {ranks.map((rank, rankIndex) =>
          files.map((file, fileIndex) => {
            const square = `${file}${rank}` as Square;
            const piece = board[rankIndex][fileIndex];
            const isLight = isLightSquare(fileIndex, rankIndex);
            const isSelected = selectedSquare === square;
            const isValidTarget = isValidMove(square);

            return (
              <div
                key={square}
                className={`
                  relative w-12 h-12 cursor-pointer transition-all duration-300 flex items-center justify-center
                  ${isLight 
                    ? 'bg-gradient-to-br from-gray-100 to-gray-200 hover:from-cyan-100 hover:to-cyan-200' 
                    : 'bg-gradient-to-br from-blue-800 to-purple-800 hover:from-blue-700 hover:to-purple-700'
                  }
                  ${isSelected ? 'ring-4 ring-cyan-400 ring-inset shadow-[inset_0_0_20px_rgba(0,255,255,0.4)]' : ''}
                  ${isValidTarget ? 'shadow-[inset_0_0_15px_rgba(0,255,255,0.6)]' : ''}
                  hover:scale-105 hover:shadow-lg
                `}
                onClick={() => handleSquareClick(square)}
              >
                {piece && (
                  <ChessPiece
                    piece={piece}
                    square={square}
                    onDragStart={handleDragStart}
                    isSelected={isSelected}
                  />
                )}
                
                {isValidTarget && (
                  <div className="absolute inset-0 bg-cyan-400/30 rounded-full m-4 animate-pulse"></div>
                )}
              </div>
            );
          })
        )}
      </div>
      
      {/* Board coordinates */}
      <div className="absolute -bottom-6 left-0 right-0 flex justify-around text-white/60 text-sm font-medium">
        {files.map(file => (
          <span key={file} className="w-12 text-center">{file}</span>
        ))}
      </div>
      <div className="absolute -left-6 top-0 bottom-0 flex flex-col justify-around text-white/60 text-sm font-medium">
        {ranks.map(rank => (
          <span key={rank} className="h-12 flex items-center">{rank}</span>
        ))}
      </div>
    </div>
  );
};

export default ChessBoard;