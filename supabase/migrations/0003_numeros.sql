-- Numéros de BT : deux BT ne peuvent jamais porter le même. Ajoute un index et une ligne de compteur, ne change aucune fiche. Peut être relancé sans risque.
create unique index if not exists docs_no_unique on pannes.docs((data->>'no')) where kind='f' and data->>'no' is not null;
-- Dernier numéro attribué. Il ne redescend jamais, même si une fiche est annulée.
create table if not exists pannes.compteurs(k text primary key, n bigint not null);
insert into pannes.compteurs(k,n)
  select 'bt',coalesce(max(substring(data->>'no' from '^\d{1,9}')::bigint),0) from pannes.docs where kind='f'
  on conflict(k) do update set n=greatest(pannes.compteurs.n,excluded.n);
alter table pannes.compteurs enable row level security;
revoke all on pannes.compteurs from public;
do $$ declare r text; begin
  foreach r in array array['anon','authenticated'] loop
    if exists(select 1 from pg_roles where rolname=r) then execute format('revoke all on pannes.compteurs from %I',r); end if;
  end loop;
end $$;
