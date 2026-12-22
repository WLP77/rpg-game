import Warrior from './Warrior';
import Axe from '../weapons/Axe';
import Knife from '../weapons/Knife';
import Arm from '../weapons/Arm';

export default class Dwarf extends Warrior {
  constructor(position = 0, name = 'Гном') {
    super(position, name);
    this.life = 130;
    this.initLife = 130;
    this.attack = 15;
    this.luck = 20;
    this.description = 'Гном';

    this.weapon = new Axe();
    this.weaponChain = [
      Axe,
      Knife,
      Arm,
    ];
    this.hitsTaken = 0;
  }

  takeDamage(damage) {
    this.hitsTaken += 1;
    const protectedHit = this.hitsTaken % 6 === 0 && this.getLuck() > 0.5;
    return super.takeDamage(protectedHit ? damage / 2 : damage);
  }
}
