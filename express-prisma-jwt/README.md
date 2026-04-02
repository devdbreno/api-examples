# Express + Prisma + JWT

## Setup

```bash
cp .env.example .env
docker compose up -d
npm install
npm run prisma:generate
npm run prisma:migrate
npm run dev
```

## Endpoints

- `POST /auth/register`
- `POST /auth/login`
- `GET /auth/me`
- `GET /users`
- `GET /users/:id`
- `POST /tasks`
- `GET /tasks?status=PENDING|IN_PROGRESS|DONE`
- `GET /health`
