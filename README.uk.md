# SauceDemo AI Tests

[English](README.md) | **Українська**

Навчальний проєкт для UI-тестування [SauceDemo](https://www.saucedemo.com) за допомогою Playwright і TypeScript.

Тести перевіряють вхід, помилки авторизації, каталог товарів, сортування, кошик та оформлення замовлення.
Спільні інструкції для AI-інструментів містяться в [AGENTS.md](AGENTS.md). Claude Code імпортує їх через [CLAUDE.md](CLAUDE.md).

## Початок роботи

Використовуй Node.js 24 (версію вказано в `.nvmrc`).

```bash
npm ci
npx playwright install chromium
npm run check
npm test
```

| Команда               | Призначення                                           |
| --------------------- | ----------------------------------------------------- |
| `npm test`            | Запуск усіх тестів, включно з підготовкою авторизації |
| `npm run test:smoke`  | Запуск основних сценаріїв із тегом `@smoke`           |
| `npm run test:headed` | Запуск тестів із видимим вікном браузера              |
| `npm run test:debug`  | Налагодження через Playwright Inspector               |
| `npm run ui-mode`     | Відкриття інтерактивного режиму Playwright            |
| `npm run report`      | Відкриття HTML-звіту останнього запуску               |
| `npm run check`       | Перевірки TypeScript та ESLint                        |
| `npm run format`      | Форматування файлів через Prettier                    |

Запуск одного файлу або вибір тестів за назвою:

```bash
npx playwright test tests/ui/saucedemo/checkout.spec.ts
npx playwright test -g "sorts by"
```

## Структура проєкту

| Шлях                          | Призначення                                                |
| ----------------------------- | ---------------------------------------------------------- |
| `tests/ui/saucedemo/`         | Сценарії входу, каталогу та оформлення замовлення          |
| `tests/setup/auth.setup.ts`   | Вхід перед тестами та збереження сесії                     |
| `tests/fixtures.ts`           | Фікстури Page Object                                       |
| `src/pages/saucedemo/`        | Сторінки: локатори, дії та перевірки стану                 |
| `src/components/saucedemo/`   | Спільні компоненти: шапка та картка товару                 |
| `src/data/`                   | Користувачі, товари та генератор даних покупця             |
| `src/config/env.ts`           | Налаштування середовища з перевіркою через zod             |
| `src/utils/step.ts`           | Декоратор `@step` для кроків у звіті                       |
| `.github/workflows/tests.yml` | Перевірки та запуск тестів у Chromium через GitHub Actions |

Проєкт `setup` виконує вхід і зберігає сесію в `.auth/saucedemo-user.json`.
Проєкт `saucedemo` залежить від `setup` і створює окремий контекст браузера для кожного тесту.
Тести форми входу явно використовують порожню сесію.

Налаштування за замовчуванням дають змогу запускати тести без файлу `.env`. Щоб змінити їх, скопіюй
`.env.example` у `.env`. За замовчуванням використовуються публічні навчальні облікові дані SauceDemo.
Сесії, `.env`, залежності та звіти виключені з Git через `.gitignore`.

У GitHub Actions після `npm ci` виконуються `npm run check`, встановлення Chromium та запуск тестів.
HTML-звіт доступний як артефакт запуску workflow.

## AI-навички

Спільні skills зберігаються в `.claude/skills/` для Claude Code.
Codex знаходить їх через відносні символічні посилання на каталоги в `.agents/skills/`.
Обидва шляхи ведуть до тих самих файлів.

| Шлях                                                 | Призначення                                              |
| ---------------------------------------------------- | -------------------------------------------------------- |
| `.claude/skills/analyze-playwright-failure/SKILL.md` | Основні інструкції для аналізу падінь                    |
| `.agents/skills/analyze-playwright-failure`          | Символічне посилання для Codex на основний каталог skill |

Редагуй вміст skills у `.claude/skills/`. Зберігай посилання в Git і використовуй робочу копію з підтримкою символічних посилань.
Файл `CLAUDE.md` імпортує спільні правила проєкту з `AGENTS.md`.

Щоб вибрати skill для аналізу падінь, використовуй `/analyze-playwright-failure` у Claude Code або
`$analyze-playwright-failure` у Codex. Додай назву тесту, помилку та шляхи до потрібних артефактів.

## Мови документації

Основна документація написана англійською. [README.uk.md](README.uk.md) містить український переклад.
Спільні інструкції для AI-інструментів зберігаються в `AGENTS.md`; Claude Code імпортує їх через `CLAUDE.md`.
