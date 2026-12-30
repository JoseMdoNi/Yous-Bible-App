-- Note e sottolineature sui versetti: ognuno vede e cambia solo le sue, nemmeno l'admin le legge.

create table public.verse_marks (
  user_id    uuid not null default auth.uid() references public.profiles on delete cascade,
  version    text not null references public.bible_versions on delete cascade,
  usfm       text not null check (usfm ~ '^[1-3A-Z]{3}$'),
  chapter    int  not null check (chapter > 0),
  verse      int  not null check (verse > 0),
  color      text check (color in ('giallo', 'verde', 'blu', 'rosa', 'arancio')),
  bookmarked boolean not null default false,
  note       text check (char_length(note) <= 2000),
  updated_at timestamptz not null default now(),
  primary key (user_id, version, usfm, chapter, verse)
);
create index verse_marks_chapter on public.verse_marks (user_id, version, usfm, chapter);

alter table public.verse_marks enable row level security;
create policy own_marks_select on public.verse_marks for select to authenticated using (user_id = auth.uid());
create policy own_marks_insert on public.verse_marks for insert to authenticated with check (user_id = auth.uid());
create policy own_marks_update on public.verse_marks for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy own_marks_delete on public.verse_marks for delete to authenticated using (user_id = auth.uid());
grant select, insert, update, delete on public.verse_marks to authenticated;
revoke all on public.verse_marks from anon;
