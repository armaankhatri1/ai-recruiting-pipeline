-- Candidates table
create table public.candidates (
  id uuid default gen_random_uuid() primary key,
  created_at timestamptz default now() not null,
  name text not null,
  email text not null,
  phone text not null,
  linkedin_url text,
  resume_path text not null,
  score integer,
  summary text,
  scoring_breakdown jsonb,
  status text not null default 'pending' check (status in ('pending', 'reviewing', 'advanced', 'rejected')),
  email_sent boolean not null default false
);

-- Only the service role (backend) can read/write candidates — candidates cannot read other rows
alter table public.candidates enable row level security;

-- Storage bucket for resumes (created via Supabase dashboard — set to private)
-- Candidates can upload to resumes/ but cannot list or download
