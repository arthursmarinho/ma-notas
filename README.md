# MA-Reviews

Hub cultural full-stack para buscar, organizar e avaliar livros, filmes/séries, músicas (álbuns e faixas) e vídeos do YouTube.

Projeto dedicado à minha eterna namorada, Milena — começamos a ler muitos livros e queríamos um lugar especial para guardar memórias e reviews (também de séries, filmes e músicas).

Pra sempre te amarei, meu amor!

<img src="https://umwsrnswiddcfshobxss.supabase.co/storage/v1/object/public/Images/GitHub%20read.me/Milena.jpeg" height="250px" width="250px" alt="Milena" />

## Stack

| Camada | Tecnologia |
| --- | --- |
| Frontend | Next.js (App Router), React, TypeScript, Tailwind |
| Backend | NestJS, class-validator, JWT (`@nestjs/jwt`) |
| Banco | PostgreSQL + Prisma |
| Cache | Redis (busca e metadados de mídia; **nunca** grava resultados de search no Postgres) |
| APIs externas | Google Books, TMDb, Deezer, YouTube Data API v3 |

Auth é **JWT própria** (register/login/`/auth/me`). Postgres pode estar hospedado no Supabase (ou outro provedor) — isso é só o host do banco, não autenticação via Supabase Auth.

## Monorepo

- `front-ma-notas` — UI editorial PT-BR
- `back-ma-notas` — API REST sob `/api`

## Como rodar (demo local)

1. **Redis** local: `redis://127.0.0.1:6379`
2. **Postgres** com `DATABASE_URL` + `DIRECT_URL` válidos
3. Backend:

```bash
cd back-ma-notas
cp .env.example .env   # preencher JWT_SECRET, DB, Redis, API keys
npm install
npm run prisma:migrate # aplicar schema (obrigatório para auth/shelf/review/profile)
npm run start:dev      # http://localhost:3001/api
```

4. Frontend:

```bash
cd front-ma-notas
cp .env.example .env.local
npm install
npm run dev            # http://localhost:3000
```

## Caminho de demo (MVP)

1. Buscar na home → abrir detalhe  
2. Criar conta / entrar  
3. Marcar status na estante  
4. Publicar avaliação  
5. Ver métrica **Concluídos este mês** em `/perfil`

## Escopo MVP (o que está no produto)

- Busca unificada + cache Redis  
- Páginas de detalhe (inclui embed YouTube)  
- Auth JWT  
- Estante (`WANT_TO_CONSUME` / `IN_PROGRESS` / `COMPLETED`) com persistência on-demand de `MediaItem`  
- Reviews CRUD (nota 1–5 + texto)  
- Perfil: estantes, histórico de reviews, conclusões do mês  

## Fora de escopo (V2)

Rede social, gamificação, recomendações automáticas, moderação admin, letras de música, etc. — ver `front-ma-notas/AGENTS.md`.

## Documentação por pacote

- [Backend README](./back-ma-notas/README.md) — env vars, endpoints, checklist curl  
- [Frontend README](./front-ma-notas/README.md) — setup Next e rotas  
- [Notas de migration](./back-ma-notas/prisma/MIGRATION_NOTES.md) — se o migrate ainda não foi aplicado
