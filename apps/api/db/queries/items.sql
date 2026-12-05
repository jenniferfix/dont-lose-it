-- name: GetItem :one
SELECT * FROM item
WHERE id = $1 AND user_id = $2
LIMIT 1;

-- name: GetUserItems :many
SELECT * FROM item
WHERE user_id = $1;

-- name: UpdateItemName :one
UPDATE item
SET name = sqlc.arg(name)::text
WHERE id = sqlc.arg(id)::text AND user_id = sqlc.arg(user_id)::text 
RETURNING id, name;

-- name: UpdateItemDescription :one
UPDATE item
SET description = sqlc.arg(description)::text 
WHERE id = sqlc.arg(id)::text AND user_id = sqlc.arg(user_id)::text
RETURNING id, description;

-- name: UpdateItemAll :one
UPDATE item
SET
name = coalesce(sqlc.narg(name), name)::text,
description = coalesce(sqlc.narg(description),description)::text
WHERE id = sqlc.arg(id)::text AND user_id = sqlc.arg(user_id)::text
RETURNING id, name, description, shape;

-- name: UpdateItemShape :one
UPDATE item
SET shape = sqlc.arg(shape)::jsonb
WHERE id = sqlc.arg(id) AND user_id = sqlc.arg(user_id)::text
RETURNING id, shape;

-- name: DeleteItem :exec
DELETE FROM item
WHERE id = $1 AND user_id = $2;
