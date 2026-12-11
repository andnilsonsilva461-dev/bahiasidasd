-- Rode UMA vez no Supabase: SQL Editor > New query > cole tudo > Run.
-- Pode rodar de novo quando quiser: ele não duplica nada e também atualiza projetos antigos.

-- 1) Catálogo
create table if not exists public.catalogo (
  id uuid primary key default gen_random_uuid(),
  categoria text not null,
  titulo text,
  caminho text not null,
  completo boolean not null default false,
  criado_em timestamptz not null default now()
);
alter table public.catalogo add column if not exists completo boolean not null default false;
alter table public.catalogo drop constraint if exists catalogo_categoria_check;
alter table public.catalogo add constraint catalogo_categoria_check
  check (categoria in ('cozinhas','salas','banheiros','dormitorios','escritorios'));
alter table public.catalogo enable row level security;
drop policy if exists "leitura publica" on public.catalogo;
drop policy if exists "admin insere" on public.catalogo;
drop policy if exists "admin altera" on public.catalogo;
drop policy if exists "admin apaga" on public.catalogo;
create policy "leitura publica" on public.catalogo for select to anon, authenticated using (true);
create policy "admin insere" on public.catalogo for insert to authenticated with check (true);
create policy "admin altera" on public.catalogo for update to authenticated using (true) with check (true);
create policy "admin apaga" on public.catalogo for delete to authenticated using (true);

-- 2) Fotos que já vêm no site e foram removidas pelo painel
create table if not exists public.catalogo_ocultas (
  chave text primary key,
  criado_em timestamptz not null default now()
);
alter table public.catalogo_ocultas enable row level security;
drop policy if exists "leitura publica ocultas" on public.catalogo_ocultas;
drop policy if exists "admin insere ocultas" on public.catalogo_ocultas;
drop policy if exists "admin altera ocultas" on public.catalogo_ocultas;
drop policy if exists "admin apaga ocultas" on public.catalogo_ocultas;
create policy "leitura publica ocultas" on public.catalogo_ocultas for select to anon, authenticated using (true);
create policy "admin insere ocultas" on public.catalogo_ocultas for insert to authenticated with check (true);
create policy "admin altera ocultas" on public.catalogo_ocultas for update to authenticated using (true) with check (true);
create policy "admin apaga ocultas" on public.catalogo_ocultas for delete to authenticated using (true);

-- 3) Pasta pública de fotos
insert into storage.buckets (id, name, public) values ('catalogo', 'catalogo', true) on conflict (id) do nothing;
drop policy if exists "admin envia fotos" on storage.objects;
drop policy if exists "admin apaga fotos" on storage.objects;
create policy "admin envia fotos" on storage.objects for insert to authenticated with check (bucket_id = 'catalogo');
create policy "admin apaga fotos" on storage.objects for delete to authenticated using (bucket_id = 'catalogo');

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
