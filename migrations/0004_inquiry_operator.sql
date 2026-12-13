alter table inquiries add column if not exists type text;
alter table inquiries add column if not exists originating_path text;
alter table inquiries add column if not exists series_slug text;
alter table inquiries add column if not exists work_slug text;
alter table inquiries add column if not exists status text default 'new';
alter table inquiries add column if not exists qualified boolean;
alter table inquiries add column if not exists commercial_outcome text;

create index if not exists inquiries_type_idx on inquiries (type);
create index if not exists inquiries_series_slug_idx on inquiries (series_slug);
create index if not exists inquiries_status_idx on inquiries (status);
