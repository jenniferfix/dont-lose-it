CREATE TABLE IF NOT EXISTS items (
  id text PRIMARY KEY,
  user_id text NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  parent_id text REFERENCES items(id) ON DELETE SET NULL,
  name text NOT NULL,
  description text,
  shape jsonb NOT NULL DEFAULT '{}',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS items_user_id_idx ON items(user_id);

CREATE INDEX IF NOT EXISTS items_id_user_id_cidx ON items(id, user_id);

CREATE INDEX IF NOT EXISTS items_parent_id_idx ON items(parent_id);

CREATE OR REPLACE TRIGGER items_set_updated_at
BEFORE UPDATE ON items
FOR EACH ROW EXECUTE FUNCTION set_updated_at();
