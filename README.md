# BiteRush — фудтех-платформа (учебный проект)

Сервис доставки еды на **React 18** + **React Bootstrap 2.x** по ТЗ дисциплины «Фронтенд-разработка».

## Запуск локально

```bash
npm install
npm run dev
```

Откройте в браузере адрес из терминала (локально это обычно `http://localhost:5173/`).

## Сборка

```bash
npm run build
npm run preview
```

## Деплой на GitHub Pages

Подробная пошаговая инструкция: **[DEPLOY_GITHUB.md](./DEPLOY_GITHUB.md)** (создание репозитория, push, `npm run deploy`, настройка Pages).

Кратко:

```bash
# В package.json укажите homepage: https://ВАШ_ЛОГИН.github.io/biterush
npm run deploy
```

Сайт: `https://ВАШ_ЛОГИН.github.io/biterush/`

## Деплой на Vercel

Подключите репозиторий к Vercel. В настройках проекта укажите:

- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Base path** (если нужен подпуть): совпадает с `base` в `vite.config.js`

Для корня домена (`/`) измените в `vite.config.js` строку `base: '/'`.

## Реализованные требования ТЗ

- 5 страниц: Главная, Меню, Корзина, Контакты, 404
- React Router v6, модалка кастомизации с динамической ценой
- Корзина (Context + localStorage), +/- количество, минимум 3000 ₸
- Scroll-spy на меню (Intersection Observer)
- Formik + Yup, карта зон (react-leaflet), QR-код
- Счётчик и сумма в навбаре, адаптив, дизайн по палитре ТЗ

### Бонусы (+20)

- Условное поле «Сдача с» при оплате наличными
- Toast при добавлении в корзину
- Страница успешного заказа `/order-success/:orderId`
- Пульсация иконки корзины

## Структура

Соответствует рекомендациям из ТЗ: `src/components`, `src/pages`, `src/context`, `src/data`.
