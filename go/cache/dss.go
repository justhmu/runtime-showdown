package main

import (
	"context"
	"fmt"
	"time"

	"github.com/redis/go-redis/v9"
)

func initDSS(ctx context.Context, options *redis.Options) (*redis.Client, error) {
	dss := redis.NewClient(options)

	// 3. Verify connectivity immediately
	pingCtx, cancel := context.WithTimeout(ctx, 5*time.Second)
	defer cancel()

	if _, err := dss.Ping(pingCtx).Result(); err != nil {
		dss.Close() // Clean up the pool if the initial connection fails
		return nil, fmt.Errorf("unable to ping database: %w", err)
	}

	return dss, nil
}
