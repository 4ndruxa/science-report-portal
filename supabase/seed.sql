-- Початкові дані. Науковий проєкт, учасники та дати умовні (навчальний сценарій).
insert into project (title_uk, title_en, number, funder_uk, funder_en, program_uk, program_en, starts_on, ends_on, abstract_uk, abstract_en, goal_uk, goal_en, tasks_uk, tasks_en) values (
  'Методи та програмні засоби семантичного пошуку для автоматизованої обробки звернень служби підтримки',
  'Semantic Search Methods and Software for Automated Support Ticket Processing',
  'умовний', 'Міністерство освіти і науки України', 'Ministry of Education and Science of Ukraine',
  'Держбюджетна науково-дослідна робота', 'State-funded research project', '2026-01-01', '2027-12-31',
  'Проєкт досліджує, як знаходити схожі звернення за змістом, а не за збігом слів, і пропонувати оператору готову відповідь для перевірки.',
  'The project studies how to find similar tickets by meaning rather than by matching words and to suggest an answer for the operator to review.',
  'Скоротити час обробки звернень завдяки семантичному пошуку з перевіркою оператором.',
  'Reduce ticket handling time with semantic search reviewed by an operator.',
  array['Проаналізувати методи семантичного пошуку', 'Підготувати набір даних і порівняти моделі', 'Розробити програмний прототип', 'Провести апробацію'],
  array['Review semantic search methods', 'Prepare a dataset and compare models', 'Develop a software prototype', 'Run a pilot study']);

insert into team_members (name_uk, name_en, role_uk, role_en, affiliation_uk, affiliation_en, position) values
  ('Учасник 1 (умовний)', 'Member 1 (fictional)', 'Керівник проєкту', 'Principal investigator', 'ЗУНУ, кафедра комп’ютерних наук', 'WUNU, Department of Computer Science', 1),
  ('Учасник 2 (умовний)', 'Member 2 (fictional)', 'Відповідальний виконавець', 'Lead researcher', 'ЗУНУ, кафедра комп’ютерних наук', 'WUNU, Department of Computer Science', 2),
  ('Учасник 3 (умовний)', 'Member 3 (fictional)', 'Виконавець, розробник', 'Researcher, developer', 'ЗУНУ, кафедра комп’ютерних наук', 'WUNU, Department of Computer Science', 3);

insert into work_packages (code, title_uk, title_en, starts_on, ends_on) values
  ('WP1', 'Аналіз методів і вимог', 'Review of methods and requirements', '2026-01-01', '2026-06-30'),
  ('WP2', 'Набір даних і моделі', 'Dataset and models', '2026-04-01', '2026-12-31'),
  ('WP3', 'Програмний прототип', 'Software prototype', '2026-09-01', '2027-08-31'),
  ('WP4', 'Апробація та поширення', 'Pilot study and dissemination', '2026-12-01', '2027-12-31');
insert into deliverables (code, wp, title_uk, title_en, due_on, status) values
  ('D1.1', 'WP1', 'Огляд методів', 'Review of methods', '2026-03-31', 'done'),
  ('D1.2', 'WP1', 'Вимоги до системи', 'System requirements', '2026-06-30', 'done'),
  ('D2.1', 'WP2', 'Опис набору даних', 'Dataset description', '2026-08-31', 'done'),
  ('D2.2', 'WP2', 'Порівняння моделей векторного подання', 'Comparison of embedding models', '2026-11-30', 'in_progress'),
  ('D2.3', 'WP2', 'Методика оцінювання', 'Evaluation procedure', '2026-12-31', 'in_progress'),
  ('D3.1', 'WP3', 'Архітектура', 'Architecture', '2026-12-31', 'in_progress'),
  ('D3.2', 'WP3', 'Прототип пошуку', 'Search prototype', '2027-04-30', 'planned'),
  ('D3.3', 'WP3', 'Модуль перевірки оператором', 'Operator review module', '2027-08-31', 'planned'),
  ('D4.1', 'WP4', 'Звіт про апробацію', 'Pilot study report', '2027-10-31', 'planned'),
  ('D4.2', 'WP4', 'Публікації', 'Publications', '2027-11-30', 'planned'),
  ('D4.3', 'WP4', 'Заключний звіт', 'Final report', '2027-12-31', 'planned');

insert into news (title_uk, title_en, body_uk, body_en, published_on) values
  ('Завершено опис набору даних', 'Dataset description completed', 'Підготовлено опис набору звернень для порівняння моделей.', 'The description of the ticket dataset for model comparison is ready.', '2026-08-31'),
  ('Розпочато роботу над прототипом', 'Prototype development started', 'Команда перейшла до третього робочого пакета.', 'The team has moved on to the third work package.', '2026-09-01');
