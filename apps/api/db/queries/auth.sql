-- name: GetUser :one
SELECT * FROM users
WHERE id = sqlc.arg(user_id)::text
LIMIT 1;

-- name: GetUsers :many
SELECT * FROM users
WHERE id < sqlc.narg(cursor_id)::text
ORDER BY id DESC
LIMIT sqlc.narg(page_size)::bigint;

-- name: InsertUser :one
INSERT INTO users (
  id, name, email
) VALUES (
  $1, $2, $3
)
RETURNING *;

-- name: SetUserEmailVerified :exec
UPDATE users
SET
  email_verified = TRUE
WHERE
  id = sqlc.arg(id)::text;

-- name: UpdateUser :one
UPDATE users
SET
  name = coalesce(sqlc.narg(name), name)::text,
  email = coalesce(sqlc.narg(email), email)::text,
  email_verified = coalesce(sqlc.narg(email_verified), email_verified)::boolean
WHERE
  id = sqlc.arg(id)::text 
RETURNING *;

-- name: DeleteUser :exec
DELETE FROM users
WHERE id = $1;

-- name: GetSession :one
SELECT sqlc.embed(sessions), sqlc.embed(users)
FROM sessions
JOIN users ON users.id = sessions.user_id
WHERE sessions.session_token = sqlc.arg(session_token)::text;

