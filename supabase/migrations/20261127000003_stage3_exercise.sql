alter table public.exercise_transactions add column if not exists journal_json jsonb not null default '{}'::jsonb;
create index if not exists exercise_transactions_exercise_idx on public.exercise_transactions(exercise_id);

-- Penambahan ini memastikan latihan dapat memiliki riwayat ringkas status dan topik.
create index if not exists exercises_status_idx on public.exercises(status);
