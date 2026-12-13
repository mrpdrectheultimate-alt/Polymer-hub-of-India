-- ============================================================================
-- STAGE 00 (READ-ONLY): EXPORT CURRENT POLICIES, GRANTS, VIEWS & FUNCTIONS
-- Run these SELECT queries in Supabase SQL Editor and save the results BEFORE
-- applying any hardening stage. Zero database state is modified here.
-- ============================================================================

-- 1. Export all RLS policies in public schema
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual, with_check
FROM pg_policies
WHERE schemaname = 'public'
ORDER BY tablename, policyname;

-- 2. Export all table-level privileges in public schema
SELECT grantee, table_name, privilege_type, is_grantable
FROM information_schema.table_privileges
WHERE table_schema = 'public'
ORDER BY table_name, grantee, privilege_type;

-- 3. Export column-level privileges on profiles
SELECT grantee, column_name, privilege_type
FROM information_schema.column_privileges
WHERE table_schema = 'public'
  AND table_name = 'profiles'
ORDER BY column_name, grantee, privilege_type;

-- 4. Export function execute grants in public schema
SELECT routine_name, specific_name, grantee, privilege_type
FROM information_schema.routine_privileges
WHERE routine_schema = 'public'
ORDER BY routine_name, grantee;

-- 5. Export full definitions of all functions in public schema
SELECT p.proname, p.oid::regprocedure AS signature, pg_get_functiondef(p.oid) AS definition
FROM pg_proc p
JOIN pg_namespace n ON p.pronamespace = n.oid
WHERE n.nspname = 'public'
  AND p.prokind = 'f'
ORDER BY p.proname;

-- 6. Export RLS status and relation kind (table vs view) across public schema
SELECT c.relname AS object_name,
       CASE c.relkind
         WHEN 'r' THEN 'table'
         WHEN 'p' THEN 'partitioned_table'
         WHEN 'v' THEN 'view'
         WHEN 'm' THEN 'materialized_view'
         ELSE c.relkind::text
       END AS kind,
       c.relrowsecurity AS rls_enabled,
       c.relforcerowsecurity AS rls_forced
FROM pg_class c
JOIN pg_namespace n ON c.relnamespace = n.oid
WHERE n.nspname = 'public'
  AND c.relkind IN ('r', 'p', 'v', 'm')
ORDER BY kind, object_name;

-- 7. Export view definitions and options (e.g., security_invoker)
SELECT table_name, view_definition
FROM information_schema.views
WHERE table_schema = 'public'
ORDER BY table_name;
