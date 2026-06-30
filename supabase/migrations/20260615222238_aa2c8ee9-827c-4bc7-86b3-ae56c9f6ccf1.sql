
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
  SELECT net.http_post(
    url := 'https://deztaza-kg.lovable.app/api/public/cron/sync-calendar',
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'x-cron-secret', COALESCE((SELECT decrypted_secret FROM vault.decrypted_secrets WHERE name = 'cron_secret' LIMIT 1), '')
    ),
    body := '{}'::jsonb
  );
  $cron$
);
