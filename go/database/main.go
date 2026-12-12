package main

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"log"
	"math/rand/v2"
	"net/http"
	"time"

	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgxpool"

	"github.com/go-chi/chi/v5"
)

type Response struct {
	Message string `json:"message"`
}

type Post struct {
	ID    int
	UserID int
	Date string
	Title  string
	Body string
}

func initDB(ctx context.Context, connString string) (*pgxpool.Pool, error) {
	// 1. Parse the connection string into a Config struct
	// Note: NewWithConfig panics if passed a Config not created by ParseConfig
	config, err := pgxpool.ParseConfig(connString)
	if err != nil {
		return nil, fmt.Errorf("unable to parse database config: %w", err)
	}

	// Customize pool settings
	config.MaxConns = 100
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

func main() {
	r := chi.NewRouter()
	ctx := context.Background()
	dbURL := "postgresql://timma@host.docker.internal:5432/showdown"

	pool, err := initDB(ctx, dbURL)
	if err != nil {
		log.Fatalf("Database initialization failed: %v", err)
	}
	defer pool.Close()

	r.Get("/", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json")

		query := `SELECT id, userid, date, title, body FROM posts WHERE id=$1;`
		id := rand.IntN(100) + 1
		var post Post

		err = pool.QueryRow(ctx, query, id).Scan(&post.ID, &post.UserID, &post.Date, &post.Title, &post.Body)
		if err != nil {
			if errors.Is(err, pgx.ErrNoRows) {
				fmt.Println("No user found with that ID")
				return
			}
			log.Fatalf("QueryRow failed: %v\n", err)
		}

		res := post
		if err := json.NewEncoder(w).Encode(res); err != nil {
			http.Error(w, err.Error(), http.StatusInternalServerError)
		}
	})

	log.Println("Server listening on http://localhost:3001")
	log.Fatal(http.ListenAndServe("0.0.0.0:3001", r))
}
