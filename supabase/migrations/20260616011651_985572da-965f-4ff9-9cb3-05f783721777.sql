DO $$
DECLARE
  v_id uuid;
BEGIN
  SELECT id INTO v_id FROM vault.secrets WHERE name = 'cron_secret';
  IF v_id IS NULL THEN
    PERFORM vault.create_secret('759367b40ca8c99a5db44e2a0b616e3a309f6e46f9aa356a30e53c3b15d090bd', 'cron_secret');
  ELSE
    PERFORM vault.update_secret(v_id, '759367b40ca8c99a5db44e2a0b616e3a309f6e46f9aa356a30e53c3b15d090bd');
  END IF;
END $$;