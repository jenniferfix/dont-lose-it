package config

import (
	"fmt"

	"github.com/caarlos0/env/v11"
)

type Config struct {
	APIBaseURL         string `env:"API_BASE_URL" envDefault:"http://localhost:3333"`
	Port               int    `env:"PORT" envDefault:"3333"`
	DatabaseURL        string `env:"DATABASE_URL,required,notEmpty"`
	AuthSecret         string `env:"AUTH_SECRET,required,notEmpty"`
	GoogleClientID     string `env:"GOOGLE_CLIENT_ID"`
	GoogleClientSecret string `env:"GOOGLE_CLIENT_SECRET"`
}

func Load() (Config, error) {
	cfg, err := env.ParseAs[Config]()
	if err != nil {
		return Config{}, fmt.Errorf("load config: %w", err)
	}
	return cfg, nil
}

func (c Config) Address() string {
	return fmt.Sprintf(":%d", c.Port)
}
