-- Yönetim menüsü: bütün üyeleri yalnız yönetici listeleyebilir. Denetim sunucudadır; başkası çağırırsa hata alır.
-- E-posta, kişisel not ve gizli kütüphanenin içindeki oyunlar buradan da verilmez.
create or replace function public.yonetim_uyeler(ara text default '', atla int default 0, sira text default 'yeni')
returns table (id uuid, ad text, acik boolean, olus timestamptz, son timestamptz, oyun bigint, saat numeric, yorum bigint, takip bigint, yonetici boolean)
language plpgsql stable security definer set search_path = '' as $$
#variable_conflict use_column
begin
  if not public.yonetici_mi() then raise exception 'yetki yok' using errcode = '42501'; end if;
  return query
  select u.id, u.ad, u.acik, u.olus, a.last_sign_in_at, k.n, k.h,
    (select count(*) from public.yorum y where y.uye = u.id),
    (select count(*) from public.takip t where t.uye = u.id),
    exists (select 1 from public.yonetici z where z.uye = u.id)
  from public.uyeler u join auth.users a on a.id = u.id
  cross join lateral (select count(*) n, coalesce(sum(case when jsonb_typeof(x.v -> 'h') = 'number'
      then least((x.v ->> 'h')::numeric, 99999) else 0 end), 0) h from public.kutuphane x where x.uye = u.id) k
  where strpos(public.ad_kok(u.ad), public.ad_kok(ara)) > 0
  order by case when sira = 'oyun' then k.n end desc nulls last, case when sira = 'son' then a.last_sign_in_at end desc nulls last,
    case when sira = 'ad' then public.ad_kok(u.ad) end, u.olus desc, u.id
  offset greatest(atla, 0) limit 50;
end $$;

create or replace function public.yonetim_ozet() returns json
language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.yonetici_mi() then raise exception 'yetki yok' using errcode = '42501'; end if;
  return (select json_build_object('uye', count(*), 'hafta', count(*) filter (where olus > now() - interval '7 days'),
    'gizli', count(*) filter (where not acik), 'oyun', (select count(*) from public.kutuphane), 'yorum', (select count(*) from public.yorum)) from public.uyeler);
end $$;

revoke all on function public.yonetim_uyeler(text, int, text), public.yonetim_ozet() from public, anon;
grant execute on function public.yonetim_uyeler(text, int, text), public.yonetim_ozet() to authenticated;
