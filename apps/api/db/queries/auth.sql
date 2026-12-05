-- name: GetUser :one
SELECT * FROM "user"
WHERE id = sqlc.arg(user_id)::text
LIMIT 1;

-- name: GetUsers :many
SELECT * FROM "user"
WHERE id < sqlc.narg(cursor_id)::text
ORDER BY id DESC
LIMIT sqlc.narg(page_size)::bigint;

-- name: InsertUser :one
INSERT INTO "user" (
  id, name, email
) VALUES (
  $1, $2, $3
)
RETURNING *;

-- name: SetUserEmailVerified :exec
UPDATE "user"
SET
  email_verified = TRUE
WHERE
  id = sqlc.arg(id)::text;

-- name: UpdateUser :one
UPDATE "user"
SEjT
  name = coalesce(sqlc.narg(name), name)::text,
  email = coalesce(sqlc.narg(email), email)::text,
  email_verified = coalesce(sqlc.narg(email_verified), email_verified)::boolean
WHERE
  id = sqlc.arg(id)::text 
RETURNING *;

-- name: DeleteUser :exec
DELETE FROM "user"
WHERE id = $1;

-- name: GetSession :one
SELECT sqlc.embed(session), sqlc.embed("user")
FROM session
JOIN "user" ON "user".id = session.user_id
WHERE session.token = sqlc.arg(token)::text;

