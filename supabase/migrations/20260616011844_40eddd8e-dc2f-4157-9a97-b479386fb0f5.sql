DO $$
DECLARE
  v_id uuid;
BEGIN
  -- Unschedule any remaining pg_cron jobs that called the old sync endpoint
  PERFORM cron.unschedule(jobname)
  FROM cron.job
  WHERE jobname IN ('deztaza-sync-calendar', 'invoke-sync-calendar');

  -- Remove the cron secret from Vault
  SELECT id INTO v_id FROM vault.secrets WHERE name = 'cron_secret';
  IF v_id IS NOT NULL THEN
    DELETE FROM vault.secrets WHERE id = v_id;
  END IF;
END $$;