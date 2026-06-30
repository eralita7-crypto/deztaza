
CREATE TABLE public.bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  city text NOT NULL,
  pest_type text NOT NULL,
  property_type text NOT NULL,
  area integer,
  comment text,
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT INSERT ON public.bookings TO anon, authenticated;
GRANT ALL ON public.bookings TO service_role;

ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;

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
    AND (area IS NULL OR (area >= 1 AND area <= 1000000))
  );
