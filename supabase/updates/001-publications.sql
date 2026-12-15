-- 15.12.2026. Рік публікації обчислюється з дати; виконавець може видалити свою публікацію.
-- Лише для бази, створеної до цієї зміни: нова schema.sql уже містить її.
alter table publications drop column year, drop column published_on;
alter table publications add column published_on date not null check (published_on between '1990-01-01' and '2100-12-31');
alter table publications add column year int generated always as (extract(year from published_on)::int) stored;
create policy "виконавець видаляє свої" on publications for delete to authenticated
  using (has_role(array['member']::app_role[]) and created_by = auth.uid());
