import Player from './Player';
import Staff from '../weapons/Staff';
import Knife from '../weapons/Knife';
import Arm from '../weapons/Arm';

export default class Mage extends Player {
  constructor(position = 0, name = 'Маг') {
    super(position, name);
    this.life = 70;
    this.initLife = 70;
    this.magic = 100;
    this.initMagic = 100;
    this.attack = 5;
    this.agility = 8;
    this.description = 'Маг';

    this.weapon = new Staff();
    this.weaponChain = [
      Staff,
      Knife,
      Arm,
    ];
  }

  takeDamage(damage) {
    if (this.magic > this.initMagic / 2) {
      this.magic = Math.max(0, this.magic - 12);
      return super.takeDamage(damage / 2);
    }

    return super.takeDamage(damage);
  }
}
