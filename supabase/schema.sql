-- Схема бази сайту звітності. Запускати один раз у Supabase → SQL Editor.
-- Читати публічні дані можуть усі; змінювати — лише користувачі з роллю (Row Level Security).

create type app_role as enum ('admin', 'manager', 'member'); -- адміністратор, керівник, виконавець

-- Роль порожня, доки її не призначить адміністратор: сама реєстрація прав не дає
create table profiles (
  id uuid primary key references auth.users on delete cascade,
  email text,
  role app_role
);

create table project (
  id int primary key default 1 check (id = 1),
  title_uk text not null, title_en text not null,
  number text not null, funder_uk text not null, funder_en text not null,
  program_uk text not null, program_en text not null,
  starts_on date not null, ends_on date not null check (ends_on > starts_on),
  abstract_uk text not null, abstract_en text not null,
  goal_uk text not null, goal_en text not null,
  tasks_uk text[] not null, tasks_en text[] not null
);

create table team_members (
  id int generated always as identity primary key,
  name_uk text not null, name_en text not null,
  role_uk text not null, role_en text not null,
  affiliation_uk text not null, affiliation_en text not null,
  orcid text check (orcid ~ '^\d{4}-\d{4}-\d{4}-\d{3}[\dX]$'),
  position int not null default 0
);

create table work_packages (
  code text primary key,
  title_uk text not null, title_en text not null,
  starts_on date not null, ends_on date not null check (ends_on >= starts_on)
);

create table deliverables (
  code text primary key,
  wp text not null references work_packages,
  title_uk text not null, title_en text not null,
  due_on date not null,
  status text not null default 'planned' check (status in ('planned', 'in_progress', 'done'))
);

create table publications (
  id int generated always as identity primary key,
  title text not null check (title <> ''), authors text not null check (authors <> ''),
  venue text,
  published_on date not null check (published_on between '1990-01-01' and '2100-12-31'),
  year int generated always as (extract(year from published_on)::int) stored, -- рік завжди відповідає даті
  doi text, kind text not null check (kind in ('article', 'thesis', 'monograph')),
  indexing text not null default 'none' check (indexing in ('scopus', 'wos', 'professional', 'none')),
  created_by uuid references auth.users on delete set null default auth.uid(),
  created_at timestamptz not null default now()
);

create table events (
  id int generated always as identity primary key,
  title_uk text not null, title_en text not null,
  kind text not null check (kind in ('conference', 'seminar', 'workshop')),
  held_on date not null, participants int check (participants >= 0),
  url text check (url ~* '^https?://')
);

create table reports (
  id int generated always as identity primary key,
  kind text not null check (kind in ('interim', 'final')),
  period_start date not null, period_end date not null check (period_end > period_start),
  status text not null default 'draft' check (status in ('draft', 'submitted')),
  submitted_on date,
  -- Читати таблицю можуть усі, тому файл чернетки тут не зберігаємо
  file_url text check (file_url is null or (file_url ~* '^https?://' and status = 'submitted'))
);

create table kpis (
  id int generated always as identity primary key,
  title_uk text not null, title_en text not null,
  plan numeric check (plan >= 0), fact numeric not null default 0 check (fact >= 0),
  position int not null default 0
);

create table news (
  id int generated always as identity primary key,
  title_uk text not null, title_en text not null,
  body_uk text not null, body_en text not null,
  published_on date not null default current_date
);

-- Роль поточного користувача. security definer — щоб політики profiles не викликали самі себе
create function has_role(allowed app_role[]) returns boolean
  language sql stable security definer set search_path = ''
  as $$ select exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = any (allowed)) $$;

create function on_user_created() returns trigger
  language plpgsql security definer set search_path = ''
  as $$ begin insert into public.profiles (id, email) values (new.id, new.email); return new; end $$;
create trigger user_created after insert on auth.users for each row execute function on_user_created();

grant usage on schema public to anon, authenticated;

do $$
declare t text;
begin
  foreach t in array array['project','team_members','work_packages','deliverables','publications','events','reports','kpis','news'] loop
    execute format('alter table %I enable row level security', t);
    execute format('revoke all on %I from anon, authenticated', t);
    execute format('grant select on %I to anon, authenticated', t);
    execute format('grant insert, update, delete on %I to authenticated', t);
    execute format('create policy "читають усі" on %I for select using (true)', t);
    execute format('create policy "керівник і адміністратор" on %I for all to authenticated
      using (has_role(array[''admin'',''manager'']::app_role[])) with check (has_role(array[''admin'',''manager'']::app_role[]))', t);
  end loop;
end $$;

-- Виконавець додає публікації та змінює лише свої
create policy "виконавець додає" on publications for insert to authenticated
  with check (has_role(array['member']::app_role[]) and created_by = auth.uid());
create policy "виконавець змінює свої" on publications for update to authenticated
  using (has_role(array['member']::app_role[]) and created_by = auth.uid()) with check (created_by = auth.uid());
create policy "виконавець видаляє свої" on publications for delete to authenticated
  using (has_role(array['member']::app_role[]) and created_by = auth.uid());

alter table profiles enable row level security;
revoke all on profiles from anon, authenticated;
grant select, update on profiles to authenticated;
create policy "свій профіль" on profiles for select to authenticated using (id = auth.uid());
create policy "адміністратор бачить усіх" on profiles for select to authenticated using (has_role(array['admin']::app_role[]));
create policy "адміністратор призначає ролі" on profiles for update to authenticated
  using (has_role(array['admin']::app_role[])) with check (has_role(array['admin']::app_role[]));
