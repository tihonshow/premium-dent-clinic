# AURA Dental Clinic — Landing Page

Преміальний односторінковий лендинг стоматологічної клініки. Чистий HTML/CSS/JS без збірки — готовий до публікації на **GitHub Pages**.

🔗 Демо-структура: `index.html` + `assets/css/style.css` + `assets/js/main.js`

## Стек

- HTML5 (семантична розмітка, JSON-LD `Dentist` для SEO)
- CSS3 (custom properties, Grid/Flexbox, анімації, без препроцесорів і фреймворків)
- Vanilla JavaScript (без залежностей): мобільне меню, плавний скрол, scroll-reveal анімації, слайдер «До/Після», валідація форми
- Шрифти: Google Fonts (`Manrope`, `Cormorant Garamond`)
- Зображення: тимчасові фото з Unsplash (hotlink через CDN `images.unsplash.com`)

## Структура проєкту

```
stomatolog-portfolio/
├── index.html
├── robots.txt
├── sitemap.xml
├── .nojekyll
├── assets/
│   ├── css/style.css
│   ├── js/main.js
│   └── img/favicon.svg
└── README.md
```

## Локальний перегляд

Файл не вимагає збірки — достатньо відкрити `index.html` у браузері, або підняти локальний сервер (рекомендовано, щоб коректно працювали шляхи):

```bash
# Python
python -m http.server 8080

# Node.js
npx serve .
```

Далі відкрити `http://localhost:8080`.

## Публікація на GitHub Pages

1. Створіть репозиторій на GitHub і завантажте вміст цієї теки:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: AURA Dental Clinic landing"
   git branch -M main
   git remote add origin https://github.com/<ваш-акаунт>/<назва-репозиторію>.git
   git push -u origin main
   ```
2. У репозиторії відкрийте **Settings → Pages**.
3. У розділі **Build and deployment** оберіть джерело **Deploy from a branch**, гілку `main`, теку `/ (root)`.
4. Збережіть — за хвилину сайт буде доступний за адресою:
   `https://<ваш-акаунт>.github.io/<назва-репозиторію>/`
5. (Опційно) Підключіть власний домен через файл `CNAME` та вкладку **Custom domain** у налаштуваннях Pages.

Після публікації оновіть у `index.html`, `robots.txt` і `sitemap.xml` заглушку `https://example.com/` на реальну адресу сайту.

## Що потрібно замінити перед продакшеном

| Що | Де |
|---|---|
| Назва клініки, телефон, адреса, email | `index.html` (шапка, футер, розділ «Контакти», JSON-LD у `<head>`) |
| Instagram / Telegram посилання | `index.html` (розділ «Контакти» та футер) |
| Google Maps | розділ `#contacts` → замінити `src` іфрейма на реальну адресу через [Google Maps → Поділитися → Вбудувати карту] |
| Фото клініки, лікаря, кейсів «До/Після» | зараз використані тимчасові фото з Unsplash (безкоштовна ліцензія Unsplash License). Перед запуском замініть на реальні фото клініки та пацієнтів (за наявності згоди) |
| Ім'я та сертифікати лікаря | розділ `#doctor` |
| Відгуки | розділ `#reviews` — замінити на реальні відгуки пацієнтів |
| Форма запису | зараз форма симулює відправку в консоль браузера (`assets/js/main.js`, функція `submit`). Підключіть реальний бекенд — див. нижче |

## Підключення форми запису до бекенду

Форма (`#booking-form`) зараз лише валідується та показує повідомлення про успіх — без бекенду. Варіанти для статичного сайту:

**Formspree (найпростіше):**
```js
fetch("https://formspree.io/f/ВАШ_ID", {
  method: "POST",
  headers: { Accept: "application/json" },
  body: new FormData(form),
});
```

**Telegram-бот:** створіть бота через [@BotFather](https://t.me/BotFather), отримайте `chat_id`, і відправляйте `fetch` на `https://api.telegram.org/bot<TOKEN>/sendMessage` (краще через проміжний serverless-endpoint, щоб не світити токен у клієнтському коді).

Відповідний код знаходиться в `assets/js/main.js`, у обробнику `form.addEventListener("submit", ...)`.

## SEO

- Мета-теги `title`, `description`, `keywords`, Open Graph, Twitter Card — у `<head>` `index.html`
- Структуровані дані `schema.org/Dentist` (JSON-LD)
- `robots.txt` та `sitemap.xml` у корені
- Семантичні заголовки `h1–h3`, атрибути `alt` для всіх зображень
- Lazy-loading зображень (`loading="lazy"`), `fetchpriority="high"` для hero-зображення

## Доступність (a11y)

- «Skip to content» посилання
- Помітний фокус, коректні `aria-label`/`aria-expanded`
- Форма з `required`, `aria-live` статусом відправки
- Підтримка `prefers-reduced-motion`

## Ліцензія зображень

Тимчасові фото — з [Unsplash](https://unsplash.com) за [Unsplash License](https://unsplash.com/license) (безкоштовне використання, без обов'язкової атрибуції). Перед запуском реального сайту клініки рекомендується замінити їх на власні фотографії кабінету, лікарів та (за згодою) реальних кейсів пацієнтів.
