import Warrior from './characters/Warrior';
import Archer from './characters/Archer';
import Mage from './characters/Mage';
import Dwarf from './characters/Dwarf';
import Crossbowman from './characters/Crossbowman';
import Demiurge from './characters/Demiurge';

export function createPlayers() {
  return [
    new Warrior(0, 'Воин'),
    new Archer(3, 'Лучник'),
    new Mage(6, 'Маг'),
    new Dwarf(9, 'Гном'),
    new Crossbowman(12, 'Арбалетчик'),
    new Demiurge(15, 'Демиург'),
  ];
}

export default function play(players = createPlayers()) {
  const maxRounds = 10000;

  for (let round = 0; round < maxRounds; round += 1) {
    const alive = players.filter((player) => !player.isDead());
    if (alive.length <= 1) {
      const winner = alive[0] || null;
      console.log(winner ? `Победитель: ${winner.name}` : 'Победителей нет.');
      return winner;
    }

    for (let index = 0; index < players.length; index += 1) {
      if (!players[index].isDead()) {
        players[index].turn(players);
      }
    }
  }

  console.log('Достигнут предел ходов.');
  return null;
}
