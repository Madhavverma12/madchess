import React, { useState, useCallback } from 'react';
import { Chess, Square } from 'chess.js';
import StartupAnimation from './components/StartupAnimation';
import ChessBoard from './components/ChessBoard';
import MoveHistory from './components/MoveHistory';
import Timer from './components/Timer';
import GameControls from './components/GameControls';

function App() {
  const [showStartup, setShowStartup] = useState(true);
  const [game, setGame] = useState(new Chess());
  const [moveHistory, setMoveHistory] = useState<string[]>([]);
  const [currentPlayer, setCurrentPlayer] = useState<'white' | 'black'>('white');
  const [whiteTime, setWhiteTime] = useState(600); // 10 minutes
  const [blackTime, setBlackTime] = useState(600);
  const [gameStarted, setGameStarted] = useState(false);

  const handleStartupComplete = () => {
    setShowStartup(false);
  };

  const handleMove = useCallback((from: Square, to: Square) => {
    try {
      const gameCopy = new Chess(game.fen());
      const move = gameCopy.move({ from, to, promotion: 'q' });
      
      if (move) {
        setGame(gameCopy);
        setMoveHistory(prev => [...prev, move.san]);
        setCurrentPlayer(gameCopy.turn() === 'w' ? 'white' : 'black');
        
        if (!gameStarted) {
          setGameStarted(true);
        }
      }
    } catch (error) {
      console.log('Invalid move attempted');
    }
  }, [game, gameStarted]);

  const handleReset = () => {
    const newGame = new Chess();
    setGame(newGame);
    setMoveHistory([]);
    setCurrentPlayer('white');
    setWhiteTime(600);
    setBlackTime(600);
    setGameStarted(false);
  };

  const handleTimeUp = () => {
    console.log(`${currentPlayer} ran out of time!`);
  };

  const getGameStatus = () => {
    if (game.isCheckmate()) {
      return `Checkmate! ${game.turn() === 'w' ? 'Black' : 'White'} wins!`;
    }
    if (game.isCheck()) {
      return `Check! ${game.turn() === 'w' ? 'White' : 'Black'} must move`;
    }
    if (game.isDraw()) {
      return 'Game drawn';
    }
    if (game.isStalemate()) {
      return 'Stalemate - Game drawn';
    }
    return 'Game in progress';
  };

  if (showStartup) {
    return <StartupAnimation onComplete={handleStartupComplete} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-2">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Mad
            </span>
            <span className="text-white">Chess</span>
          </h1>
          <p className="text-cyan-300 text-lg">Play Smart</p>
        </div>

        {/* Main Game Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Left Panel - Timers and Controls */}
          <div className="space-y-6 order-2 lg:order-1">
            <Timer
              isActive={gameStarted && currentPlayer === 'white' && !game.isGameOver()}
              initialTime={whiteTime}
              player="white"
              onTimeUp={handleTimeUp}
            />
            
            <GameControls
              onReset={handleReset}
              gameStatus={getGameStatus()}
              currentPlayer={currentPlayer}
            />
            
            <Timer
              isActive={gameStarted && currentPlayer === 'black' && !game.isGameOver()}
              initialTime={blackTime}
              player="black"
              onTimeUp={handleTimeUp}
            />
          </div>

          {/* Center - Chess Board */}
          <div className="flex justify-center order-1 lg:order-2">
            <ChessBoard
              game={game}
              onMove={handleMove}
            />
          </div>

          {/* Right Panel - Move History */}
          <div className="order-3">
            <MoveHistory moves={moveHistory} />
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center mt-12 py-8">
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 shadow-xl border border-white/20 inline-block">
            <p className="text-white font-semibold">
              MadChess – Play Smart
            </p>
            <p className="text-white/60 text-sm mt-1">
              Premium Chess Experience
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;