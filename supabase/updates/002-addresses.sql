-- 16.12.2026. Адреси лише з http(s); файл звіту — лише після подання.
-- Для бази, створеної до цієї зміни: нова schema.sql уже містить ці обмеження.
alter table events add constraint events_url_check check (url ~* '^https?://');
alter table reports add constraint reports_file_url_check check (file_url is null or (file_url ~* '^https?://' and status = 'submitted'));
