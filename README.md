# Science Reporting Portal

Сайт звітності наукового проєкту: паспорт, команда, робочі пакети, публікації, заходи, звіти та показники. Навчальний проєкт з дисципліни «Гнучкі методи розробки програмного забезпечення», ЗУНУ. Дані наукового проєкту умовні.

**Команда:** один учасник у ролях власника продукту, Scrum-майстра та розробника (погоджено з викладачем).

**Стек:** React, TypeScript, Vite, Supabase, GitHub Pages.

- [Дошка проєкту](https://github.com/users/4ndruxa/projects/1)
- [Карта історій](docs/design/карта-історій.svg) і [прототипи](docs/design)
- [Інструкція користувача](docs/user-guide.md)
- [Журнал змін](CHANGELOG.md)
- [Архітектура](docs/architecture.md)
- [Робоча угода](docs/working-agreement.md)
- [DoR і DoD](docs/definition-of-done.md)

## Запуск

Потрібен Node.js 22 або новіший.

1. `npm ci`
2. Скопіювати `.env.example` у `.env.local` і вписати адресу та публічний ключ Supabase.
3. `npm run dev`

Перевірки перед комітом: `npm run lint`, `npm test`, `npm run build`, `npm run test:e2e` (уперше — `npx playwright install chromium`).

## База даних

Файли запускають у Supabase → SQL Editor, кожен один раз.

- Нова база: `supabase/schema.sql`, потім `seed.sql` і `seed-results.sql`.
- Наявна база: файли з `supabase/updates` за номером.

Змінюючи базу, оновіть `schema.sql` і додайте файл у `supabase/updates` у тому самому PR.
