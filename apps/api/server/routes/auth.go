package routes

import (
	"context"

	"github.com/jenniferfix/dont-lose-it/apps/api/server/api"
)

func (h *Handler) GetSession(ctx context.Context, req api.GetSessionRequestObject) (api.GetSessionResponseObject, error) {
	return nil, ErrNotImplemented
}

func (h *Handler) SignInEmail(ctx context.Context, req api.SignInEmailRequestObject) (api.SignInEmailResponseObject, error) {
	return nil, ErrNotImplemented
}

func (h *Handler) SignInSocial(ctx context.Context, req api.SignInSocialRequestObject) (api.SignInSocialResponseObject, error) {
	return nil, ErrNotImplemented
}

func (h *Handler) SignOut(ctx context.Context, req api.SignOutRequestObject) (api.SignOutResponseObject, error) {
	return nil, ErrNotImplemented
}
