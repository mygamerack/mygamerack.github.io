-- Oyun Arşivi üyelik tabloları. Supabase'de SQL Editor'e bütünüyle yapıştırılıp bir kez çalıştırılır.
-- Yeniden çalıştırmak zarar vermez: var olan tablolara ve kayıtlara dokunmaz, kuralları yeniler.

create table if not exists public.uyeler (
  id uuid primary key references auth.users on delete cascade,
  ad text not null check (ad ~ '^[A-Za-z0-9_çğıöşüÇĞİÖŞÜ]{3,20}$'),
  acik boolean not null default true,
  olus timestamptz not null default now()
);

-- Harf büyüklüğü ve Türkçe i/ı farkı ayrı ad sayılmaz (Ali = ali = ALİ)
create or replace function public.ad_kok(t text) returns text language sql immutable set search_path = '' as
$$ select lower(translate(t, 'İIıÇĞÖŞÜ', 'iiiçğöşü')) $$;
create unique index if not exists uyeler_ad on public.uyeler (public.ad_kok(ad));

-- Kütüphanedeki her oyun bir satır. Kişisel not burada DEĞİL, notlar tablosunda durur
create table if not exists public.kutuphane (
  uye uuid not null default auth.uid() references public.uyeler on delete cascade,
  oyun text not null check (length(oyun) between 1 and 120),
  v jsonb not null check (jsonb_typeof(v) = 'object' and not v ? 'c' and octet_length(v::text) < 2000),
  primary key (uye, oyun)
);
create table if not exists public.notlar (
  uye uuid not null default auth.uid() references public.uyeler on delete cascade,
  oyun text not null check (length(oyun) between 1 and 120),
  metin text not null check (length(metin) <= 500),
  primary key (uye, oyun)
);
create table if not exists public.takip (
  uye uuid not null default auth.uid() references public.uyeler on delete cascade,
  oyun text not null check (length(oyun) between 1 and 120),
  v jsonb not null check (jsonb_typeof(v) = 'object' and octet_length(v::text) < 2000),
  primary key (uye, oyun)
);
-- s puan, c yorum, d nasıl denedi, f fiyat beklentisi, t zaman
create table if not exists public.yorum (
  uye uuid not null default auth.uid() references public.uyeler on delete cascade,
  oyun text not null check (length(oyun) between 1 and 120),
  s smallint not null default 0 check (s between 0 and 10),
  c text not null default '' check (length(c) <= 600),
  d smallint not null default 0 check (d between 0 and 20),
  f smallint check (f between 0 and 200),
  t bigint not null default 0,
  primary key (uye, oyun)
);
create index if not exists yorum_oyun on public.yorum (oyun, t desc);

-- Yorum silebilen yöneticiler. Yalnız buradan (SQL Editor) eklenir
create table if not exists public.yonetici (uye uuid primary key references public.uyeler on delete cascade);

-- Üye olunca profil satırı kendiliğinden açılır
create or replace function public.uye_ac() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.uyeler (id, ad, acik)
  values (new.id, new.raw_user_meta_data ->> 'ad', coalesce((new.raw_user_meta_data ->> 'acik')::boolean, true));
  return new;
end $$;
drop trigger if exists uye_ac on auth.users;
create trigger uye_ac after insert on auth.users for each row execute function public.uye_ac();

create or replace function public.ad_bos(t text) returns boolean language sql stable security definer set search_path = '' as
$$ select not exists (select 1 from public.uyeler where public.ad_kok(ad) = public.ad_kok(t)) $$;

create or replace function public.yonetici_mi() returns boolean language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.yonetici where uye = auth.uid()) $$;

-- Hesabı ve ona bağlı her şeyi siler
create or replace function public.hesabimi_sil() returns void language sql security definer set search_path = '' as
$$ delete from auth.users where id = auth.uid() $$;

-- Bir üye tabloları şişiremesin
create or replace function public.sinir() returns trigger language plpgsql security definer set search_path = '' as $$
declare n int;
begin
  execute format('select count(*) from public.%I where uye = $1', tg_table_name) into n using new.uye;
  if n >= 5000 then raise exception 'sinir: en fazla 5000 kayit'; end if;
  return new;
end $$;
do $$ declare t text; begin
  foreach t in array array['kutuphane','notlar','takip','yorum'] loop
    execute format('drop trigger if exists sinir on public.%I', t);
    execute format('create trigger sinir before insert on public.%I for each row execute function public.sinir()', t);
  end loop; end $$;

-- Kim neyi görür, neyi değiştirir
alter table public.uyeler enable row level security;
alter table public.kutuphane enable row level security;
alter table public.notlar enable row level security;
alter table public.takip enable row level security;
alter table public.yorum enable row level security;
alter table public.yonetici enable row level security;

drop policy if exists gor on public.uyeler;
create policy gor on public.uyeler for select using (true);
drop policy if exists degis on public.uyeler;
create policy degis on public.uyeler for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));

drop policy if exists gor on public.kutuphane;
create policy gor on public.kutuphane for select using
  (uye = (select auth.uid()) or exists (select 1 from public.uyeler u where u.id = uye and u.acik));
drop policy if exists yaz on public.kutuphane;
create policy yaz on public.kutuphane for all to authenticated using (uye = (select auth.uid())) with check (uye = (select auth.uid()));

drop policy if exists yaz on public.notlar;
create policy yaz on public.notlar for all to authenticated using (uye = (select auth.uid())) with check (uye = (select auth.uid()));
drop policy if exists yaz on public.takip;
create policy yaz on public.takip for all to authenticated using (uye = (select auth.uid())) with check (uye = (select auth.uid()));

drop policy if exists gor on public.yorum;
create policy gor on public.yorum for select using (true);
drop policy if exists yaz on public.yorum;
create policy yaz on public.yorum for all to authenticated using (uye = (select auth.uid())) with check (uye = (select auth.uid()));
drop policy if exists temizle on public.yorum;
create policy temizle on public.yorum for delete to authenticated using ((select public.yonetici_mi()));

-- Üye listesi: oyun sayısı, saat, en çok oynanan türler. Gizli üyelerin sayıları boş döner
create or replace function public.uye_liste(ara text default '', atla int default 0, kim text default null)
returns table (id uuid, ad text, acik boolean, olus timestamptz, oyun bigint, saat numeric, tur int[], kapak text[])
language sql stable security invoker set search_path = '' as $$
  select u.id, u.ad, u.acik, u.olus, coalesce(k.n, 0), coalesce(k.h, 0), k.y, k.o
  from public.uyeler u
  left join lateral (
    select count(*) n,
      sum(case when jsonb_typeof(x.v -> 'h') = 'number' then least((x.v ->> 'h')::numeric, 99999) else 0 end) h,
      (select array_agg(q.i) from (select e.i::int i from public.kutuphane z,
          jsonb_array_elements_text(case when jsonb_typeof(z.v -> 'y') = 'array' then z.v -> 'y' else '[]' end) e(i)
          where z.uye = u.id and e.i ~ '^\d{1,2}$' group by 1 order by count(*) desc, 1 limit 3) q) y,
      (select array_agg(w.oyun) from (select z.oyun from public.kutuphane z where z.uye = u.id
          order by case when jsonb_typeof(z.v -> 's') = 'number' then (z.v ->> 's')::numeric else 0 end desc,
          case when jsonb_typeof(z.v -> 'h') = 'number' then (z.v ->> 'h')::numeric else 0 end desc limit 4) w) o
    from public.kutuphane x where x.uye = u.id
  ) k on true
  where case when kim is not null then public.ad_kok(u.ad) = public.ad_kok(kim)
    else strpos(public.ad_kok(u.ad), public.ad_kok(ara)) > 0 end
  order by coalesce(k.n, 0) desc, u.olus
  offset greatest(atla, 0) limit 24 $$;

-- İzinler: önce hepsi kapatılır, sonra yalnız gerekenler açılır
revoke all on public.uyeler, public.kutuphane, public.notlar, public.takip, public.yorum, public.yonetici from anon, authenticated;
grant select on public.uyeler, public.kutuphane, public.yorum to anon, authenticated;
grant update (ad, acik) on public.uyeler to authenticated;
grant insert, update, delete on public.kutuphane, public.yorum to authenticated;
grant select, insert, update, delete on public.notlar, public.takip to authenticated;
revoke execute on function public.uye_ac(), public.sinir(), public.hesabimi_sil(), public.yonetici_mi(), public.ad_bos(text), public.uye_liste(text, int, text) from public, anon, authenticated;
grant execute on function public.ad_bos(text), public.uye_liste(text, int, text), public.ad_kok(text) to anon, authenticated;
grant execute on function public.hesabimi_sil(), public.yonetici_mi() to authenticated;
notify pgrst, 'reload schema';
