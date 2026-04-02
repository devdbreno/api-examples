# API Examples for Technical Interviews

Quatro exemplos independentes de API para reaproveito em testes tecnicos:

- `express-typeorm-jwt`
- `express-prisma-jwt`
- `nest-typeorm-jwt`
- `nest-prisma-jwt`

Todos usam:

- TypeScript
- PostgreSQL
- `docker compose` para subir o banco
- JWT para autenticacao
- modulo de usuarios com cadastro, login, perfil autenticado e consulta de usuarios
- relacao `1:N` entre `users` e `tasks`
- filtro por query params em `GET /tasks`

## Endpoints padrao

Todos os exemplos expoem a mesma ideia de endpoints:

- `POST /auth/register`
- `POST /auth/login`
- `GET /auth/me`
- `GET /users`
- `GET /users/:id`
- `POST /tasks`
- `GET /tasks?status=PENDING|IN_PROGRESS|DONE`
- `GET /health`

## Como usar

Entre em uma das quatro pastas e siga o fluxo:

```bash
cp .env.example .env
docker compose up -d
npm install
```

Depois:

- Projetos com TypeORM:

```bash
npm run typeorm:migrate
npm run dev
```

- Projetos com Prisma:

```bash
npm run prisma:generate
npm run prisma:migrate
npm run dev
```

## Observacoes

- Os projetos foram separados em quatro pastas para facilitar copia e reaproveito.
- Cada exemplo usa portas diferentes de app e banco para evitar choque acidental.
- A senha do usuario e armazenada com `bcryptjs`.
- O JWT contem `sub`, `email` e `name`.
