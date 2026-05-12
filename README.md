# АКВАТЕРМ — Корпоративный сайт

B2B-сайт компании АКВАТЕРМ, Екатеринбург.

## Стек

- **Next.js 14** (App Router, SSR)
- **TypeScript** (strict mode)
- **Tailwind CSS**
- **React Hook Form + Zod** (формы и валидация)
- **Nodemailer** (отправка email через Яндекс SMTP)
- **Telegram Bot API** (уведомления менеджерам)

## Запуск

```bash
# Установить зависимости
npm install

# Настроить переменные окружения
cp .env.example .env.local
# Заполнить .env.local реальными данными

# Разработка
npm run dev

# Сборка для production
npm run build
npm run start
```

## Структура

```
src/
├── app/           # Next.js App Router страницы
│   ├── api/       # API-роуты (форма, КП)
│   ├── equipment/ # Каталог оборудования
│   ├── projects/  # Проекты
│   ├── service/   # Сервис
│   ├── about/     # О компании
│   ├── blog/      # Блог
│   ├── news/      # Новости
│   ├── contacts/  # Контакты
│   └── ...        # Юридические страницы
├── components/
│   ├── layout/    # Header, Footer
│   ├── sections/  # Секции страниц
│   └── ui/        # Базовые UI-компоненты
├── lib/
│   ├── data/      # Данные (оборудование, проекты, блог)
│   └── utils/     # Вспомогательные функции
└── types/         # TypeScript типы
```

## Переменные окружения

| Переменная | Описание |
|---|---|
| `SITE_URL` | Домен сайта |
| `SMTP_HOST` | SMTP-сервер |
| `SMTP_USER` | Email отправителя |
| `SMTP_PASS` | Пароль SMTP |
| `MAIL_TO` | Email получателя заявок |
| `TELEGRAM_BOT_TOKEN` | Токен Telegram-бота |
| `TELEGRAM_CHAT_ID` | Chat ID для уведомлений |
| `NEXT_PUBLIC_YM_ID` | ID счётчика Яндекс.Метрики |

## Наполнение контентом

Все данные находятся в `src/lib/data/`:
- `equipment.ts` — категории и позиции каталога
- `projects.ts` — проекты
- `blog.ts` — статьи, новости, отзывы, сертификаты, команда, FAQ

После получения контента от заказчика — заменить placeholder-данные.

## SEO

- SSR на всех страницах
- `<title>` и `<meta description>` на каждой странице
- Open Graph + Twitter Cards
- Schema.org разметка (Organization, Product, Article, FAQPage, BreadcrumbList)
- `sitemap.xml` генерируется автоматически (`/sitemap.xml`)
- `robots.txt` генерируется автоматически (`/robots.txt`)
- Хлебные крошки с BreadcrumbList

## Деплой на VPS (reg.ru)

1. Установить Node.js 20+, nginx
2. Клонировать репозиторий
3. Настроить `.env.local`
4. `npm install && npm run build`
5. Настроить nginx как reverse proxy на порт 3000
6. Настроить PM2 или systemd для запуска `npm start`
7. Настроить UFW, fail2ban, SSL (Let's Encrypt)
