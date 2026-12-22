import Weapon from '../src/js/weapons/Weapon';
import Arm from '../src/js/weapons/Arm';
import Bow from '../src/js/weapons/Bow';
import Sword from '../src/js/weapons/Sword';
import Knife from '../src/js/weapons/Knife';
import Staff from '../src/js/weapons/Staff';
import LongBow from '../src/js/weapons/LongBow';
import Axe from '../src/js/weapons/Axe';
import StormStaff from '../src/js/weapons/StormStaff';

test('Исходные параметры базового оружия', () => {
  expect(new Bow()).toMatchObject({
    name: 'Лук',
    attack: 10,
    durability: 200,
    range: 3,
  });
  expect(new Sword()).toMatchObject({
    name: 'Меч',
    attack: 25,
    durability: 500,
    range: 1,
  });
  expect(new Knife()).toMatchObject({
    name: 'Нож',
    attack: 5,
    durability: 300,
    range: 1,
  });
  expect(new Staff()).toMatchObject({
    name: 'Посох',
    attack: 8,
    durability: 300,
    range: 2,
  });
});

test('Улучшенное оружие наследует свойства и обновляет характеристики', () => {
  expect(new LongBow()).toBeInstanceOf(Bow);
  expect(new LongBow()).toMatchObject({
    attack: 15,
    durability: 200,
    range: 4,
  });
  expect(new Axe()).toBeInstanceOf(Sword);
  expect(new Axe()).toMatchObject({
    attack: 27,
    durability: 800,
    initDurability: 800,
  });
  expect(new StormStaff()).toBeInstanceOf(Staff);
  expect(new StormStaff()).toMatchObject({
    attack: 10,
    durability: 300,
    range: 3,
  });
});

test('Прочность оружия не уходит в минус', () => {
  const weapon = new Weapon('Старый меч', 20, 10, 1);
  expect(weapon.takeDamage(5).durability).toBe(5);
  expect(weapon.takeDamage(50).durability).toBe(0);
  expect(weapon.isBroken()).toBe(true);
  expect(weapon.getDamage()).toBe(0);
});

test('Оружие теряет половину урона при прочности ниже 30%', () => {
  const bow = new Bow();
  expect(bow.getDamage()).toBe(10);
  bow.takeDamage(140);
  expect(bow.durability).toBe(60);
  expect(bow.getDamage()).toBe(10);
  bow.takeDamage(10);
  expect(bow.getDamage()).toBe(5);
  expect(bow.isBroken()).toBe(false);
});

test('Рука не изнашивается', () => {
  const arm = new Arm();
  arm.takeDamage(300);
  expect(arm.durability).toBe(Infinity);
  expect(arm.isBroken()).toBe(false);
  expect(arm.getDamage()).toBe(1);
});
