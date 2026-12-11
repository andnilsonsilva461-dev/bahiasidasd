-- Rode no SQL Editor se você JÁ rodou o supabase-setup.sql antes.
-- Adiciona o gerenciamento do hero e do número de WhatsApp no painel.

-- 4) Fotos do hero (topo do site) e configurações (número do WhatsApp)
create table if not exists public.hero (
  id uuid primary key default gen_random_uuid(),
  caminho text not null,
  titulo text,
  ordem bigint not null default 0,
  criado_em timestamptz not null default now()
);
alter table public.hero enable row level security;
create policy "leitura hero" on public.hero for select to anon, authenticated using (true);
create policy "admin insere hero" on public.hero for insert to authenticated with check (true);
create policy "admin altera hero" on public.hero for update to authenticated using (true) with check (true);
create policy "admin apaga hero" on public.hero for delete to authenticated using (true);

create table if not exists public.config (
  chave text primary key,
  valor text
);
alter table public.config enable row level security;
create policy "leitura config" on public.config for select to anon, authenticated using (true);
create policy "admin escreve config" on public.config for all to authenticated using (true) with check (true);
