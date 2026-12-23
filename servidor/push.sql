-- Vigilante Livre — assinaturas Web Push (rodar uma vez no SQL Editor do Supabase)
-- Sem cadastro/senha: o aparelho guarda a própria assinatura e a preferência.
-- Leitura fica só para a Edge Function (service role); anon só insere/atualiza.
create table if not exists public.vigilante_push_subscriptions (
  endpoint text primary key,
  p256dh text not null,
  auth text not null,
  preferencia text not null default 'alertas'
    check (preferencia in ('sos','alertas','mensagens','tudo')),
  apelido text,
  canal text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.vigilante_push_subscriptions enable row level security;
drop policy if exists "vigilante push insere" on public.vigilante_push_subscriptions;
create policy "vigilante push insere" on public.vigilante_push_subscriptions
  for insert to anon, authenticated with check (length(endpoint) < 1000);
drop policy if exists "vigilante push atualiza" on public.vigilante_push_subscriptions;
create policy "vigilante push atualiza" on public.vigilante_push_subscriptions
  for update to anon, authenticated using (true) with check (length(endpoint) < 1000);
-- Sem policy de select/delete para anon: ninguém lista as assinaturas dos outros.
