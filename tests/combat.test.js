import Player from '../src/js/characters/Player';
import Warrior from '../src/js/characters/Warrior';
import Archer from '../src/js/characters/Archer';
import Knife from '../src/js/weapons/Knife';
import Arm from '../src/js/weapons/Arm';

beforeEach(() => {
  jest.spyOn(Math, 'random').mockReturnValue(0);
  jest.spyOn(console, 'log').mockImplementation(() => {});
});

afterEach(() => {
  jest.restoreAllMocks();
});

test('Движение ограничивается скоростью персонажа', () => {
  const warrior = new Warrior(6);
  expect(warrior.moveLeft(5)).toBe(4);
  expect(warrior.moveRight(2)).toBe(6);
  expect(warrior.move(1)).toBe(7);
  expect(warrior.move(-3)).toBe(5);
});

test('Блок, уклонение и получение урона обрабатываются по порядку', () => {
  const warrior = new Warrior();
  Math.random.mockReturnValue(0.99);
  warrior.takeAttack(20);
  expect(warrior.weapon.durability).toBe(480);
  expect(warrior.life).toBe(120);

  Math.random.mockReset().mockReturnValueOnce(0).mockReturnValueOnce(0.99);
  warrior.takeAttack(20);
  expect(warrior.life).toBe(120);
  expect(warrior.weapon.durability).toBe(480);

  Math.random.mockReturnValue(0);
  warrior.takeAttack(20);
  expect(warrior.life).toBe(100);
});

test('Сломанное оружие заменяется ножом, затем рукой', () => {
  const warrior = new Warrior();
  warrior.weapon.durability = 0;
  warrior.checkWeapon();
  expect(warrior.weapon).toBeInstanceOf(Knife);
  warrior.weapon.durability = 0;
  warrior.checkWeapon();
  expect(warrior.weapon).toBeInstanceOf(Arm);
  expect(warrior.checkWeapon()).toBeInstanceOf(Arm);
});

test('Атака не достигает противника за пределом дальности', () => {
  const warrior = new Warrior(0);
  const enemy = new Archer(3);
  expect(warrior.tryAttack(enemy)).toBe(0);
  expect(enemy.life).toBe(80);
  expect(warrior.weapon.durability).toBe(500);
});

test('Атака наносит урон, расходует прочность и отбрасывает при совпадении позиций', () => {
  const warrior = new Warrior(0);
  const enemy = new Archer(1);
  expect(warrior.tryAttack(enemy)).toBeGreaterThan(0);
  expect(enemy.life).toBeLessThan(80);
  expect(warrior.weapon.durability).toBeLessThan(500);
  warrior.position = 1;
  const previousLife = enemy.life;
  const damage = warrior.tryAttack(enemy);
  expect(damage).toBeGreaterThan(0);
  expect(enemy.position).toBe(2);
  expect(enemy.life).toBeCloseTo(previousLife - damage);
});

test('Игрок выбирает живого врага с минимальным здоровьем, исключая себя', () => {
  const first = new Player(0, 'Первый');
  const second = new Player(1, 'Второй');
  const third = new Player(2, 'Третий');
  first.life = 1;
  second.life = 20;
  third.life = 0;
  expect(first.chooseEnemy([
    first,
    second,
    third,
  ])).toBe(second);
  expect(first.chooseEnemy([first, third])).toBeNull();
});

test('Игрок движется в сторону противника, пока не окажется в радиусе удара', () => {
  const warrior = new Warrior(0);
  const enemy = new Archer(6);
  expect(warrior.moveToEnemy(enemy)).toBe(2);
  expect(warrior.moveToEnemy(enemy)).toBe(4);
  expect(warrior.moveToEnemy(enemy)).toBe(5);
  expect(warrior.moveToEnemy(enemy)).toBe(5);
  const rightWarrior = new Warrior(10);
  expect(rightWarrior.moveToEnemy(enemy)).toBe(8);
});

test('Ход выбирает врага, перемещается и атакует', () => {
  const warrior = new Warrior(0);
  const enemy = new Archer(2);
  warrior.turn([warrior, enemy]);
  expect(warrior.position).toBe(1);
  expect(enemy.life).toBeLessThan(80);
  enemy.life = 0;
  expect(() => enemy.turn([warrior, enemy])).not.toThrow();
});

test('Мертвый персонаж не может атаковать и не получает повторный урон', () => {
  const warrior = new Warrior();
  const enemy = new Archer();
  warrior.life = 0;
  expect(warrior.tryAttack(enemy)).toBe(0);
  enemy.life = 0;
  enemy.takeAttack(10);
  expect(enemy.life).toBe(0);
});
