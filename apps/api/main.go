package main

import (
	"context"
	"log"
	"os"
	"os/signal"
	"syscall"

	"github.com/jenniferfix/dont-lose-it/apps/api/internal/config"
	"github.com/jenniferfix/dont-lose-it/apps/api/server"
)

func main() {
	cfg, err := config.Load()
	if err != nil {
		log.Fatal(err)
	}

	ctx, stop := signal.NotifyContext(context.Background(), os.Interrupt, syscall.SIGTERM)
	defer stop()

	srv, err := server.New(ctx, cfg)
	if err != nil {
		log.Fatal(err)
	}
	if err := srv.Run(ctx); err != nil {
		log.Fatal(err)
	}
}
