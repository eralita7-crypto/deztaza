ALTER TABLE public.bookings ADD COLUMN address text NOT NULL DEFAULT '';
ALTER TABLE public.bookings ALTER COLUMN address DROP DEFAULT;

DROP POLICY IF EXISTS "Anyone can submit a booking" ON public.bookings;
CREATE POLICY "Anyone can submit a booking" ON public.bookings
FOR INSERT TO anon, authenticated
WITH CHECK (
  length(name) BETWEEN 1 AND 120
  AND length(phone) BETWEEN 3 AND 40
  AND length(city) BETWEEN 1 AND 120
  AND length(address) BETWEEN 1 AND 500
  AND length(pest_type) BETWEEN 1 AND 80
  AND length(property_type) BETWEEN 1 AND 80
  AND (comment IS NULL OR length(comment) <= 2000)
  AND (area IS NULL OR (area >= 1 AND area <= 1000000))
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