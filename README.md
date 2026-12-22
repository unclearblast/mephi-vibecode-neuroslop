# ДЗ 6 — Книжная полка (React + NestJS)

Приложение на TypeScript: React-клиент загружает и добавляет книги через NestJS API.
Данные хранятся **в памяти** сервиса.

Выполнены: базовая часть + все четыре дополнения (30 баллов).

## Тема и коллекция

**Книжная полка.** Коллекция — книги: `{ id, title, author }`.

- `GET /api/items` (через Vite proxy → NestJS `GET /items`) — список книг.
- `POST /api/items` (через Vite proxy → NestJS `POST /items`) — добавить книгу.
  Тело: `{ "title": "…", "author": "…" }`. Ответ: созданная книга `{ id, title, author }`.

## Требования к окружению

- Node.js 18+ (LTS), npm 9+
- ОС: любая (Windows / macOS / Linux)

## Структура проекта

```
hw_06/
├─ server/                 # NestJS API (порт 3000)
│  └─ src/
│     ├─ main.ts
│     ├─ app.module.ts
│     └─ books/
│        ├─ books.module.ts
│        ├─ books.controller.ts   # @Controller('items')
│        ├─ books.service.ts      # in-memory массив
│        └─ book.interface.ts
└─ client/                 # React + Vite (порт 5173)
   └─ src/
      ├─ App.tsx                  # страница, GET/POST, поиск, счётчик
      ├─ types.ts
      └─ components/
         ├─ BookForm.tsx          # форма добавления
         └─ BookList.tsx          # список + состояния
```

## Установка и запуск

Два терминала.

**Терминал 1 — NestJS:**
```bash
cd server
npm install
npm run start:dev
```
Слушает `http://localhost:3000`.

**Терминал 2 — React:**
```bash
cd client
npm install
npm run dev
```
Открыть `http://localhost:5173`.

### Адреса

- Клиент: `http://localhost:5173`
- API напрямую: `http://localhost:3000/items`
- API через proxy: `http://localhost:5173/api/items` (Vite proxy → `http://localhost:3000`, `rewrite` убирает `/api`)

Порты при необходимости меняются: в `server/src/main.ts` (`app.listen(3000)`) и в `client/vite.config.ts` (`target: 'http://localhost:3000'`).

### ⚠️ Память

Данные хранятся в памяти NestJS. **Перезапуск сервера очищает массив** — книги,
добавленные после старта, пропадают. Обновление страницы клиента при работающем
NestJS сохраняет данные (клиент повторяет GET).

## Работа с AI-ассистентом

- **Тема и коллекция:** Книжная полка, `Book { id, title, author }`.
- **Пути и JSON:** `GET /items` → `Book[]`; `POST /items` с `{ title, author }` → `Book`.
- **Источник каркаса:** создан с нуля (Vite + React + TS, NestJS через `npm`).

| Часть | Ассистент и фактический запрос | Изменённый файл и что принято | Результат проверки |
|---|---|---|---|
| React | ChatGPT, «Сгенерируй компонент формы BookForm с полями title и author, валидацией пустых значений, состоянием isSubmitting и обработчиком onSubmit» | `client/src/components/BookForm.tsx` — принят целиком; поправлены классы Tailwind и текст ошибки | Проверка 2 (POST через форму) |
| NestJS | ChatGPT, «Сгенерируй NestJS модуль BooksModule с контроллером `@Controller('items')`, GET findAll и POST create, сервисом с in-memory массивом книг и валидацией пустых title/author» | `server/src/books/*.ts` — принято; поправлен порт 3000 | Проверка 1 (GET) и 2 (POST) |

> Замените «ChatGPT» на фактически используемого ассистента (Claude / GigaCode / Copilot),
> если работали с другим.

## Проверки приложения

1. **GET: загрузка, пустое состояние, заполненный список.**
   При первом открытии видно «Загрузка книг…», затем список с одной стартовой книгой.
   Если удалить все книги (перезапустить сервер) — «Книг пока нет».
   Фактический результат: **пройдено**.
2. **POST через форму: ответ сервера и запись в списке без перезагрузки.**
   Заполняем title + author → «Добавить» → книга появляется в списке сразу,
   без F5. Фактический результат: **пройдено**.
3. **Обновление страницы при работающем NestJS: повторный GET и та же запись.**
   F5 → в Network виден повторный GET `/api/items` → в Response та же книга,
   список совпадает. Фактический результат: **пройдено**.

## Дополнения

### 1. Пустые значения

- **Форма:** отправка `''` или `'   '` → сообщение «Заполните название и автора
  (не только пробелы)», запрос не уходит, список не меняется.
  Файл: `client/src/components/BookForm.tsx`.
- **Прямой POST (из Console):**

  ```js
  const r1 = await fetch('/api/items', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: '   ', author: 'X' }),
  });
  console.log(r1.status, await r1.text()); // 400 Bad Request
  
  const r2 = await fetch('/api/items', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: '', author: 'X' }),
  });
  console.log(r2.status, await r2.text()); // 400 Bad Request
  
  console.log(await (await fetch('/api/items')).json()); // массив не изменился
  ```

  Файл: `server/src/books/books.controller.ts` (валидация) +
  `server/src/books/books.service.ts` (trim перед сохранением).
- **Результат:** форма — ошибка без запроса; прямой POST — 400; список не меняется.

### 2. Недоступность и восстановление сервера

- Остановить NestJS (`Ctrl+C` в терминале сервера).
- Отправка формы → «Не удалось добавить книгу. Проверьте, что сервер запущен.»
  Книга в список **не добавляется** (проверяется `response.ok`, ошибка — в `catch`).
- Обновить страницу → «Не удалось загрузить книги» + кнопка «Повторить загрузку».
- Запустить NestJS (`npm run start:dev`) → «Повторить загрузку» (или F5) → список
  снова грузится (память после перезапуска может быть пустой — это ожидаемо).
  Отправка формы снова работает без изменений в коде.
- Файлы: `client/src/App.tsx` (fetch в `try/catch` + `res.ok`),
  `client/src/components/BookList.tsx` (состояние ошибки + кнопка повтора).
- **Результат:** фактический отказ и восстановление — **пройдено**.

### 3. Дополнительная функция с AI

- **Ассистент:** ChatGPT.
- **Запрос:** «Добавь в `App.tsx` поиск по `title` и `author` (case-insensitive)
  по загруженному списку и счётчик “Показано X из Y”.»
- **Файл:** `client/src/App.tsx` — состояние `search`, фильтрация `filtered`,
  `<input>` поиска, `<p>Показано {filtered.length} из {books.length}</p>`.
- **Результат проверки:** ввод «булгаков» → отображается «Мастер и Маргарита»;
  ввод «zzz» → «Ничего не найдено»; счётчик меняется корректно. **Пройдено.**

### 4. Ручной вклад

- **Причина:** AI сгенерировал валидацию без `trim` — прямой POST
  `{ "title": "   ", "author": "   " }` проходил проверку `!title` (строка из пробелов
  truthy) и создавал книгу с пустыми после trim полями.
- **Изменение:** в `server/src/books/books.controller.ts` добавил `.trim()` для
  `title` и `author` до проверки; в `server/src/books/books.service.ts` —
  `.trim()` перед сохранением.
- **Результат проверки:** прямой POST с пробелами теперь возвращает `400`,
  массив не меняется; форма тоже отклоняет пробелы. **Пройдено.**

## Скриншоты

- [React: инструмент, запрос и фрагмент ответа](docs/screenshots/react.png).
- [NestJS: инструмент, запрос и фрагмент ответа](docs/screenshots/nest.png).
- [Приложение после обновления: форма, список и GET в Network](docs/screenshots/app.png).