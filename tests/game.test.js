import play, { createPlayers } from '../src/js/game';
import Player from '../src/js/characters/Player';
import Warrior from '../src/js/characters/Warrior';
import Archer from '../src/js/characters/Archer';
import Mage from '../src/js/characters/Mage';
import Dwarf from '../src/js/characters/Dwarf';
import Crossbowman from '../src/js/characters/Crossbowman';
import Demiurge from '../src/js/characters/Demiurge';

beforeEach(() => {
  jest.spyOn(Math, 'random').mockReturnValue(0);
  jest.spyOn(console, 'log').mockImplementation(() => {});
});

afterEach(() => {
  jest.restoreAllMocks();
});

test('На поле создаются все шесть видов персонажей', () => {
  const players = createPlayers();
  expect(players).toHaveLength(6);
  expect(players[0]).toBeInstanceOf(Warrior);
  expect(players[1]).toBeInstanceOf(Archer);
  expect(players[2]).toBeInstanceOf(Mage);
  expect(players[3]).toBeInstanceOf(Dwarf);
  expect(players[4]).toBeInstanceOf(Crossbowman);
  expect(players[5]).toBeInstanceOf(Demiurge);
});

test('Игра возвращает единственного оставшегося игрока', () => {
  const player = new Player(0, 'Выживший');
  expect(play([player])).toBe(player);
  expect(play([])).toBeNull();
});

test('В автоматическом поединке остается победитель', () => {
  const warrior = new Warrior(0, 'Воин');
  const archer = new Archer(1, 'Лучник');
  const winner = play([warrior, archer]);
  expect(winner).toBeInstanceOf(Player);
  expect([warrior, archer]).toContain(winner);
  expect([warrior, archer].filter((player) => !player.isDead())).toHaveLength(1);
});

test('Королевская битва с шестью персонажами завершится', () => {
  const players = createPlayers();
  const winner = play(players);
  expect(winner).toBeInstanceOf(Player);
  expect(players.filter((player) => !player.isDead())).toEqual([winner]);
});
