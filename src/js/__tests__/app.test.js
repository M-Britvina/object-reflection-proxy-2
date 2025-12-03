import extractSpecial from "../app";

test.each([
    [
        {
            name: 'Лучник',
            type: 'Bowman',
            health: 50,
            level: 3,
            attack: 40,
            defence: 10,
            special: [
                {
                    id: 8,
                    name: 'Двойной выстрел',
                    icon: 'http://...',
                    description: 'Двойной выстрел наносит двойной урон'
                }, 
                {
                    id: 9,
                    name: 'Нокаутирующий удар',
                    icon: 'http://...'
                    // <- обратите внимание, описание "засекречено"
                }
            ]	
        },
        [
            {
                    id: 8,
                    name: 'Двойной выстрел',
                    icon: 'http://...',
                    description: 'Двойной выстрел наносит двойной урон'
                }, 
                {
                    id: 9,
                    name: 'Нокаутирующий удар',
                    icon: 'http://...',
                    description: 'Описание недоступно'
                }
        ]
    ]
])(
    ('should return extracted specials'),
    (character, expected) => {
        const result = extractSpecial(character);

        expect(result).toEqual(expected);
    }
);
