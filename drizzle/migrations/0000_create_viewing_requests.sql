CREATE TABLE public.viewing_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  property_slug text NOT NULL,
  property_name text NOT NULL,
  preferred_date date NOT NULL,
  preferred_time text NOT NULL,
  message text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX viewing_requests_created_at_idx ON public.viewing_requests (created_at DESC);
GRANT ALL ON public.viewing_requests TO service_role;
ALTER TABLE public.viewing_requests ENABLE ROW LEVEL SECURITY;