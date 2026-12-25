-- ============================================================
-- Bintang Belajar - Supabase Database Schema (Opsional)
-- Jalankan SQL ini di Supabase SQL Editor jika ingin sinkronisasi cloud
-- ============================================================

-- 1. Tabel Profil Anak
create table if not exists public.kid_profiles (
  id text primary key,
  name text not null,
  age_mode text not null check (age_mode in ('age_1_2', 'age_3_4', 'age_4_5', 'age_6_7', 'age_8_9', 'age_10_plus', 'level_sd', 'level_smp', 'level_sma', 'level_kuliah', 'level_olimpiade', 'level_cpns', 'level_toefl_ibt', 'level_toefl_itp', 'level_toefl_pbt', 'level_toefl_pred')),
  avatar text not null default '🐰',
  stars integer not null default 0,
  streak integer not null default 0,
  stickers jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

-- 2. Tabel Riwayat Belajar & Skor per Kategori
create table if not exists public.learning_progress (
  id uuid primary key default gen_random_uuid(),
  profile_id text not null references public.kid_profiles(id) on delete cascade,
  subject text not null, -- 'huruf', 'angka', 'menulis', 'membaca', 'berhitung', 'coding'
  questions_answered integer not null default 0,
  correct_answers integer not null default 0,
  best_streak integer not null default 0,
  last_played_at timestamptz not null default now(),
  unique(profile_id, subject)
);

-- 3. Tabel Bank Soal Kustom Orang Tua (Opsional: tambah soal sendiri)
create table if not exists public.custom_questions (
  id uuid primary key default gen_random_uuid(),
  age_mode text not null check (age_mode in ('age_1_2', 'age_3_4', 'age_4_5', 'age_6_7', 'age_8_9', 'age_10_plus', 'level_sd', 'level_smp', 'level_sma', 'level_kuliah', 'level_olimpiade', 'level_cpns', 'level_toefl_ibt', 'level_toefl_itp', 'level_toefl_pbt', 'level_toefl_pred')),
  subject text not null,
  prompt text not null,
  visual text,
  options jsonb not null,
  answer text not null,
  created_at timestamptz not null default now()
);

-- Aktifkan Row Level Security (RLS) dengan akses anonim untuk aplikasi keluarga
alter table public.kid_profiles enable row level security;
alter table public.learning_progress enable row level security;
alter table public.custom_questions enable row level security;

create policy "Allow public read/write kid_profiles"
  on public.kid_profiles for all using (true) with check (true);

create policy "Allow public read/write learning_progress"
  on public.learning_progress for all using (true) with check (true);

create policy "Allow public read/write custom_questions"
  on public.custom_questions for all using (true) with check (true);
