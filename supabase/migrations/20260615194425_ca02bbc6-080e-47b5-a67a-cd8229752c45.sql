
CREATE SEQUENCE IF NOT EXISTS public.bookings_number_seq START 1;

ALTER TABLE public.bookings
  ADD COLUMN IF NOT EXISTS booking_number text UNIQUE,
  ADD COLUMN IF NOT EXISTS status text NOT NULL DEFAULT 'Новая',
  ADD COLUMN IF NOT EXISTS preferred_date date,
  ADD COLUMN IF NOT EXISTS preferred_time text,
  ADD COLUMN IF NOT EXISTS scheduled_date date,
  ADD COLUMN IF NOT EXISTS scheduled_time text,
  ADD COLUMN IF NOT EXISTS assigned_employee text,
  ADD COLUMN IF NOT EXISTS calendar_event_id text,
  ADD COLUMN IF NOT EXISTS calendar_sync_hash text,
  ADD COLUMN IF NOT EXISTS calendar_synced_at timestamptz;

CREATE OR REPLACE FUNCTION public.set_booking_number()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  IF NEW.booking_number IS NULL THEN
    NEW.booking_number := 'DT-' || lpad(nextval('public.bookings_number_seq')::text, 4, '0');
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_bookings_set_number ON public.bookings;
CREATE TRIGGER trg_bookings_set_number
BEFORE INSERT ON public.bookings
FOR EACH ROW EXECUTE FUNCTION public.set_booking_number();

-- Backfill numbers for any existing rows missing one
UPDATE public.bookings
SET booking_number = 'DT-' || lpad(nextval('public.bookings_number_seq')::text, 4, '0')
WHERE booking_number IS NULL;

-- Allow form to submit new optional fields
DROP POLICY IF EXISTS "Anyone can submit a booking" ON public.bookings;
CREATE POLICY "Anyone can submit a booking"
ON public.bookings
FOR INSERT
TO anon, authenticated
WITH CHECK (
  length(name) BETWEEN 1 AND 120
  AND length(phone) BETWEEN 3 AND 40
  AND length(city) BETWEEN 1 AND 120
  AND length(pest_type) BETWEEN 1 AND 80
  AND length(property_type) BETWEEN 1 AND 80
  AND (comment IS NULL OR length(comment) <= 2000)
  AND (area IS NULL OR (area BETWEEN 1 AND 1000000))
  AND (preferred_time IS NULL OR length(preferred_time) <= 40)
);
