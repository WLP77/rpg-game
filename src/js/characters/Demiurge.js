import Mage from './Mage';
import StormStaff from '../weapons/StormStaff';
import Knife from '../weapons/Knife';
import Arm from '../weapons/Arm';

export default class Demiurge extends Mage {
  constructor(position = 0, name = 'Демиург') {
    super(position, name);
    this.life = 80;
    this.initLife = 80;
    this.magic = 120;
    this.initMagic = 120;
    this.attack = 6;
    this.luck = 12;
    this.description = 'Демиург';

    this.weapon = new StormStaff();
    this.weaponChain = [
      StormStaff,
      Knife,
      Arm,
    ];
  }

  getDamage(distance) {
    const damage = super.getDamage(distance);
    return this.magic > 0 && damage > 0 && this.getLuck() > 0.6
      ? damage * 1.5 : damage;
  }
}
