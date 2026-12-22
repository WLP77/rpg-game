import Arm from '../weapons/Arm';
import Knife from '../weapons/Knife';

export default class Player {
  constructor(position = 0, name = 'Игрок') {
    this.life = 100;
    this.initLife = 100;
    this.magic = 20;
    this.initMagic = 20;
    this.speed = 1;
    this.attack = 10;
    this.agility = 5;
    this.luck = 10;
    this.description = 'Игрок';

    this.weapon = new Arm();
    this.weaponChain = [Arm];

    this.position = position;
    this.name = name;
  }

  getLuck() {
    return ((Math.random() * 100) + this.luck) / 100;
  }

  getDamage(distance) {
    if (distance > this.weapon.range) {
      return 0;
    }

    const effectiveDistance = Math.max(1, distance);
    return ((this.attack + this.weapon.getDamage()) * this.getLuck()) / effectiveDistance;
  }

  takeDamage(damage) {
    this.life = Math.max(0, this.life - Math.max(0, damage));
    return this;
  }

  isDead() {
    return this.life === 0;
  }

  moveLeft(distance) {
    this.position -= Math.min(Math.abs(distance), this.speed);
    return this.position;
  }

  moveRight(distance) {
    this.position += Math.min(Math.abs(distance), this.speed);
    return this.position;
  }

  move(distance) {
    return distance < 0 ? this.moveLeft(distance) : this.moveRight(distance);
  }

  isAttackBlocked() {
    return this.getLuck() > (100 - this.luck) / 100;
  }

  dodged() {
    return this.getLuck() > (100 - this.agility - (this.speed * 3)) / 100;
  }

  takeAttack(damage) {
    if (this.isDead()) {
      return;
    }

    if (this.isAttackBlocked()) {
      this.weapon.takeDamage(damage);
      console.log(`${this.name} блокирует атаку оружием.`);
      this.checkWeapon();
    } else if (this.dodged()) {
      console.log(`${this.name} уклоняется от атаки.`);
    } else {
      this.takeDamage(damage);
      console.log(`${this.name} получает ${damage.toFixed(2)} урона.`);
    }
  }

  checkWeapon() {
    if (!this.weapon.isBroken()) {
      return this.weapon;
    }

    const index = this.weaponChain.findIndex((Type) => this.weapon instanceof Type);
    const NextWeapon = this.weaponChain[index + 1] || Knife;
    this.weapon = new NextWeapon();
    console.log(`${this.name} использует оружие: ${this.weapon.name}.`);
    return this.weapon;
  }

  tryAttack(enemy) {
    if (!enemy || this.isDead() || enemy.isDead()) {
      return 0;
    }

    const distance = Math.abs(this.position - enemy.position);
    this.checkWeapon();

    if (distance > this.weapon.range) {
      return 0;
    }

    this.weapon.takeDamage(10 * this.getLuck());
    const damage = this.getDamage(Math.max(1, distance));

    if (distance === 0) {
      enemy.moveRight(1);
      enemy.takeAttack(damage * 2);
    } else {
      enemy.takeAttack(damage);
    }

    console.log(`${this.name} атакует ${enemy.name}.`);
    this.checkWeapon();
    return damage * (distance === 0 ? 2 : 1);
  }

  chooseEnemy(players) {
    return players.filter((player) => player !== this && !player.isDead())
      .reduce((weakest, player) => {
        if (!weakest || player.life < weakest.life) {
          return player;
        }
        return weakest;
      }, null);
  }

  moveToEnemy(enemy) {
    if (!enemy) {
      return this.position;
    }

    const distance = enemy.position - this.position;
    const shift = Math.max(0, Math.abs(distance) - this.weapon.range);
    if (shift > 0) {
      this.move(Math.sign(distance) * shift);
    }

    return this.position;
  }

  turn(players) {
    if (this.isDead()) {
      return;
    }

    const enemy = this.chooseEnemy(players);
    if (enemy) {
      this.checkWeapon();
      this.moveToEnemy(enemy);
      this.tryAttack(enemy);
    }
  }
}
