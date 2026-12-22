import Player from './Player';
import Sword from '../weapons/Sword';
import Knife from '../weapons/Knife';
import Arm from '../weapons/Arm';

export default class Warrior extends Player {
  constructor(position = 0, name = 'Воин') {
    super(position, name);
    this.life = 120;
    this.initLife = 120;
    this.speed = 2;
    this.description = 'Воин';

    this.weapon = new Sword();
    this.weaponChain = [
      Sword,
      Knife,
      Arm,
    ];
  }

  takeDamage(damage) {
    if (this.life < this.initLife / 2 && this.magic > 0 && this.getLuck() > 0.8) {
      this.magic = Math.max(0, this.magic - Math.max(0, damage));
      return this;
    }

    return super.takeDamage(damage);
  }
}
