# Введение в кибербезопасность — лендинг курса

Лендинг курса «Введение в кибербезопасность» для **DEVOPS Academy**.
Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion.

## Запуск локально

```bash
npm install
npm run dev
```

Откройте http://localhost:3000

## Что нужно заменить перед публикацией

Плейсхолдеры, которые стоит отредактировать под реальные данные:

| Где | Файл | Что заменить |
|---|---|---|
| Ссылка на Telegram-бота | `components/FinalCTA.tsx` | `https://t.me/devopsacademy_bot` |
| Ссылка на регистрацию в Moodle | `components/FinalCTA.tsx` | `href="#"` у кнопки «Регистрация через Moodle» |
| Telegram-канал / контакты | `components/FinalCTA.tsx` | `@devopsacademy`, `info@devopsacademy.tj` |
| Дата старта потока | `components/Hero.tsx`, `components/FinalCTA.tsx` | `03.08.2026` |
| Стоимость курса | `components/Pricing.tsx` | значения `price: "уточняется"` |
| Фото/инициалы преподавателя | `components/Instructor.tsx` | инициалы «АТ» на реальное фото |

## Публикация на GitHub Pages (готовый сайт-ссылка)

Репозиторий уже содержит workflow `.github/workflows/deploy.yml`, который
собирает сайт и публикует его через GitHub Pages при каждом push в `main`.

1. Создайте новый репозиторий на GitHub и загрузите в него содержимое этой папки:
   ```bash
   git init
   git add .
   git commit -m "Cybersecurity course landing"
   git branch -M main
   git remote add origin https://github.com/<ваш-аккаунт>/<репозиторий>.git
   git push -u origin main
   ```
2. В репозитории откройте **Settings → Pages** и в поле **Source** выберите
   **GitHub Actions**.
3. Дождитесь завершения workflow во вкладке **Actions** — сайт появится по
   адресу `https://<ваш-аккаунт>.github.io/<репозиторий>/`.
4. Если это **project page** (адрес вида `.../<репозиторий>/`, а не
   `<аккаунт>.github.io`), откройте `next.config.mjs` и раскомментируйте
   `basePath` / `assetPrefix`, указав название репозитория — иначе шрифты,
   стили и картинки не подгрузятся.

## Структура

```
app/                 — страница (app/page.tsx) и глобальные стили
components/          — все секции лендинга (Hero, Program, Pricing, FAQ, ...)
```
