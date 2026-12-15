# RPG-game

Учебный проект для настройки рабочего окружения JavaScript: npm, Babel и ESLint.

## Установка

Требуется Node.js и npm.

```bash
npm install
```

## Проверка стиля

```bash
npm run lint
```

Используется конфигурация Airbnb Base. Для совместимости с этим набором правил установлена версия ESLint 8.57.1 и файл `.eslintrc.cjs`.

## Сборка

```bash
npm run build
```

Babel преобразует код из `src/` в `dist/`, используя `@babel/preset-env` и `core-js@3`. Папка `dist/` исключена из Git.

## Проверка работы

```bash
node -e "console.log(require('./'))"
```

Ожидаемый результат: массив из двух персонажей с положительным здоровьем — мечника и мага.

Исходный пример находится в `src/index.js`, а `index.js` — точка входа пакета.
