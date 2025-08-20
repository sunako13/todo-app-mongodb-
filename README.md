# Todo App — Express + MongoDB + Static Frontend

## Xususiyatlar
- Ro'yxatlar ko'rinadi
- Input + `+` tugmasi bilan yangi todo qo'shish (default `completed=false`)
- "Trash" tugmasi bosilganda `completed=true` bo'ladi (ustidan chiziladi)
- Qayta bosilsa `completed=false` bo'ladi
- Holat MongoDB da saqlanadi, sahifa refresh qilinsa ham saqlanib qoladi
- Backend: Express, Mongoose
- API: `GET /api/todos`, `POST /api/todos`, `POST /api/todos/update`, shuningdek `PATCH /api/todos/:id/toggle`
- Dockerize qilingan (`docker-compose` bilan Mongo + API)

## Lokal ishga tushirish (Docker)
```bash
cd todo-app
docker compose up --build
```
Brauzerda: http://localhost:3000

## Lokal (Docker-siz)
```bash
cp .env.example .env   # ixtiyoriy
npm install
npm start
```
Agar `.env` yaratmasangiz ham default `mongodb://localhost:27017/todoapp` ishlaydi.

## API
- `GET /api/todos` — hamma todolarni qaytaradi.
- `POST /api/todos` — body: `{ "title": "Matn" }`
- `POST /api/todos/update` — body: `{ "id": "<todoId>", "completed": true|false }`
- `PATCH /api/todos/:id/toggle` — holatini toggle qiladi.

Frontend `public/` ichida va server tomonidan statik tarzda beriladi.
