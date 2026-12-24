package main

import (
	"context"
	"log"
	"net/http"
	"time"

	"github.com/go-chi/chi/v5"
	"github.com/redis/go-redis/v9"
)

func main() {
	r := chi.NewRouter()
	ctx := context.Background()
	dbURL := "postgresql://timma@host.docker.internal:5432/showdown"

	pool, err := initDB(ctx, dbURL)
	if err != nil {
		log.Fatalf("Database initialization failed: %v", err)
	}
	defer pool.Close()

	dss, err := initDSS(ctx, &redis.Options{
		Addr:         "host.docker.internal:6379",
		PoolSize:     75,
		MinIdleConns: 25,
		PoolTimeout:  time.Minute,
	})

	if err != nil {
		log.Fatalf("Data structure server initialization failed: %v", err)
	}
	defer dss.Close()

	app := &Posts{
		DB:  pool,
		DSS: dss,
	}

	r.Route("/", func(r chi.Router) {
		r.Route("/post", func(r chi.Router) {
			r.Get("/create", app.createPost)
			r.Get("/latest", app.getLatestPosts)
			r.Route("/{postID}", func(r chi.Router) {
				r.Use(app.PostContext)
				r.Get("/", app.getPost)
			})
		})
	})

	log.Println("Server listening on port 3001")
	log.Fatal(http.ListenAndServe(":3001", r))
}
