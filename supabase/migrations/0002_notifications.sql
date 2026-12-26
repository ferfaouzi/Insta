-- Notifications sur le téléphone. Ajoute deux tables, ne change rien aux autres. Peut être relancé sans risque.
create table if not exists pannes.abonnements(
  endpoint text primary key, uid text not null, device text not null, p256dh text not null, auth text not null,
  mode text not null, at timestamptz not null default now());
create index if not exists abonnements_uid on pannes.abonnements(uid);
-- Clé d'envoi, créée par le serveur au premier usage. Elle ne sort jamais de la base.
create table if not exists pannes.cles(k text primary key, v text not null);

alter table pannes.abonnements enable row level security;
alter table pannes.cles enable row level security;
revoke all on pannes.abonnements, pannes.cles from public;
do $$ declare r text; begin
  foreach r in array array['anon','authenticated'] loop
    if exists(select 1 from pg_roles where rolname=r) then
      execute format('revoke all on pannes.abonnements, pannes.cles from %I',r);
    end if;
  end loop;
end $$;
