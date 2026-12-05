CREATE TABLE IF NOT EXISTS public.riyadh_tech_freelancers_votes (
  voter_hash text PRIMARY KEY CHECK (voter_hash ~ '^[a-f0-9]{64}$'),
  candidate_id text NOT NULL CHECK (candidate_id ~ '^[a-z0-9-]{1,60}$')
);
