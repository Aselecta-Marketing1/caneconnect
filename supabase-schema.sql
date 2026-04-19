-- Enable pgvector extension
create extension if not exists vector;

-- Alumni profiles table
create table alumni (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  graduation_year integer,
  degree text,
  industry text,
  company text,
  role text,
  location text,
  bio text,
  linkedin_url text,
  email text,
  skills text[],
  career_advice text,
  open_to_connect boolean default true,
  embedding vector(1536),
  created_at timestamp with time zone default now()
);

-- Student profiles table
create table students (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade,
  name text not null,
  major text,
  graduation_year integer,
  career_goals text,
  industries_of_interest text[],
  skills text[],
  location_preference text,
  bio text,
  embedding vector(1536),
  created_at timestamp with time zone default now()
);

-- Match history table
create table matches (
  id uuid default gen_random_uuid() primary key,
  student_id uuid references students(id),
  alumni_id uuid references alumni(id),
  match_score float,
  match_explanation text,
  created_at timestamp with time zone default now()
);

-- Connection requests
create table connection_requests (
  id uuid default gen_random_uuid() primary key,
  student_id uuid references students(id),
  alumni_id uuid references alumni(id),
  message text,
  status text default 'pending',
  created_at timestamp with time zone default now()
);

-- Function for vector similarity search
create or replace function match_alumni(
  query_embedding vector(1536),
  match_threshold float default 0.7,
  match_count int default 10
)
returns table (
  id uuid,
  name text,
  graduation_year integer,
  degree text,
  industry text,
  company text,
  role text,
  location text,
  bio text,
  linkedin_url text,
  skills text[],
  career_advice text,
  similarity float
)
language sql stable
as $$
  select
    alumni.id,
    alumni.name,
    alumni.graduation_year,
    alumni.degree,
    alumni.industry,
    alumni.company,
    alumni.role,
    alumni.location,
    alumni.bio,
    alumni.linkedin_url,
    alumni.skills,
    alumni.career_advice,
    1 - (alumni.embedding <=> query_embedding) as similarity
  from alumni
  where 1 - (alumni.embedding <=> query_embedding) > match_threshold
    and alumni.open_to_connect = true
  order by alumni.embedding <=> query_embedding
  limit match_count;
$$;

-- RLS Policies
alter table alumni enable row level security;
alter table students enable row level security;
alter table matches enable row level security;
alter table connection_requests enable row level security;

create policy "Alumni viewable by all authenticated users"
  on alumni for select
  using (auth.role() = 'authenticated');

create policy "Students can view own profile"
  on students for select
  using (auth.uid() = user_id);

create policy "Students can insert own profile"
  on students for insert
  with check (auth.uid() = user_id);

create policy "Students can update own profile"
  on students for update
  using (auth.uid() = user_id);

create policy "Students can view own matches"
  on matches for select
  using (
    student_id in (
      select id from students where user_id = auth.uid()
    )
  );
