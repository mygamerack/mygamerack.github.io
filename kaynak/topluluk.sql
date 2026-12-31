-- Gamerack: mesaj, uyarı, yasak, profil resmi, rozet ve yönetim. Supabase SQL Editor'e bütünüyle yapıştırılıp çalıştırılır.
-- Yeniden çalıştırmak zarar vermez. Yeni tablolara doğrudan erişim yoktur; her iş aşağıdaki denetimli işlevlerden geçer.

alter table public.uyeler add column if not exists mesaj boolean not null default true;

create table if not exists public.resim (
  uye uuid primary key references public.uyeler on delete cascade,
  veri text not null check (length(veri) < 60000 and veri ~ '^data:image/jpeg;base64,[A-Za-z0-9+/]+=*$'),
  t timestamptz not null default now());
create table if not exists public.uye_rozet (
  id bigint generated always as identity primary key,
  uye uuid not null references public.uyeler on delete cascade,
  ad text not null check (length(btrim(ad)) between 1 and 20),
  renk text not null check (renk in ('kirmizi','altin','mavi','yesil','mor','pembe','gri')),
  unique (uye, ad));
create table if not exists public.mesaj (
  id bigint generated always as identity primary key,
  kimden uuid not null references public.uyeler on delete cascade,
  kime uuid not null references public.uyeler on delete cascade,
  metin text not null check (length(metin) between 1 and 1000),
  t timestamptz not null default now(), okundu boolean not null default false, check (kimden <> kime));
create index if not exists mesaj_cift on public.mesaj (least(kimden, kime), greatest(kimden, kime), id desc);
create index if not exists mesaj_kimden on public.mesaj (kimden, t desc);
create index if not exists mesaj_kime on public.mesaj (kime, okundu);
create table if not exists public.engel (
  uye uuid not null references public.uyeler on delete cascade,
  kimi uuid not null references public.uyeler on delete cascade, primary key (uye, kimi));
create table if not exists public.uyari (
  id bigint generated always as identity primary key,
  uye uuid not null references public.uyeler on delete cascade,
  metin text not null check (length(metin) between 1 and 500),
  t timestamptz not null default now(), goruldu boolean not null default false);
create index if not exists uyari_uye on public.uyari (uye);
create table if not exists public.yasak (
  uye uuid primary key references public.uyeler on delete cascade,
  neden text not null default '' check (length(neden) <= 300),
  bitis timestamptz, t timestamptz not null default now());

do $$ declare x text; begin
  foreach x in array array['resim','uye_rozet','mesaj','engel','uyari','yasak'] loop
    execute format('alter table public.%I enable row level security', x);
    execute format('revoke all on public.%I from anon, authenticated', x);
  end loop; end $$;

create or replace function public.yasakli(u uuid) returns boolean language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.yasak where uye = u and (bitis is null or bitis > now())) $$;

-- Yasaklı üye hiçbir şey ekleyemez ve değiştiremez (kendi verisini silebilir); sayfası, kütüphanesi ve yorumları başkasına görünmez
drop policy if exists gor on public.uyeler;
create policy gor on public.uyeler for select using (id = (select auth.uid()) or not public.yasakli(id));
drop policy if exists degis on public.uyeler;
create policy degis on public.uyeler for update to authenticated using (id = (select auth.uid()))
  with check (id = (select auth.uid()) and not (select public.yasakli((select auth.uid()))));
do $$ declare x text; begin
  foreach x in array array['kutuphane','notlar','takip','yorum'] loop
    execute format('drop policy if exists yaz on public.%I', x);
    execute format('create policy yaz on public.%I for all to authenticated using (uye = (select auth.uid()))
      with check (uye = (select auth.uid()) and not (select public.yasakli((select auth.uid()))))', x);
  end loop; end $$;
drop policy if exists gor on public.yorum;
create policy gor on public.yorum for select using (uye = (select auth.uid()) or not public.yasakli(uye));

create or replace function public.uye_sart() returns uuid language plpgsql stable security definer set search_path = '' as $$
declare b uuid := auth.uid(); begin
  if b is null or not exists (select 1 from public.uyeler where id = b) then raise exception 'giris_gerek' using errcode = '42501'; end if;
  if public.yasakli(b) then raise exception 'yasakli' using errcode = '42501'; end if;
  return b; end $$;
create or replace function public.yonetici_sart() returns void language plpgsql stable security definer set search_path = '' as $$
begin if not public.yonetici_mi() then raise exception 'yetki yok' using errcode = '42501'; end if; end $$;

-- Girişte ve arada bir sorulan durum: yasak, okunmamış uyarılar, okunmamış mesaj sayısı
create or replace function public.benim_durum() returns json language sql stable security definer set search_path = '' as $$
  select json_build_object(
    'yasak', (select json_build_object('neden', neden, 'bitis', bitis) from public.yasak where uye = auth.uid() and (bitis is null or bitis > now())),
    'uyari', (select coalesce(json_agg(json_build_object('id', id, 'metin', metin, 't', t) order by id), '[]') from public.uyari where uye = auth.uid() and not goruldu),
    'okunmamis', (select count(*) from public.mesaj m where kime = auth.uid() and not okundu and not public.yasakli(m.kimden)
      and not exists (select 1 from public.engel e where e.uye = auth.uid() and e.kimi = m.kimden)),
    'mesaj', (select mesaj from public.uyeler where id = auth.uid())) $$;
create or replace function public.uyari_okudum(no bigint) returns void language sql security definer set search_path = '' as
$$ update public.uyari set goruldu = true where id = no and uye = auth.uid() $$;
create or replace function public.mesaj_ayar(acik boolean) returns void language plpgsql security definer set search_path = '' as $$
declare b uuid := public.uye_sart(); begin update public.uyeler set mesaj = $1 where id = b; end $$;

create or replace function public.foto_koy(foto text) returns void language plpgsql security definer set search_path = '' as $$
declare b uuid := public.uye_sart(); begin
  if foto is null then delete from public.resim where uye = b;
  else insert into public.resim (uye, veri) values (b, foto) on conflict (uye) do update set veri = excluded.veri, t = now(); end if; end $$;

-- Adların yanında görünen resim ve rozetler
create or replace function public.uye_ek(kimler uuid[]) returns table (id uuid, foto text, yonetici boolean, rozet json)
language sql stable security definer set search_path = '' as $$
  select u.id, r.veri, exists (select 1 from public.yonetici y where y.uye = u.id),
    (select coalesce(json_agg(json_build_object('ad', z.ad, 'renk', z.renk) order by z.id), '[]') from public.uye_rozet z where z.uye = u.id)
  from public.uyeler u left join public.resim r on r.uye = u.id
  where u.id = any (kimler[1:60]) and (not public.yasakli(u.id) or public.yonetici_mi()) $$;

-- Mesajlar
create or replace function public.mesaj_yolla(kim uuid, yazi text) returns bigint language plpgsql security definer set search_path = '' as $$
declare b uuid := public.uye_sart(); y boolean := public.yonetici_mi(); n bigint; begin
  yazi := btrim(yazi, E' \n\r\t');
  if yazi = '' or length(yazi) > 1000 or kim = b then raise exception 'gecersiz'; end if;
  perform pg_advisory_xact_lock(hashtextextended(b::text, 7));
  if not exists (select 1 from public.uyeler where id = kim) or public.yasakli(kim) then raise exception 'mesaj_kapali'; end if;
  if exists (select 1 from public.engel where uye = b and kimi = kim) then raise exception 'sen_engelledin'; end if;
  if not y and (exists (select 1 from public.engel where uye = kim and kimi = b)
    or not (select mesaj from public.uyeler where id = kim)) then raise exception 'mesaj_kapali'; end if;
  if (select count(*) from public.mesaj where kimden = b and t > now() - interval '1 minute') >= 20
    or (not y and (select count(distinct kime) from public.mesaj where kimden = b and t > now() - interval '1 hour' and kime <> kim) >= 20)
    then raise exception 'cok_hizli'; end if;
  insert into public.mesaj (kimden, kime, metin) values (b, kim, yazi) returning id into n; return n; end $$;

create or replace function public.sohbetler() returns table (id uuid, ad text, metin text, t timestamptz, benden boolean, okunmamis bigint, engel boolean)
language sql stable security definer set search_path = '' as $$
  select s.k, u.ad, left(s.metin, 90), s.t, s.kimden = auth.uid(),
    (select count(*) from public.mesaj o where o.kime = auth.uid() and o.kimden = s.k and not o.okundu),
    exists (select 1 from public.engel e where e.uye = auth.uid() and e.kimi = s.k)
  from (select distinct on (q.k) q.* from (select case when m.kimden = auth.uid() then m.kime else m.kimden end k, m.* from public.mesaj m
      where auth.uid() in (m.kimden, m.kime)) q order by q.k, q.id desc) s
  join public.uyeler u on u.id = s.k where not public.yasakli(s.k) order by s.id desc limit 100 $$;

-- Son 50 mesaj; en yeniler istenince gelenler okundu sayılır
create or replace function public.sohbet(kim uuid, once bigint default null) returns table (id bigint, metin text, t timestamptz, benden boolean, okundu boolean)
language plpgsql security definer set search_path = '' as $$
#variable_conflict use_column
declare b uuid := public.uye_sart(); begin
  if once is null then update public.mesaj m set okundu = true where m.kime = b and m.kimden = kim and not m.okundu; end if;
  return query select m.id, m.metin, m.t, m.kimden = b, m.okundu from public.mesaj m
    where least(m.kimden, m.kime) = least(b, kim) and greatest(m.kimden, m.kime) = greatest(b, kim) and (once is null or m.id < once)
    order by m.id desc limit 50; end $$;

create or replace function public.engelle(kim uuid, durum boolean) returns void language plpgsql security definer set search_path = '' as $$
declare b uuid := public.uye_sart(); begin
  if durum then insert into public.engel values (b, kim) on conflict do nothing; else delete from public.engel where uye = b and kimi = kim; end if; end $$;
create or replace function public.engelli_mi(kim uuid) returns boolean language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.engel where uye = auth.uid() and kimi = kim) $$;

-- Yönetim: her işlev önce yönetici olup olmadığına bakar
drop function if exists public.yonetim_uyeler(text, int, text);
create function public.yonetim_uyeler(ara text default '', atla int default 0, sira text default 'yeni')
returns table (id uuid, ad text, eposta text, acik boolean, olus timestamptz, son timestamptz, oyun bigint, saat numeric, yorum bigint, takip bigint, uyari bigint, yasakli boolean, yonetici boolean)
language plpgsql stable security definer set search_path = '' as $$
#variable_conflict use_column
begin
  perform public.yonetici_sart();
  return query
  select u.id, u.ad, a.email::text, u.acik, u.olus, a.last_sign_in_at, k.n, k.h,
    (select count(*) from public.yorum y where y.uye = u.id), (select count(*) from public.takip t where t.uye = u.id),
    (select count(*) from public.uyari w where w.uye = u.id), public.yasakli(u.id), exists (select 1 from public.yonetici z where z.uye = u.id)
  from public.uyeler u join auth.users a on a.id = u.id
  cross join lateral (select count(*) n, coalesce(sum(case when jsonb_typeof(x.v -> 'h') = 'number'
      then least((x.v ->> 'h')::numeric, 99999) else 0 end), 0) h from public.kutuphane x where x.uye = u.id) k
  where strpos(public.ad_kok(u.ad), public.ad_kok(ara)) > 0 or strpos(lower(a.email::text), lower(ara)) > 0
  order by case when sira = 'yasak' then public.yasakli(u.id) end desc nulls last, case when sira = 'oyun' then k.n end desc nulls last,
    case when sira = 'son' then a.last_sign_in_at end desc nulls last, case when sira = 'ad' then public.ad_kok(u.ad) end, u.olus desc, u.id
  offset greatest(atla, 0) limit 50;
end $$;
create or replace function public.yonetim_ozet() returns json language plpgsql stable security definer set search_path = '' as $$
begin
  perform public.yonetici_sart();
  return (select json_build_object('uye', count(*), 'hafta', count(*) filter (where olus > now() - interval '7 days'),
    'gizli', count(*) filter (where not acik), 'oyun', (select count(*) from public.kutuphane), 'yorum', (select count(*) from public.yorum),
    'yasakli', count(*) filter (where public.yasakli(id))) from public.uyeler);
end $$;
create or replace function public.yonetim_uye(kim uuid) returns json language plpgsql stable security definer set search_path = '' as $$
begin
  perform public.yonetici_sart();
  return (select json_build_object('id', u.id, 'ad', u.ad, 'eposta', a.email, 'yonetici', exists (select 1 from public.yonetici z where z.uye = u.id),
    'foto', exists (select 1 from public.resim r where r.uye = u.id),
    'yasak', (select json_build_object('neden', neden, 'bitis', bitis, 't', t) from public.yasak where uye = u.id and (bitis is null or bitis > now())),
    'uyari', (select coalesce(json_agg(json_build_object('metin', metin, 't', t, 'goruldu', goruldu) order by id desc), '[]') from public.uyari where uye = u.id),
    'rozet', (select coalesce(json_agg(json_build_object('id', id, 'ad', ad, 'renk', renk) order by id), '[]') from public.uye_rozet where uye = u.id))
  from public.uyeler u join auth.users a on a.id = u.id where u.id = kim);
end $$;
create or replace function public.yonetim_uyar(kim uuid, yazi text) returns void language plpgsql security definer set search_path = '' as $$
begin perform public.yonetici_sart(); insert into public.uyari (uye, metin) values (kim, btrim(yazi)); end $$;
create or replace function public.yonetim_yasakla(kim uuid, sebep text, gun int default null) returns void language plpgsql security definer set search_path = '' as $$
begin
  perform public.yonetici_sart();
  if exists (select 1 from public.yonetici where uye = kim) then raise exception 'yonetici_yasaklanamaz'; end if;
  insert into public.yasak (uye, neden, bitis) values (kim, btrim(coalesce(sebep, '')), case when gun is null then null else now() + make_interval(days => gun) end)
    on conflict (uye) do update set neden = excluded.neden, bitis = excluded.bitis, t = now();
end $$;
create or replace function public.yonetim_yasak_kaldir(kim uuid) returns void language plpgsql security definer set search_path = '' as $$
begin perform public.yonetici_sart(); delete from public.yasak where uye = kim; end $$;
create or replace function public.yonetim_rozet_ver(kim uuid, yazi text, renk text) returns void language plpgsql security definer set search_path = '' as $$
#variable_conflict use_column
begin
  perform public.yonetici_sart();
  if (select count(*) from public.uye_rozet r where r.uye = kim) >= 8 then raise exception 'rozet_cok'; end if;
  insert into public.uye_rozet (uye, ad, renk) values (kim, btrim(yazi), $3) on conflict (uye, ad) do update set renk = excluded.renk;
end $$;
create or replace function public.yonetim_rozet_al(no bigint) returns void language plpgsql security definer set search_path = '' as $$
begin perform public.yonetici_sart(); delete from public.uye_rozet where id = no; end $$;
create or replace function public.yonetim_foto_sil(kim uuid) returns void language plpgsql security definer set search_path = '' as $$
begin perform public.yonetici_sart(); delete from public.resim where uye = kim; end $$;

-- İzinler: uye_ek ve yasakli dışında hepsi giriş ister
do $$ declare f regprocedure; begin
  for f in select p.oid::regprocedure from pg_proc p where p.pronamespace = 'public'::regnamespace and (p.proname like 'yonetim\_%' or p.proname in
    ('benim_durum','uyari_okudum','mesaj_ayar','foto_koy','mesaj_yolla','sohbetler','sohbet','engelle','engelli_mi','uye_sart','yonetici_sart')) loop
    execute format('revoke all on function %s from public, anon', f); execute format('grant execute on function %s to authenticated', f);
  end loop; end $$;
grant execute on function public.uye_ek(uuid[]), public.yasakli(uuid) to anon, authenticated;
notify pgrst, 'reload schema';
