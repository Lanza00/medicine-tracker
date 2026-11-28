-- Adds Afternoon (NOON) and Night (NIGHT) dose times next to Morning (AM) and Evening (PM).
-- Run once in Supabase: SQL Editor -> New query -> paste -> Run. Safe to run again.
-- Existing medicines and history are not changed.

-- Which times a medicine is given
alter table public.pet_medications drop constraint if exists slots_valid;
alter table public.pet_medications
  add constraint slots_valid check (slots <@ array['AM','NOON','PM','NIGHT'] and cardinality(slots) > 0);

-- Ticked / skipped doses
alter table public.dose_logs drop constraint if exists dose_logs_slot_check;
alter table public.dose_logs
  add constraint dose_logs_slot_check check (slot in ('AM','NOON','PM','NIGHT'));

-- Reminders already sent per time
alter table public.reminder_state drop constraint if exists reminder_state_slot_check;
alter table public.reminder_state
  add constraint reminder_state_slot_check check (slot in ('AM','NOON','PM','NIGHT'));

-- Reminder times for the new slots
alter table public.settings add column if not exists noon_time text not null default '14:00';
alter table public.settings add column if not exists night_time text not null default '23:00';
