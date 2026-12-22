import Player from './Player';
import Bow from '../weapons/Bow';
import Knife from '../weapons/Knife';
import Arm from '../weapons/Arm';

export default class Archer extends Player {
  constructor(position = 0, name = 'Лучник') {
    super(position, name);
    this.life = 80;
    this.initLife = 80;
    this.magic = 35;
    this.initMagic = 35;
    this.attack = 5;
    this.agility = 10;
    this.description = 'Лучник';

    this.weapon = new Bow();
    this.weaponChain = [
      Bow,
      Knife,
      Arm,
    ];
  }

  getDamage(distance) {
    if (distance > this.weapon.range) {
      return 0;
    }

    return ((this.attack + this.weapon.getDamage()) * this.getLuck()
      * Math.max(1, distance)) / this.weapon.range;
  }
}
