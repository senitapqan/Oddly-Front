# Oddly Frontend — Development Guide

## Стек

- Next.js 16 (App Router, Turbopack), React 19, TypeScript 5.7
- UI: Tailwind CSS 3 + shadcn/ui (Radix UI primitives), Lucide React иконки
- Формы: React Hook Form + Zod валидация
- Auth: Context API + JWT токен в localStorage
- Пакетный менеджер: pnpm

## Команды

```bash
# Запуск dev-сервера (Turbopack)
pnpm dev

# Production билд
pnpm build

# Запуск production
pnpm start

# Линтер
pnpm lint
```

## Структура

```
app/                              # Next.js App Router
├── layout.tsx                    # Root layout + providers
├── globals.css                   # Tailwind + CSS-переменные темы
├── page.tsx                      # Лендинг (/)
├── login/                        # Страница входа
├── register/                     # Регистрация (выбор роли)
├── feed/                         # Публичная лента объявлений
├── offers/[id]/                  # Детальная страница объявления
└── dashboard/                    # Защищённые маршруты
    ├── layout.tsx                # Dashboard layout + AuthGuard
    ├── browse/                   # Просмотр объявлений (фермер)
    ├── offers/                   # Управление объявлениями (ресторан)
    │   ├── new/                  # Создание объявления
    │   └── [id]/edit/            # Редактирование
    ├── reservations/             # Бронирования
    └── profile/                  # Профиль пользователя

components/
├── providers.tsx                 # AuthProvider + Toaster
├── auth-guard.tsx                # Обёртка аутентификации
├── navbar.tsx                    # Навигация (адаптивная)
├── dashboard-nav.tsx             # Боковая навигация dashboard
├── offer-form.tsx                # Форма создания/редактирования
├── offer-card.tsx                # Карточка объявления
├── photo-upload.tsx              # Загрузка фото
├── pagination-controls.tsx       # Пагинация
├── hero.tsx, features.tsx, ...   # Секции лендинга
└── ui/                           # shadcn/ui компоненты (50+)

lib/
├── auth-context.tsx              # AuthProvider + useAuth() хук
├── api.ts                        # API клиент (apiGet, apiPost, apiPatch, apiDelete, apiUploadFiles)
├── types.ts                      # TypeScript интерфейсы
└── utils.ts                      # cn() — clsx + tailwind-merge

hooks/
├── use-toast.ts                  # Тост-уведомления
└── use-mobile.tsx                # Определение мобильного устройства
```

## Конвенции кода

- Все клиентские компоненты помечены `"use client"`
- Стили: utility-first Tailwind, никаких CSS-модулей
- Компоненты: функциональные + хуки, без классов
- Формы: React Hook Form + Zod-схема + FormField обёртка
- Типы: строгий TypeScript, общие типы в `lib/types.ts`
- Роли: `"RESTAURANT"` | `"FARMER"` — влияют на навигацию и доступ
- Уведомления: Sonner (toast)
- Утилита `cn()` для объединения классов

## API интеграция

- Базовый URL: `http://localhost:8000/api`
- Клиент: `lib/api.ts` — обёртки над fetch с автоматической подстановкой Bearer токена
- Обработка ошибок: кастомный `ApiError` класс
- SSR-safe: проверка `typeof window` перед доступом к localStorage

### Эндпоинты

| Метод | URL | Описание |
|-------|-----|----------|
| POST | `/auth/login` | Вход |
| POST | `/auth/register` | Регистрация |
| GET | `/auth/me` | Текущий пользователь |
| GET/POST | `/offers` | Список / создание объявлений |
| GET | `/offers/my` | Мои объявления |
| GET/PATCH/DELETE | `/offers/{id}` | Объявление по ID |
| GET | `/feed` | Публичная лента (пагинация) |
| POST | `/reservations` | Создать бронирование |
| GET | `/reservations/my` | Мои бронирования |
| GET | `/reservations/incoming` | Входящие бронирования (ресторан) |
| POST | `/reservations/{id}/complete` | Завершить |
| POST | `/reservations/{id}/cancel` | Отменить |

## Аутентификация

- `AuthProvider` → React Context с user, token, loading
- Токен хранится в `localStorage`
- При загрузке: автоматический запрос `/auth/me`
- `AuthGuard` — редирект на `/login` если не авторизован
- `RoleGuard` — ограничение по роли (RESTAURANT/FARMER)

## Дизайн-система

- Основной цвет (зелёный): `hsl(158, 40%, 28%)`
- Акцент (жёлтый): `hsl(44, 80%, 55%)`
- Шрифт: DM Sans (основной), Space Mono (моноширинный)
- Тёмная тема: поддержка через `next-themes` (class strategy)
- Радиус скругления: CSS-переменная `--radius`
- Конфигурация shadcn: `components.json`

## Добавление UI компонентов

```bash
# shadcn/ui CLI для добавления новых компонентов
pnpx shadcn@latest add <component-name>
```

Компоненты генерируются в `components/ui/` и могут быть кастомизированы.
