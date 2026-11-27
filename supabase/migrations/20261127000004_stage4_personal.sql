alter table public.wallets add column if not exists mapping_bank jsonb;
create index if not exists transactions_hash_idx on public.transactions(hash_duplikat);
create index if not exists budgets_category_idx on public.budgets(kategori_id);
