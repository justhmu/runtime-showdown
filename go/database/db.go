package main

import (
	"context"
	"fmt"
	"time"

	"github.com/jackc/pgx/v5/pgxpool"
)

func initDB(ctx context.Context, connString string) (*pgxpool.Pool, error) {
	// 1. Parse the connection string into a Config struct
	// Note: NewWithConfig panics if passed a Config not created by ParseConfig
	config, err := pgxpool.ParseConfig(connString)
	if err != nil {
		return nil, fmt.Errorf("unable to parse database config: %w", err)
	}

	// Customize pool settings
	config.MaxConns = 94
	config.MinConns = 2
	config.MaxConnLifetime = time.Hour

	// 2. Create the pool (does not establish connections immediately)
	pool, err := pgxpool.NewWithConfig(ctx, config)
	if err != nil {
		return nil, fmt.Errorf("unable to create connection pool: %w", err)
	}

	// 3. Verify connectivity immediately
	pingCtx, cancel := context.WithTimeout(ctx, 5*time.Second)
	defer cancel()

	if err := pool.Ping(pingCtx); err != nil {
		pool.Close() // Clean up the pool if the initial connection fails
		return nil, fmt.Errorf("unable to ping database: %w", err)
	}

	return pool, nil
}
