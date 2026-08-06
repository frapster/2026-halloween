-- Baseline for the Halloween 2026 game. All game objects live in the
-- hallo26 schema so they stay isolated from the Zabble app's tables on the
-- shared Zabble database.
create schema if not exists hallo26;
comment on schema hallo26 is
  'Halloween 2026 game — delivered by the 2026-halloween repo promotion ladder';
