# YOLOland

YOLOland es un MVP completo para validar una coach de idiomas empática impulsada por IA. Permite que personas con nivel A2+ practiquen conversaciones diarias, reciban micro-retos gamificados y terminen cada sesión con un resumen accionable.

## Tech stack

- **Frontend**: Next.js 15 (App Router), TypeScript, Tailwind CSS, shadcn/ui, Zustand
- **Backend**: tRPC, NextAuth (Email magic link + Google), Prisma, PostgreSQL
- **IA**: OpenRouter (Gemma 2 9B IT), OpenAI Whisper STT, Edge TTS
- **Infra**: Docker, docker-compose con Postgres + pgvector, GitHub Actions (lint, typecheck, tests)
- **Testing**: Jest + Testing Library, Playwright smoke test
- **Analytics**: PostHog (cliente y servidor)

## Requisitos previos

- Node.js LTS
- pnpm `>=8`
- Docker + Docker Compose
- Claves para OpenRouter (usamos `OPENAI_API_KEY`), OpenAI Whisper, PostHog y NextAuth

## Configuración rápida

```bash
pnpm install
docker-compose up -d
pnpm prisma migrate dev --schema packages/db/prisma/schema.prisma
pnpm db:seed
cp .env.example .env.local
pnpm dev
```

Abre <http://localhost:3000> para ver la app. El pipeline de datos usa pnpm workspaces, por lo que los comandos superiores también funcionan desde la raíz.

## Ejecución de linters y tests

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm --filter web test:e2e
```

> Nota: en algunos entornos aislados el registro oficial de npm puede devolver `403 Forbidden` para paquetes con scope `@playwright` o `@types`. Ajusta tu `.npmrc` con `registry=https://registry.npmjs.org/` o ejecuta `pnpm config set @playwright:registry https://registry.npmjs.org/` antes de instalar dependencias. Si la restricción persiste, documenta la incidencia en tu informe de QA.

## Variables de entorno

Revisa `.env.example` para todos los valores esperados:

```env
DATABASE_URL=postgres://postgres:postgres@localhost:5432/yololand
OPENAI_API_KEY=sk-...
POSTHOG_API_KEY=phc_...
POSTHOG_HOST=https://app.posthog.com
NEXTAUTH_SECRET=super-secret
NEXTAUTH_URL=http://localhost:3000
EDGE_TTS_VOICE=es-ES-ElviraNeural
EMAIL_SERVER=smtp://user:pass@smtp.example.com:587
EMAIL_FROM="YOLOland <login@yololand.ai>"
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...
```

## Scripts útiles

- `pnpm dev`: arranca Next.js con hot reload
- `pnpm lint`: linting de la aplicación web
- `pnpm typecheck`: chequeo estricto de TypeScript
- `pnpm test`: ejecuta unit tests (Jest)
- `pnpm --filter web test:e2e`: corre el smoke test con Playwright
- `pnpm db:seed`: rellena starters, frases y ejercicios base

## Seed data

El seed incluye:

- 60 starters por idioma (es, fr, de, ja)
- 100 frases A2 por idioma
- 30 plantillas cloze por idioma
- Usuario de demostración `seed@yololand.ai`

## Despliegue en Vercel + Neon

1. Crea una base de datos Neon y actualiza `DATABASE_URL`.
2. Ejecuta `pnpm prisma migrate deploy` y `pnpm db:seed` desde un entorno con la base de datos accesible.
3. En Vercel, configura variables de entorno (`NEXTAUTH_URL` con el dominio final).
4. Habilita PostHog y credenciales OAuth (Google) en la consola correspondiente.

## CI/CD

- GitHub Actions ejecuta lint, typecheck, unit tests y Playwright en cada push.
- El Dockerfile produce una imagen lista para producción.

## Limpieza del código legado

La base de código anterior (Angular + Node legacy) se eliminó porque:

1. No satisfacía los requisitos de producto (no había coaching A2+, ni ejercicios embebidos ni analíticas).
2. Dependía de un stack obsoleto con dependencias sin soporte y riesgos de seguridad.
3. Era más rápido y seguro reconstruir un MVP moderno que intentar adaptar el sistema heredado.

Todo el dominio funcional se reimplementó en la nueva arquitectura Next.js/tRPC descrita arriba, de modo que no hay funcionalidades críticas pendientes del repositorio previo.

## Métricas de validación

Se registran en PostHog y la base de datos:

- Activación (onboarding + 5 turnos en la primera sesión)
- Enjoyment proxy (`funScore >= 4` o intención de retorno)
- Retención (boolean `returnIntent`)
- Comportamiento (duración media > 7 minutos, al menos 1 ejercicio por sesión)

¡Feliz práctica! 🚀
