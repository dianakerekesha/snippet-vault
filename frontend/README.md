# Mini Snippet Vault

## Як запустити локально

### 1. Backend
cd backend
npm install
# Створити .env на основі .env.example
npm run start:dev

### 2. Frontend
cd frontend
npm install
# Створити .env.local на основі .env.example
npm run dev

## Змінні оточення (.env.example)

Файли `.env.example` знаходяться у відповідних папках `backend/` та `frontend/`.

**Backend:**
- `PORT`: порт сервера (3000 за замовчуванням).
- `MONGODB_URI`: рядок підключення до бази даних MongoDB.

**Frontend:**
- `NEXT_PUBLIC_API_URL`: URL-адреса бекенд-сервера для запитів з клієнта.

## Як перевірити API (Ендпоінти)

Базовий URL: `http://localhost:3000`

- `GET /snippets` — отримати список (параметри: `q` для пошуку, `page` для пагінації).
- `GET /snippets/:id` — отримати один запис.
- `POST /snippets` — створити новий (Body: `{ title, content, type, tags }`).
- `PATCH /snippets/:id` — редагувати.
- `DELETE /snippets/:id` — видалити.

## Білд та запуск у прод-режимі

### Backend
cd backend
npm run build
npm run start:prod

### Frontend
cd frontend
npm run build
npm run start

## Що не встигла і як би доробила
Через обмеження в часі не було повноцінно реалізовано стани завантаження (Loading), обробку помилок (Error) та відображення порожнього списку (Empty state), що планується виправити за допомогою Skeleton Loaders та інформативних заглушок. Функціонал пошуку та редагування потребує додаткового доопрацювання для більш стабільної синхронізації фронтенду з базою даних. У майбутньому я б додала валідацію форм на боці клієнта та тост-сповіщення для покращення зворотного зв'язку з користувачем. Також для підвищення якості коду варто покрити ключові сервіси бекенду Unit-тестами на Jest.