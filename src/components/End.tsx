
const End = ({ score, playerNames, onRestart }: {
    score: { player1: number; player2: number };
    playerNames: { player1: string; player2: string };
    onRestart: () => void;
}) => {
    let resultMessage = '';
    if (score.player1 > score.player2) {
        resultMessage = `${playerNames.player1} победил!`;
    } else if (score.player2 > score.player1) {
        resultMessage = `${playerNames.player2} победил!`;
    } else {
        resultMessage = 'Ничья!';
    }

    return (
        <div>
            <h1>Game End</h1>
            <h2>{resultMessage}</h2>
            <p>
                Count: {playerNames.player1} ({score.player1}) - {playerNames.player2} ({score.player2})
            </p>
            <button onClick={onRestart}>Restart Game</button>
        </div>
    );
};

export default End;