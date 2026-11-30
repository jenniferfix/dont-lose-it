-- name: GetItem :one
SELECT * FROM items
WHERE id = $1 AND user_id = $2
LIMIT 1;

-- name: GetUserItems :many
SELECT * FROM items
WHERE user_id = $1;

-- name: UpdateItem :one
UPDATE items
SET name = $3
WHERE id = $1 AND user_id = $2
RETURNING *;

-- name: DeleteItem :exec
DELETE FROM items
WHERE id = $1 AND user_id = $2;
