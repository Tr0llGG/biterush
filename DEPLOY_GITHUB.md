# Публикация BiteRush на GitHub и GitHub Pages

Пошаговая инструкция для Windows (PowerShell). Подставьте **свой логин GitHub** вместо `ВАШ_ЛОГИН`.

---

## 1. Подготовка репозитория на GitHub

1. Зайдите на [github.com](https://github.com) и войдите в аккаунт.
2. Нажмите **+** → **New repository**.
3. Имя репозитория: **`biterush`** (важно для путей в проекте).
4. Выберите **Public**.
5. **Не** добавляйте README, `.gitignore` и license — проект уже есть локально.
6. Нажмите **Create repository**.

Если репозиторий будет с **другим именем** (например `bite-rush`), откройте `vite.config.js` и в строке `base` замените `biterush` на имя репозитория. То же сделайте в `package.json` в поле `homepage`.

---

## 2. Настройка проекта перед публикацией

Откройте `package.json` и замените:

```json
"homepage": "https://ВАШ_ЛОГИН.github.io/biterush"
```

Пример: `"homepage": "https://ivanov.github.io/biterush"`

Проверьте сборку локально:

```powershell
cd C:\Users\vlad\biterush
npm install
npm run build
npm run preview
```

Откройте адрес из терминала (с путём `/biterush/`). Если всё отображается — можно публиковать.

---

## 3. Первый коммит и отправка на GitHub

В PowerShell:

```powershell
cd C:\Users\vlad\biterush

git init
git add .
git commit -m "BiteRush: учебный проект доставки еды"

git branch -M main
git remote add origin https://github.com/ВАШ_ЛОГИН/biterush.git
git push -u origin main
```

При первом `git push` GitHub может запросить вход (браузер или токен).

### Если `git` просит пароль

Используйте **Personal Access Token**, а не пароль от аккаунта:

1. GitHub → **Settings** → **Developer settings** → **Personal access tokens** → **Tokens (classic)**.
2. **Generate new token** → отметьте `repo`.
3. Скопируйте токен и вставьте его вместо пароля при `git push`.

---

## 4. Деплой на GitHub Pages

В проекте уже настроены скрипты `gh-pages` и `base: '/biterush/'` для production.

```powershell
cd C:\Users\vlad\biterush
npm run deploy
```

Команда выполнит `npm run build` и зальёт папку `dist` в ветку `gh-pages`.

---

## 5. Включение GitHub Pages в настройках

1. Откройте репозиторий на GitHub.
2. **Settings** → слева **Pages**.
3. В **Build and deployment** → **Source** выберите:
   - **Deploy from a branch**
   - Branch: **`gh-pages`**
   - Folder: **`/ (root)`**
4. Сохраните (**Save**).

Через 1–3 минуты сайт будет доступен по адресу:

**https://ВАШ_ЛОГИН.github.io/biterush/**

---

## 6. Обновление сайта после изменений

После правок в коде:

```powershell
git add .
git commit -m "Описание изменений"
git push

npm run deploy
```

Снова подождите 1–2 минуты и обновите страницу с **Ctrl+Shift+R**.

---

## 7. Частые проблемы

| Проблема | Решение |
|--------|---------|
| Белая страница на Pages | Проверьте `base` в `vite.config.js` — должно совпадать с именем репозитория (`/biterush/`). |
| 404 при обновлении страницы | Для SPA на GitHub Pages нужен `404.html` — скопируйте `index.html` в `404.html` в `public/` (см. ниже). |
| Картинки/видео не грузятся | Нужен интернет; hero и категории используют Wikimedia. |
| `npm run deploy` падает | Выполните `npm run build` отдельно и исправьте ошибки. |

### Опционально: редирект для React Router на GitHub Pages

Создайте файл `public/404.html` с содержимым как у `index.html` (Vite подставит скрипты при сборке), либо добавьте в `public/404.html`:

```html
<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8" />
    <title>BiteRush</title>
    <script>
      sessionStorage.redirect = location.href;
    </script>
    <meta http-equiv="refresh" content="0;URL='/biterush/'" />
  </head>
  <body></body>
</html>
```

Для учебного проекта достаточно переходить по ссылкам из меню, без прямых закладок на `/menu`.

---

## 8. Альтернатива: Vercel

1. Залейте проект на GitHub (шаги 1–3).
2. Зайдите на [vercel.com](https://vercel.com) → **Add New Project** → импортируйте репозиторий.
3. В `vite.config.js` для Vercel поставьте `base: '/'`.
4. Deploy — сайт откроется на `*.vercel.app` без пути `/biterush/`.

---

## Чеклист перед сдачей

- [ ] Сайт открывается локально: `npm run dev` → `http://localhost:5173/`
- [ ] Hero: видно фото/видео готовки
- [ ] Категории: 5 карточек с фото
- [ ] Репозиторий на GitHub, ветка `main`
- [ ] `npm run deploy` выполнен без ошибок
- [ ] GitHub Pages включён, ссылка открывается в браузере

Удачи со сдачей проекта.
