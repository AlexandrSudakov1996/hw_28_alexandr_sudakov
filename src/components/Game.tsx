

import { useState } from 'react';
import type {Card} from '../array';

const Game = ({ player1Hand, player2Hand, playerNames, onRoundWin, onGameEnd }: {
    player1Hand: Card[];
    player2Hand: Card[];
    playerNames: { player1: string; player2: string };
    onRoundWin: (winner: 'player1' | 'player2') => void;
    onGameEnd: () => void;
}) => {
    const [round, setRound] = useState(0);

    const handleNextRound = () => {
        // логика раунда остается без изменений
        const card1 = player1Hand[round];
        const card2 = player2Hand[round];

        if (card1.value > card2.value) {
            onRoundWin('player1');
        } else if (card2.value > card1.value) {
            onRoundWin('player2');
        }

        if (round >= player1Hand.length - 1) {
            onGameEnd();
        } else {
            setRound(prevRound => prevRound + 1);
        }
    };

    const card1 = player1Hand[round];
    const card2 = player2Hand[round];

    return (
        <div>
            <h2>Round {round + 1}</h2>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
                <div>
                    <h3>{playerNames.player1}</h3>

                    <img
                        src={`/cards/${card1.image}`}
                        alt={`Card ${card1.rank} ${card1.suit}`}
                        style={{ width: '120px', border: '1px solid black', borderRadius: '8px' }}
                    />
                </div>
                <div>
                    <h3>{playerNames.player2}</h3>
                    <img
                        src={`/cards/${card2.image}`}
                        alt={`Card ${card2.rank} ${card2.suit}`}
                        style={{ width: '120px', border: '1px solid black', borderRadius: '8px' }}
                    />
                </div>
            </div>
            <button onClick={handleNextRound} style={{ marginTop: '20px' }}>Next</button>
        </div>
    );
};

export default Game;