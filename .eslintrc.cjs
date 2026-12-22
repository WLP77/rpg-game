module.exports = {
  root: true,
  env: {
    node: true,
    browser: true,
    jest: true,
    es2022: true,
  },
  extends: ['airbnb-base'],
  parserOptions: {
    ecmaVersion: 2022,
    sourceType: 'module',
  },
  rules: {
    'no-console': 'off',
  },
};
