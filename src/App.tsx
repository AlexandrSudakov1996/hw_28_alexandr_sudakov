import { useState } from 'react';
import {type Card, initialDeck } from './array';
import Start from './components/Start';
import Sort from './components/Sort';
import Game from './components/Game';
import End from './components/End';

type GameState = 'start' | 'sorting' | 'game' | 'end';

function App() {
  const [gameState, setGameState] = useState<GameState>('start');
  const [scores, setScores] = useState({ player1: 0, player2: 0 });
  const [player1Hand, setPlayer1Hand] = useState<Card[]>([]);
  const [player2Hand, setPlayer2Hand] = useState<Card[]>([]);

  //хранения имен игроков
  const [playerNames, setPlayerNames] = useState({ player1: 'Player 1', player2: 'Bot' });


  const handleStart = (playerName: string) => {
    setPlayerNames({ player1: playerName, player2: 'Comp' });
    setGameState('sorting');
  };

  const handleShuffleComplete = (shuffledDeck: Card[]) => {
    const half = Math.ceil(shuffledDeck.length / 2);
    setPlayer1Hand(shuffledDeck.slice(0, half));
    setPlayer2Hand(shuffledDeck.slice(half));
    setScores({ player1: 0, player2: 0 });
    setGameState('game');
  };

  const handleRound = (winner: 'player1' | 'player2') => {
    setScores(prevScores => ({
      ...prevScores,
      [winner]: prevScores[winner] + 1,
    }));
  };

  const handleGameEnd = () => {
    setGameState('end');
  };

  const handleRestart = () => {
    setGameState('start');
  };

  return (
      <div className="App">
        {/* Теперь передаем handleStart, которая ожидает имя */}
        {gameState === 'start' && <Start onGameStart={handleStart} />}

        {gameState === 'sorting' && (
            <Sort deck={initialDeck} onShuffleComplete={handleShuffleComplete} />
        )}
          {/*Передаем имена игроков в компонент Game */}
        {gameState === 'game' && (
            <Game
                player1Hand={player1Hand}
                player2Hand={player2Hand}
                playerNames={playerNames}
                onRoundWin={handleRound}
                onGameEnd={handleGameEnd}
            />
        )}

        {/* Теперь имена и счет в компонент End */}
        {gameState === 'end' && <End score={scores} playerNames={playerNames} onRestart={handleRestart} />}
      </div>
  );
}

export default App;