
ALTER POLICY "Anyone can submit a booking" ON public.bookings
  WITH CHECK (
    length(name) BETWEEN 1 AND 120
    AND length(phone) BETWEEN 3 AND 40
    AND length(city) BETWEEN 1 AND 120
    AND length(pest_type) BETWEEN 1 AND 80
    AND length(property_type) BETWEEN 1 AND 80
    AND (comment IS NULL OR length(comment) <= 2000)
    AND (area IS NULL OR area BETWEEN 1 AND 1000000)
    AND (preferred_time IS NULL OR length(preferred_time) <= 40)
    AND status = 'Новая'
    AND scheduled_date IS NULL
    AND scheduled_time IS NULL
    AND assigned_employee IS NULL
    AND calendar_event_id IS NULL
    AND calendar_sync_hash IS NULL
    AND calendar_synced_at IS NULL
  );

CREATE SCHEMA IF NOT EXISTS extensions;
DROP EXTENSION IF EXISTS pg_net;
CREATE EXTENSION pg_net WITH SCHEMA extensions;

DO $$
DECLARE
  jid bigint;
BEGIN
  FOR jid IN SELECT jobid FROM cron.job WHERE command ILIKE '%sync-calendar%' LOOP
    PERFORM cron.unschedule(jid);
  END LOOP;
END $$;

SELECT cron.schedule(
  'deztaza-sync-calendar',
  '*/5 * * * *',
  $cron$
  SELECT extensions.http_post(
    url := 'https://deztaza-kg.lovable.app/api/public/cron/sync-calendar',
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'x-cron-secret', '7b237fd9978d097f2f4292652d03c6c3f237db2cdb2f368aca740c93438f3eac'
    ),
    body := '{}'::jsonb
  );
  $cron$
);
