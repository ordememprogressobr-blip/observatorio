-- Rode em: Supabase > SQL Editor (serve também se você já rodou a versão com login)
create table if not exists public.registros (
  colecao text not null check (colecao in ('lancamentos','planos','oficial')),
  id text not null,
  dados jsonb not null,
  atualizado timestamptz not null default now(),
  primary key (colecao, id)
);
alter table public.registros enable row level security;
drop policy if exists "membros leem e escrevem" on public.registros;
drop policy if exists "acesso sem login" on public.registros;
drop table if exists public.membros;

-- Atenção: quem tiver o link do site pode ler, alterar e apagar
create policy "acesso sem login" on public.registros for all to anon
  using (true) with check (true);
grant select, insert, update, delete on public.registros to anon;

do $$ begin
  alter publication supabase_realtime add table public.registros;
exception when duplicate_object then null;
end $$;
