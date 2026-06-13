-- Creating our dynamic courses table
create table courses (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  progress integer not null balance_check check (progress >= 0 and progress <= 100),
  icon_name text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Populating data to test responsive grid layouts
insert into courses (title, progress, icon_name) values
  ('Advanced React Patterns', 78, 'Code2'),
  ('Next.js Core Architecture', 45, 'Cpu'),
  ('Framer Motion Masterclass', 92, 'Sparkles'),
  ('Database Sharding 101', 20, 'Database');