
import { useEffect } from 'react';
import type {Card} from '../array';


const Sort = ({ deck, onShuffleComplete }: {
    deck: Card[];
    onShuffleComplete: (shuffledDeck: Card[]) => void;
}) => {
    useEffect(() => {
        const arrayToShuffle = [...deck];

        for (let i = arrayToShuffle.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arrayToShuffle[i], arrayToShuffle[j]] = [arrayToShuffle[j], arrayToShuffle[i]];
        }

        onShuffleComplete(arrayToShuffle);
    }, [deck, onShuffleComplete]);

    return null;
};

export default Sort;