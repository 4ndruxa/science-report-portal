-- Умовні публікації, заходи, звіти та показники. Запускати один раз після schema.sql і seed.sql.
insert into publications (title, authors, venue, published_on, kind, indexing) values
  ('Огляд методів семантичного пошуку (умовний запис)', 'Учасник 1, Учасник 2', 'Умовний фаховий журнал', '2026-04-15', 'article', 'professional'),
  ('Вимоги до систем підтримки з перевіркою оператором (умовний запис)', 'Учасник 2', 'Умовна конференція', '2026-06-10', 'thesis', 'none'),
  ('Набір звернень для порівняння моделей (умовний запис)', 'Учасник 1, Учасник 3', 'Умовний міжнародний журнал', '2026-10-05', 'article', 'scopus');

insert into events (title_uk, title_en, kind, held_on, participants) values
  ('Семінар «Вимоги до системи»', 'Seminar: System Requirements', 'seminar', '2026-05-20', 14),
  ('Воркшоп із розмітки звернень', 'Workshop on Ticket Annotation', 'workshop', '2026-09-24', 9),
  ('Семінар «Результати порівняння моделей»', 'Seminar: Model Comparison Results', 'seminar', '2027-02-18', null);

insert into reports (kind, period_start, period_end, status, submitted_on) values
  ('interim', '2026-01-01', '2026-06-30', 'submitted', '2026-07-10'),
  ('interim', '2026-07-01', '2026-12-31', 'draft', null);

insert into kpis (title_uk, title_en, plan, fact, position) values
  ('Статті у фахових виданнях', 'Articles in professional journals', 4, 1, 1),
  ('Публікації у Scopus / WoS', 'Scopus / WoS publications', 2, 1, 2),
  ('Тези конференцій', 'Conference abstracts', 6, 1, 3),
  ('Проведені семінари', 'Seminars held', 3, 1, 4),
  ('Залучені студенти', 'Students involved', 5, 2, 5),
  ('Завершені результати', 'Completed deliverables', 11, 3, 6);
