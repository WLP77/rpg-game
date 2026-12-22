import './css/style.css';
import play, { createPlayers } from './js/game';

const players = createPlayers();
const winner = play(players);
const element = document.querySelector('#characters');

element.textContent = winner
  ? `Игра завершена. Победитель: ${winner.name}. Осталось здоровья: ${winner.life.toFixed(2)}.`
  : 'Игра завершена без победителя.';
