# RPG Game

Учебный проект по дисциплине «Разработка на JavaScript» (домашние задания № 13 и 14).

В проекте настроены npm, Babel, ESLint (Airbnb Base), Webpack и Jest. Персонажи и оружие разделены на ES-модули. Реализация игровой механики не входит в текущий этап.

## Установка

```bash
npm install
```

## Проверка

```bash
npm run lint
npm test
```

## Сборка

```bash
npm run build
npm run build:dev
```

Для запуска собранной страницы:

```bash
npm run build
npm start
```

Затем открыть http://localhost:8080.

`src/index.html` — шаблон HTMLWebpackPlugin; JavaScript и CSS подключаются при сборке автоматически. Webpack использует `babel-loader`, `css-loader` и MiniCssExtractPlugin. Результат сборки помещается в `dist/` и не сохраняется в Git.

## Структура

- `src/index.js` — точка входа приложения.
- `src/js/game.js` — запуск игры (`play`).
- `src/js/characters/` — классы персонажей.
- `src/js/weapons/` — классы оружия.
- `src/css/style.css` — стили.
- `tests/game.test.js` — проверки структуры классов.

`package-lock.json` создается командой `npm install` и включается в репозиторий для воспроизводимой установки.
