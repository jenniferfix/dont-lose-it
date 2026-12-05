package server

import (
	"encoding/json"
	"errors"
	"log"
	"net/http"

	"github.com/go-chi/chi/v5/middleware"

	"github.com/jenniferfix/dont-lose-it/apps/api/server/api"
	"github.com/jenniferfix/dont-lose-it/apps/api/server/routes"
)

func writeError(w http.ResponseWriter, code int, msg string) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(code)
	_ = json.NewEncoder(w).Encode(api.BasicError{Code: code, Message: msg})
}

func requestError(w http.ResponseWriter, r *http.Request, err error) {
	writeError(w, http.StatusBadRequest, err.Error())
}

func responseError(w http.ResponseWriter, r *http.Request, err error) {
	if errors.Is(err, routes.ErrNotImplemented) {
		writeError(w, http.StatusNotImplemented, "not implemented")
		return
	}
	log.Printf("[%s] handler error: %v", middleware.GetReqID(r.Context()), err)
	writeError(w, http.StatusBadRequest, err.Error())
}
