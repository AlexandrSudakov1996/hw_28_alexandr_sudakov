

export type Card = {
    suit: '1' | '2' | '3' | '4';
    rank: string;
    value: number;
    image: string;
};


const SUIT_MAP: Record<Card['suit'], string> = {
    '1': 'S',
    '2': 'H',
    '3': 'C',
    '4': 'D',
};

const RANKS = [
    { rank: '2', value: 2, imgRank: '2' },
    { rank: '3', value: 3, imgRank: '3' },
    { rank: '4', value: 4, imgRank: '4' },
    { rank: '5', value: 5, imgRank: '5' },
    { rank: '6', value: 6, imgRank: '6' },
    { rank: '7', value: 7, imgRank: '7' },
    { rank: '8', value: 8, imgRank: '8' },
    { rank: '9', value: 9, imgRank: '9' },
    { rank: '10', value: 10, imgRank: '1' },
    { rank: 'J', value: 11, imgRank: 'J' },
    { rank: 'Q', value: 12, imgRank: 'Q' },
    { rank: 'K', value: 13, imgRank: 'K' },
    { rank: 'A', value: 14, imgRank: 'A' },
];

export const initialDeck: Card[] = [];

//делаем колоду карт
for (const suit in SUIT_MAP) {
    const suitSymbol = suit as Card['suit'];
    RANKS.forEach(rankInfo => {
        initialDeck.push({
            suit: suitSymbol,
            rank: rankInfo.rank,
            value: rankInfo.value,
           //передаем карте изображение
            image: `${rankInfo.imgRank}${SUIT_MAP[suitSymbol]}.png`,
        });
    });
}