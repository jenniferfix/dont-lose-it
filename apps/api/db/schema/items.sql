CREATE TABLE IF NOT EXISTS item (
  id text PRIMARY KEY,
  user_id text NOT NULL REFERENCES "user"(id) ON DELETE CASCADE,
  parent_id text REFERENCES item(id) ON DELETE SET NULL,
  name text NOT NULL,
  description text,
  shape jsonb NOT NULL DEFAULT '{}',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS item_user_id_idx ON item(user_id);

CREATE INDEX IF NOT EXISTS item_id_user_id_cidx ON item(id, user_id);

CREATE INDEX IF NOT EXISTS item_parent_id_idx ON item(parent_id);

CREATE OR REPLACE TRIGGER items_set_updated_at
BEFORE UPDATE ON item
FOR EACH ROW EXECUTE FUNCTION set_updated_at();
