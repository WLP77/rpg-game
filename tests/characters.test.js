import Player from '../src/js/characters/Player';
import Warrior from '../src/js/characters/Warrior';
import Archer from '../src/js/characters/Archer';
import Mage from '../src/js/characters/Mage';
import Dwarf from '../src/js/characters/Dwarf';
import Crossbowman from '../src/js/characters/Crossbowman';
import Demiurge from '../src/js/characters/Demiurge';
import Arm from '../src/js/weapons/Arm';
import Axe from '../src/js/weapons/Axe';
import LongBow from '../src/js/weapons/LongBow';
import StormStaff from '../src/js/weapons/StormStaff';

beforeEach(() => {
  jest.spyOn(Math, 'random').mockReturnValue(0);
  jest.spyOn(console, 'log').mockImplementation(() => {});
});

afterEach(() => {
  jest.restoreAllMocks();
});

test('Базовый игрок имеет указанные характеристики и оружие', () => {
  const player = new Player(10, 'Герой');
  expect(player).toMatchObject({
    life: 100,
    magic: 20,
    speed: 1,
    attack: 10,
    agility: 5,
    luck: 10,
    description: 'Игрок',
    position: 10,
    name: 'Герой',
  });
  expect(player.weapon).toBeInstanceOf(Arm);
});

test('Расчет удачи, урона, здоровья и смерти', () => {
  const player = new Player(10, 'Герой');
  Math.random.mockReturnValue(0.4);
  expect(player.getLuck()).toBeCloseTo(0.5);
  expect(player.getDamage(1)).toBeCloseTo(5.5);
  expect(player.getDamage(2)).toBe(0);
  player.takeDamage(10);
  expect(player.life).toBe(90);
  expect(player.isDead()).toBe(false);
  player.takeDamage(1000);
  expect(player.life).toBe(0);
  expect(player.isDead()).toBe(true);
});

test('Базовые и улучшенные персонажи имеют правильные параметры', () => {
  expect(new Warrior()).toMatchObject({
    life: 120,
    speed: 2,
    attack: 10,
    description: 'Воин',
  });
  expect(new Archer()).toMatchObject({
    life: 80,
    magic: 35,
    attack: 5,
    agility: 10,
  });
  expect(new Mage()).toMatchObject({
    life: 70,
    magic: 100,
    attack: 5,
    agility: 8,
  });
  expect(new Dwarf()).toMatchObject({
    life: 130,
    attack: 15,
    luck: 20,
  });
  expect(new Crossbowman()).toMatchObject({
    life: 85,
    attack: 8,
    agility: 20,
    luck: 15,
  });
  expect(new Demiurge()).toMatchObject({
    life: 80,
    magic: 120,
    attack: 6,
    luck: 12,
  });
  expect(new Dwarf()).toBeInstanceOf(Warrior);
  expect(new Crossbowman()).toBeInstanceOf(Archer);
  expect(new Demiurge()).toBeInstanceOf(Mage);
  expect(new Dwarf().weapon).toBeInstanceOf(Axe);
  expect(new Crossbowman().weapon).toBeInstanceOf(LongBow);
  expect(new Demiurge().weapon).toBeInstanceOf(StormStaff);
});

test('Лучник усиливает дальнюю атаку пропорционально расстоянию', () => {
  const archer = new Archer();
  expect(archer.getDamage(1)).toBeCloseTo(0.5);
  expect(archer.getDamage(3)).toBeCloseTo(1.5);
  expect(archer.getDamage(4)).toBe(0);
});

test('Воин направляет урон в ману при низком здоровье и удаче', () => {
  const warrior = new Warrior();
  warrior.life = 50;
  Math.random.mockReturnValue(0.9);
  warrior.takeDamage(5);
  expect(warrior.life).toBe(50);
  expect(warrior.magic).toBe(15);
  warrior.magic = 0;
  warrior.takeDamage(5);
  expect(warrior.life).toBe(45);
});

test('Воин принимает обычный урон без срабатывания защиты', () => {
  const warrior = new Warrior();
  warrior.takeDamage(20);
  expect(warrior.life).toBe(100);
});

test('Маг защищается маной, пока она выше половины начального значения', () => {
  const mage = new Mage();
  mage.takeDamage(50);
  expect(mage.life).toBe(45);
  expect(mage.magic).toBe(88);
  mage.magic = 50;
  mage.takeDamage(20);
  expect(mage.life).toBe(25);
});

test('Гном снижает урон каждого шестого попадания при удаче', () => {
  const dwarf = new Dwarf();
  Math.random.mockReturnValue(0.7);
  for (let index = 0; index < 5; index += 1) {
    dwarf.takeDamage(2);
  }
  dwarf.takeDamage(10);
  expect(dwarf.life).toBe(115);
  expect(dwarf.hitsTaken).toBe(6);
});

test('Демиург усиливает атаку при оставшейся мане', () => {
  const demiurge = new Demiurge();
  Math.random.mockReturnValue(0.7);
  expect(demiurge.getDamage(2)).toBeCloseTo(9.84);
  demiurge.magic = 0;
  expect(demiurge.getDamage(2)).toBeCloseTo(6.56);
});
