import play from '../src/js/game';
import Player from '../src/js/characters/Player';
import Warrior from '../src/js/characters/Warrior';
import Dwart from '../src/js/characters/Dwart';
import Bow from '../src/js/weapons/Bow';
import LongBow from '../src/js/weapons/LongBow';
import Weapon from '../src/js/weapons/Weapon';
import Knife from '../src/js/weapons/Knife';

test('Игра создает шесть типов персонажей', () => {
  const characters = play();
  expect(characters.map((character) => character.constructor.name)).toEqual([
    'Archer', 'Warrior', 'Mage', 'Dwart', 'Crossbowman', 'Demourge',
  ]);
});

test('Наследование персонажей и оружия', () => {
  expect(new Dwart()).toBeInstanceOf(Warrior);
  expect(new Dwart()).toBeInstanceOf(Player);
  expect(new LongBow()).toBeInstanceOf(Bow);
  expect(new LongBow()).toBeInstanceOf(Weapon);
});

test('Начальное оружие задано у каждого персонажа', () => {
  const weapons = play().map((character) => character.weapon.constructor.name);
  expect(weapons).toEqual(['Bow', 'Sword', 'Staff', 'Axe', 'LongBow', 'StormStaff']);
});

test('Игрок может заменить начальное оружие на нож', () => {
  const player = new Player();
  player.changeWeapon();
  expect(player.weapon).toBeInstanceOf(Knife);
});
