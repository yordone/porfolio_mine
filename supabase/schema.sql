-- 1. Create Profile Table
CREATE TABLE public.profile (
  id uuid REFERENCES auth.users NOT NULL PRIMARY KEY,
  name text,
  logo text,
  portrait text,
  headline text,
  "headlineAccent" text,
  tagline text,
  bio text,
  location text,
  email text,
  available boolean DEFAULT true,
  "cvLink" text,
  socials jsonb DEFAULT '{}'::jsonb,
  updated_at timestamp with time zone DEFAULT timezone('utc'::text, now())
);

-- 2. Create Projects Table
CREATE TABLE public.projects (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  category text,
  year integer,
  cover_url text,
  description text,
  tools text,
  link text,
  "order" integer DEFAULT 0,
  published boolean DEFAULT false,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now())
);

-- 3. Create Skills Table
CREATE TABLE public.skills (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  "order" integer DEFAULT 0
);

-- 4. Enable Row Level Security (RLS)
ALTER TABLE public.profile ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.skills ENABLE ROW LEVEL SECURITY;

-- 5. RLS Policies

-- Profile Policies
CREATE POLICY "Public profiles are viewable by everyone."
  ON public.profile FOR SELECT
  USING (true);

CREATE POLICY "Users can insert their own profile."
  ON public.profile FOR INSERT
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own profile."
  ON public.profile FOR UPDATE
  USING (auth.uid() = id);

-- Projects Policies
CREATE POLICY "Published projects are viewable by everyone."
  ON public.projects FOR SELECT
  USING (published = true OR auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can insert projects."
  ON public.projects FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can update projects."
  ON public.projects FOR UPDATE
  USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can delete projects."
  ON public.projects FOR DELETE
  USING (auth.role() = 'authenticated');

-- Skills Policies
CREATE POLICY "Skills are viewable by everyone."
  ON public.skills FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can manage skills."
  ON public.skills FOR ALL
  USING (auth.role() = 'authenticated');

-- 6. Storage Bucket for Portfolio Assets
insert into storage.buckets (id, name, public)
values ('portfolio', 'portfolio', true);

-- Storage Policies
create policy "Public Access"
  on storage.objects for select
  using ( bucket_id = 'portfolio' );

create policy "Auth Insert"
  on storage.objects for insert
  with check ( bucket_id = 'portfolio' and auth.role() = 'authenticated' );

create policy "Auth Update"
  on storage.objects for update
  using ( bucket_id = 'portfolio' and auth.role() = 'authenticated' );

create policy "Auth Delete"
  on storage.objects for delete
  using ( bucket_id = 'portfolio' and auth.role() = 'authenticated' );
