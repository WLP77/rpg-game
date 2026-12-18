import './css/style.css';
import play from './js/game';

const characters = play();
const element = document.querySelector('#characters');

element.textContent = `Игра запущена. Создано персонажей: ${characters.length}.`;
