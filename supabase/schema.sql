-- Esquema de BML Collection Services.
-- Cómo usarlo: Supabase > SQL Editor > New query > pegar todo este archivo > Run.
-- Se puede volver a ejecutar sin romper nada.

-- ============================================================
-- Cotizaciones (formulario "Hablemos", al final de cada página)
-- ============================================================
create table if not exists public.quotes (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  company text not null,
  position text,
  email text not null,
  phone text,
  industry text not null check (industry in (
    'Energía y Servicios Públicos',
    'Concesionarias Viales',
    'Telecomunicaciones',
    'Banca y Fintech',
    'Seguridad Electrónica',
    'Otra'
  )),
  message text not null,
  page text -- página desde la que se envió
);

-- Seguridad: el sitio solo puede AGREGAR cotizaciones, nunca leerlas.
-- Las consultas se ven en Supabase > Table Editor > quotes.
alter table public.quotes enable row level security;

drop policy if exists "El sitio puede enviar cotizaciones" on public.quotes;
create policy "El sitio puede enviar cotizaciones"
  on public.quotes
  for insert
  to anon
  with check (true);

-- ============================================================
-- Postulaciones (Trabajá con nosotros)
-- ============================================================
create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  phone text not null,
  linkedin text,
  message text,
  cv_path text not null, -- archivo dentro de Storage > cvs
  consent boolean not null check (consent) -- consentimiento Ley 25.326
);

alter table public.applications enable row level security;

drop policy if exists "El sitio puede enviar postulaciones" on public.applications;
create policy "El sitio puede enviar postulaciones"
  on public.applications
  for insert
  to anon
  with check (consent);

-- Carpeta PRIVADA para los CV: solo PDF y hasta 5 MB.
-- Los CV se descargan desde Supabase > Storage > cvs (no son públicos).
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('cvs', 'cvs', false, 5242880, array['application/pdf'])
on conflict (id) do update
  set public = false, file_size_limit = 5242880, allowed_mime_types = array['application/pdf'];

-- El sitio puede SUBIR CV, pero no verlos, listarlos ni borrarlos.
drop policy if exists "El sitio puede subir CV" on storage.objects;
create policy "El sitio puede subir CV"
  on storage.objects
  for insert
  to anon
  with check (bucket_id = 'cvs');
