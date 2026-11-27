-- Tahap 2: profil, pengaturan pajak, bagan akun, dompet, kategori, anggaran,
-- transaksi, jurnal, rekaman pajak, latihan, dan riwayat impor CSV.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  nama text not null default '',
  mode_aktif text not null default 'latihan' check (mode_aktif in ('latihan','pribadi','umkm')),
  npwp text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
create policy "profiles_select_own" on public.profiles for select using ((select auth.uid()) = id);
create policy "profiles_insert_own" on public.profiles for insert with check ((select auth.uid()) = id);
create policy "profiles_update_own" on public.profiles for update using ((select auth.uid()) = id) with check ((select auth.uid()) = id);
create policy "profiles_delete_own" on public.profiles for delete using ((select auth.uid()) = id);

create table if not exists public.settings_pajak (
  id smallint primary key default 1,
  tarif_ppn numeric(7,4) not null default 11,
  batas_omzet_pph_final numeric(20,2) not null default 4800000000,
  tarif_pph23_dengan_npwp numeric(7,4) not null default 2,
  tarif_pph23_tanpa_npwp numeric(7,4) not null default 4,
  tarif_pph21_ter numeric(7,4) not null default 0,
  lapisan_pph21 jsonb not null default '[{"batas":60000000,"tarif":5},{"batas":250000000,"tarif":15},{"batas":500000000,"tarif":25},{"batas":5000000000,"tarif":30},{"batas":null,"tarif":35}]'::jsonb,
  tanggal_jatuh_tempo smallint not null default 15,
  berlaku_mulai date not null default '2022-04-01',
  sumber_peraturan text not null,
  catatan text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint satu_pengaturan_pajak check (id = 1),
  constraint tarif_ppn_valid check (tarif_ppn >= 0),
  constraint tanggal_jatuh_tempo_valid check (tanggal_jatuh_tempo between 1 and 28)
);

alter table public.settings_pajak enable row level security;
create policy "settings_pajak_read_authenticated" on public.settings_pajak for select to authenticated using (true);

create table if not exists public.accounts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  kode text not null,
  nama text not null,
  tipe text not null check (tipe in ('aset','kewajiban','ekuitas','pendapatan','beban')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, kode)
);
create index accounts_user_idx on public.accounts(user_id);
alter table public.accounts enable row level security;
create policy "accounts_select_own" on public.accounts for select using ((select auth.uid()) = user_id);
create policy "accounts_insert_own" on public.accounts for insert with check ((select auth.uid()) = user_id);
create policy "accounts_update_own" on public.accounts for update using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "accounts_delete_own" on public.accounts for delete using ((select auth.uid()) = user_id);

create table if not exists public.wallets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  nama text not null,
  jenis text not null check (jenis in ('tunai','rekening','e_wallet')),
  rekening_terakhir4 text check (rekening_terakhir4 is null or rekening_terakhir4 ~ '^\\d{4}$'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index wallets_user_idx on public.wallets(user_id);
alter table public.wallets enable row level security;
create policy "wallets_select_own" on public.wallets for select using ((select auth.uid()) = user_id);
create policy "wallets_insert_own" on public.wallets for insert with check ((select auth.uid()) = user_id);
create policy "wallets_update_own" on public.wallets for update using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "wallets_delete_own" on public.wallets for delete using ((select auth.uid()) = user_id);

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  nama text not null,
  tipe text not null check (tipe in ('pemasukan','pengeluaran')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, nama, tipe)
);
create index categories_user_idx on public.categories(user_id);
alter table public.categories enable row level security;
create policy "categories_select_own" on public.categories for select using ((select auth.uid()) = user_id);
create policy "categories_insert_own" on public.categories for insert with check ((select auth.uid()) = user_id);
create policy "categories_update_own" on public.categories for update using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "categories_delete_own" on public.categories for delete using ((select auth.uid()) = user_id);

create table if not exists public.budgets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  kategori_id uuid not null references public.categories(id) on delete cascade,
  periode date not null,
  nominal numeric(20,2) not null check (nominal >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, kategori_id, periode)
);
create index budgets_user_idx on public.budgets(user_id);
create index budgets_period_idx on public.budgets(periode);
alter table public.budgets enable row level security;
create policy "budgets_select_own" on public.budgets for select using ((select auth.uid()) = user_id);
create policy "budgets_insert_own" on public.budgets for insert with check ((select auth.uid()) = user_id);
create policy "budgets_update_own" on public.budgets for update using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "budgets_delete_own" on public.budgets for delete using ((select auth.uid()) = user_id);

create table if not exists public.transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  tanggal date not null,
  deskripsi text not null,
  jumlah numeric(20,2) not null check (jumlah >= 0),
  arah text not null check (arah in ('masuk','keluar')),
  kategori_id uuid references public.categories(id),
  akun_id uuid references public.accounts(id),
  dompet_id uuid references public.wallets(id),
  sumber text not null default 'manual' check (sumber in ('manual','csv','latihan')),
  hash_duplikat text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, hash_duplikat)
);
create index transactions_user_idx on public.transactions(user_id);
create index transactions_date_idx on public.transactions(tanggal);
create index transactions_user_date_idx on public.transactions(user_id, tanggal desc);
alter table public.transactions enable row level security;
create policy "transactions_select_own" on public.transactions for select using ((select auth.uid()) = user_id);
create policy "transactions_insert_own" on public.transactions for insert with check ((select auth.uid()) = user_id);
create policy "transactions_update_own" on public.transactions for update using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "transactions_delete_own" on public.transactions for delete using ((select auth.uid()) = user_id);

create table if not exists public.journal_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  transaction_id uuid references public.transactions(id) on delete set null,
  tanggal date not null,
  deskripsi text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index journal_entries_user_idx on public.journal_entries(user_id);
create index journal_entries_date_idx on public.journal_entries(tanggal);
alter table public.journal_entries enable row level security;
create policy "journal_entries_select_own" on public.journal_entries for select using ((select auth.uid()) = user_id);
create policy "journal_entries_insert_own" on public.journal_entries for insert with check ((select auth.uid()) = user_id);
create policy "journal_entries_update_own" on public.journal_entries for update using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "journal_entries_delete_own" on public.journal_entries for delete using ((select auth.uid()) = user_id);

create table if not exists public.journal_lines (
  id uuid primary key default gen_random_uuid(),
  entry_id uuid not null references public.journal_entries(id) on delete cascade,
  account_id uuid not null references public.accounts(id),
  debit numeric(20,2) not null default 0 check (debit >= 0),
  kredit numeric(20,2) not null default 0 check (kredit >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint satu_sisi_jurnal check (debit = 0 or kredit = 0),
  constraint jumlah_bukan_nol check (debit > 0 or kredit > 0)
);
alter table public.journal_lines enable row level security;

create policy "journal_lines_select_own" on public.journal_lines for select using (exists (select 1 from public.journal_entries e where e.id = entry_id and e.user_id = (select auth.uid())));
create policy "journal_lines_insert_own" on public.journal_lines for insert with check (exists (select 1 from public.journal_entries e where e.id = entry_id and e.user_id = (select auth.uid())));
create policy "journal_lines_update_own" on public.journal_lines for update using (exists (select 1 from public.journal_entries e where e.id = entry_id and e.user_id = (select auth.uid()))) with check (exists (select 1 from public.journal_entries e where e.id = entry_id and e.user_id = (select auth.uid())));
create policy "journal_lines_delete_own" on public.journal_lines for delete using (exists (select 1 from public.journal_entries e where e.id = entry_id and e.user_id = (select auth.uid())));

create or replace function public.journal_is_balanced(p_entry_id uuid)
returns boolean language sql stable as $$
  select coalesce((select sum(debit) from public.journal_lines where entry_id = p_entry_id), 0)
       = coalesce((select sum(kredit) from public.journal_lines where entry_id = p_entry_id), 0);
$$;

create or replace function public.check_journal_balance()
returns trigger language plpgsql as $$
declare v_entry_id uuid;
begin
  v_entry_id := coalesce(new.entry_id, old.entry_id);
  if tg_op = 'DELETE' then
    if not public.journal_is_balanced(v_entry_id) and exists (select 1 from public.journal_lines where entry_id = v_entry_id) then
      raise exception 'Jurnal tidak seimbang';
    end;
  elsif not public.journal_is_balanced(v_entry_id) then
    raise exception 'Jurnal tidak seimbang';
  end if;
  return coalesce(new, old);
end;
$$;

drop trigger if exists journal_lines_balance_insert on public.journal_lines;
create trigger journal_lines_balance_insert after insert or update or delete on public.journal_lines
for each row execute function public.check_journal_balance();

create table if not exists public.tax_records (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  jenis text not null check (jenis in ('PPN','PPh21','PPh23','PPh_final')),
  periode text not null,
  dasar_pengenaan_pajak numeric(20,2) not null default 0,
  jumlah_pajak numeric(20,2) not null default 0,
  status_setor text not null default 'belum_setor' check (status_setor in ('belum_setor','proses','sudah_setor')),
  tanggal_jatuh_tempo date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index tax_records_user_idx on public.tax_records(user_id);
create index tax_records_period_idx on public.tax_records(periode);
alter table public.tax_records enable row level security;
create policy "tax_records_select_own" on public.tax_records for select using ((select auth.uid()) = user_id);
create policy "tax_records_insert_own" on public.tax_records for insert with check ((select auth.uid()) = user_id);
create policy "tax_records_update_own" on public.tax_records for update using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "tax_records_delete_own" on public.tax_records for delete using ((select auth.uid()) = user_id);

create table if not exists public.exercises (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  judul text not null,
  topik text not null,
  status text not null default 'draft' check (status in ('draft','tersimpan','selesai')),
  dibuat_pada timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index exercises_user_idx on public.exercises(user_id);
alter table public.exercises enable row level security;
create policy "exercises_select_own" on public.exercises for select using ((select auth.uid()) = user_id);
create policy "exercises_insert_own" on public.exercises for insert with check ((select auth.uid()) = user_id);
create policy "exercises_update_own" on public.exercises for update using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "exercises_delete_own" on public.exercises for delete using ((select auth.uid()) = user_id);

create table if not exists public.exercise_transactions (
  id uuid primary key default gen_random_uuid(),
  exercise_id uuid not null references public.exercises(id) on delete cascade,
  tanggal date not null,
  jenis_transaksi text not null,
  deskripsi text not null,
  nilai_input numeric(20,2) not null,
  input_json jsonb not null default '{}'::jsonb,
  hasil_json jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.exercise_transactions enable row level security;
create policy "exercise_transactions_select_own" on public.exercise_transactions for select using (exists (select 1 from public.exercises e where e.id = exercise_id and e.user_id = (select auth.uid())));
create policy "exercise_transactions_insert_own" on public.exercise_transactions for insert with check (exists (select 1 from public.exercises e where e.id = exercise_id and e.user_id = (select auth.uid())));
create policy "exercise_transactions_update_own" on public.exercise_transactions for update using (exists (select 1 from public.exercises e where e.id = exercise_id and e.user_id = (select auth.uid()))) with check (exists (select 1 from public.exercises e where e.id = exercise_id and e.user_id = (select auth.uid())));
create policy "exercise_transactions_delete_own" on public.exercise_transactions for delete using (exists (select 1 from public.exercises e where e.id = exercise_id and e.user_id = (select auth.uid())));

create table if not exists public.csv_imports (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  nama_file text not null,
  jumlah_baris integer not null default 0,
  jumlah_duplikat integer not null default 0,
  tanggal_impor timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index csv_imports_user_idx on public.csv_imports(user_id);
alter table public.csv_imports enable row level security;
create policy "csv_imports_select_own" on public.csv_imports for select using ((select auth.uid()) = user_id);
create policy "csv_imports_insert_own" on public.csv_imports for insert with check ((select auth.uid()) = user_id);
create policy "csv_imports_update_own" on public.csv_imports for update using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "csv_imports_delete_own" on public.csv_imports for delete using ((select auth.uid()) = user_id);

create or replace function public.set_updated_at()
returns trigger language plpgsql as $$ begin new.updated_at = now(); return new; end; $$;

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id,nama) values (new.id,coalesce(new.raw_user_meta_data->>'full_name','')) on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

DO $$
declare r record;
begin
  for r in
    select tablename from pg_tables where schemaname='public'
      and tablename in ('profiles','settings_pajak','accounts','wallets','categories','budgets','transactions','journal_entries','journal_lines','tax_records','exercises','exercise_transactions','csv_imports')
  loop
    execute format('drop trigger if exists set_updated_at on public.%I', r.tablename);
    execute format('create trigger set_updated_at before update on public.%I for each row execute function public.set_updated_at()', r.tablename);
  end loop;
end $$;
