-- ═══════════════════════════════════════════════════════════════
-- The Rooted Learner — Portfolio projects (/portfolio build log)
-- Run this in: Supabase Dashboard → SQL Editor → New Query
--
-- draft  = only the admin sees it
-- ready  = anyone who can open /portfolio sees it
-- Tool entries (AlignED, ScholarGen, …) stay draft until the
-- ownership agreement is signed (see 00_START-HERE__PLAN.md §6).
-- ═══════════════════════════════════════════════════════════════

create table public.portfolio_projects (
  id                 uuid primary key default uuid_generate_v4(),
  slug               text not null unique,
  title              text not null,
  summary            text not null default '',
  details            text not null default '',
  category           text not null default 'curriculum'
                     check (category in ('curriculum','product','tool','writing','other')),
  role               text not null default '',
  period             text not null default '',
  link_url           text,
  link_label         text,
  tags               text[] not null default '{}',
  status             text not null default 'draft'
                     check (status in ('draft','ready')),
  ownership_cleared  boolean not null default false,
  sort_order         integer not null default 0,
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now(),
  constraint portfolio_tools_need_ownership
    check (category <> 'tool' or status = 'draft' or ownership_cleared)
);

alter table public.portfolio_projects enable row level security;

-- Admin only. The /portfolio page reads through the service role on the
-- server and filters by status, so there is no public read policy.
create policy "Admins can manage portfolio projects"
  on public.portfolio_projects for all
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

create trigger portfolio_projects_updated_at
  before update on public.portfolio_projects
  for each row execute function public.update_updated_at();

create index idx_portfolio_projects_status on public.portfolio_projects(status);
create index idx_portfolio_projects_order on public.portfolio_projects(sort_order, created_at desc);
