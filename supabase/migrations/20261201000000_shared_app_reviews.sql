-- HyeSpace community ratings and reviews
-- Run this migration in the Supabase project connected to HyeSpace.

create table if not exists public.app_reviews (
  id uuid primary key default gen_random_uuid(),
  app_id text not null check (app_id in (
    'hyescriptures', 'zephye', 'hyelearner', 'discypln',
    'hyezen', 'hyecode', 'hye-terminal', 'hyedebugger'
  )),
  user_id uuid not null references auth.users(id) on delete cascade,
  rating smallint not null check (rating between 1 and 5),
  review text not null default '' check (char_length(review) <= 2000),
  display_name text not null default 'Hyesent member' check (char_length(display_name) between 1 and 60),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint app_reviews_one_per_user_per_app unique (app_id, user_id)
);

create index if not exists app_reviews_app_created_idx
  on public.app_reviews (app_id, created_at desc);

create or replace function public.set_app_review_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists app_reviews_updated_at on public.app_reviews;
create trigger app_reviews_updated_at
before update on public.app_reviews
for each row execute function public.set_app_review_updated_at();

alter table public.app_reviews enable row level security;

drop policy if exists "Anyone can read app reviews" on public.app_reviews;
create policy "Anyone can read app reviews"
  on public.app_reviews for select
  using (true);

drop policy if exists "Signed-in users can create their own app review" on public.app_reviews;
create policy "Signed-in users can create their own app review"
  on public.app_reviews for insert to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Users can update their own app review" on public.app_reviews;
create policy "Users can update their own app review"
  on public.app_reviews for update to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users can delete their own app review" on public.app_reviews;
create policy "Users can delete their own app review"
  on public.app_reviews for delete to authenticated
  using (auth.uid() = user_id);

-- Reports are private to their reporter. Moderation tools should use a trusted
-- server/service-role context; the anon client must not be able to read reports.
create table if not exists public.review_reports (
  id uuid primary key default gen_random_uuid(),
  review_id uuid not null references public.app_reviews(id) on delete cascade,
  reporter_id uuid not null references auth.users(id) on delete cascade,
  reason text not null default 'Reported for moderator review' check (char_length(reason) <= 500),
  created_at timestamptz not null default now(),
  constraint review_reports_one_per_user unique (review_id, reporter_id)
);

create index if not exists review_reports_review_id_idx
  on public.review_reports (review_id);

alter table public.review_reports enable row level security;

drop policy if exists "Users can submit review reports as themselves" on public.review_reports;
create policy "Users can submit review reports as themselves"
  on public.review_reports for insert to authenticated
  with check (auth.uid() = reporter_id);

drop policy if exists "Users can read their own review reports" on public.review_reports;
create policy "Users can read their own review reports"
  on public.review_reports for select to authenticated
  using (auth.uid() = reporter_id);
