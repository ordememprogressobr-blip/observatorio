-- Rode uma vez em: Supabase > SQL Editor
create table public.membros (email text primary key check (email = lower(email)));
create table public.registros (
  colecao text not null check (colecao in ('lancamentos','planos','oficial')),
  id text not null,
  dados jsonb not null,
  atualizado timestamptz not null default now(),
  primary key (colecao, id)
);
alter table public.membros enable row level security;
alter table public.registros enable row level security;

create policy "ver o proprio acesso" on public.membros for select to authenticated
  using (email = lower(auth.jwt() ->> 'email'));
create policy "membros leem e escrevem" on public.registros for all to authenticated
  using (exists (select 1 from public.membros m where m.email = lower(auth.jwt() ->> 'email')))
  with check (exists (select 1 from public.membros m where m.email = lower(auth.jwt() ->> 'email')));

grant select on public.membros to authenticated;
grant select, insert, update, delete on public.registros to authenticated;
alter publication supabase_realtime add table public.registros;

-- Troque pelos e-mails de quem pode usar (em minúsculas)
insert into public.membros (email) values ('voce@exemplo.com');
