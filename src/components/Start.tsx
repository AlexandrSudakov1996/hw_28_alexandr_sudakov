
import { useState } from 'react';


const Start = ({ onGameStart }: {
    onGameStart: (playerName: string) => void;
}) => {
    const [name, setName] = useState('');

    const handleStartClick = () => {
        const finalName = name.trim();
        if (finalName) {
            onGameStart(finalName);
        } else {
            alert('Please enter a name.');
        }
    };

    return (
        <div>
            <h1>Пьяница</h1>
            <p>Enter name</p>
            <input
                type="text"
                placeholder="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
            <button onClick={handleStartClick}>Start Game</button>
        </div>
    );
};

export default Start;