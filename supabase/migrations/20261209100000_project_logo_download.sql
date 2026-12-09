-- Projects can show their own logo next to the title and offer a file to download
-- (an installer or a plugin zip) alongside, or instead of, a live site link.
alter table public.projects
  add column logo_path text,
  add column download_url text check (download_url is null or download_url = '' or download_url ~ '^https?://'),
  add column download_label text not null default '' check (char_length(download_label) <= 60);
