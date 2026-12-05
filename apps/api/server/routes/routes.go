package routes

import (
	"errors"

	"github.com/jackc/pgx/v5/pgxpool"

	"github.com/jenniferfix/dont-lose-it/apps/api/internal/config"
	"github.com/jenniferfix/dont-lose-it/apps/api/internal/db"
	"github.com/jenniferfix/dont-lose-it/apps/api/server/api"
)

var ErrNotImplemented = errors.New("not implemented")

type Handler struct {
	cfg  config.Config
	pool *pgxpool.Pool
	q    *db.Queries
}

var _ api.StrictServerInterface = (*Handler)(nil)

func New(cfg config.Config, pool *pgxpool.Pool) *Handler {
	return &Handler{cfg: cfg, pool: pool, q: db.New(pool)}
}
