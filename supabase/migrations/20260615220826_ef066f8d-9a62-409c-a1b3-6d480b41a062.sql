
-- Idempotency columns for booking-side-effect endpoints
ALTER TABLE public.bookings
  ADD COLUMN IF NOT EXISTS sheet_synced_at timestamptz,
  ADD COLUMN IF NOT EXISTS telegram_notified_at timestamptz;

-- Tighten insert policy so clients cannot pre-set the new flags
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
    AND sheet_synced_at IS NULL
    AND telegram_notified_at IS NULL
  );

-- Reschedule cron job to read secret from Supabase Vault instead of hardcoded literal.
-- IMPORTANT: After this migration, you must (1) rotate CRON_SECRET in Lovable Cloud Secrets,
-- and (2) insert the new value into vault.secrets under the name 'cron_secret', e.g.:
--   SELECT vault.create_secret('<new-secret-value>', 'cron_secret');
DO $$
DECLARE jid bigint;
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
      'x-cron-secret', (SELECT decrypted_secret FROM vault.decrypted_secrets WHERE name = 'cron_secret' LIMIT 1)
    ),
    body := '{}'::jsonb
  );
  $cron$
);
