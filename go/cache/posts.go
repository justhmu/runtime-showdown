package main

import (
	"context"
	"encoding/json"
	"fmt"
	"net/http"
	"strconv"
	"time"

	"github.com/go-chi/chi/v5"
	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/redis/go-redis/v9"
)

type Posts struct {
	DB  *pgxpool.Pool
	DSS *redis.Client
}

func postCacheKey(postID int) string {
	return fmt.Sprintf("post-%d", postID)
}

func (a *Posts) postContextFromCache(r *http.Request, postID int) (*http.Request, error) {
	cacheKey := postCacheKey(postID)
	ctx := r.Context()
	cacheValue := a.DSS.Get(ctx, cacheKey)
	if cacheValue == nil {
		return nil, fmt.Errorf("Key not present in cache: %s", cacheKey)
	}

	bytes, err := cacheValue.Bytes()
	if err != nil {
		return nil, err
	}

	return r.WithContext(context.WithValue(ctx, "postBytes", bytes)), nil
}

func (a *Posts) postContextFromDb(r *http.Request, postID int) (*http.Request, error) {
	query := `SELECT id, user_id, date, title, body FROM posts WHERE id=$1;`
	ctx := r.Context()
	post := new(Post)

	err := a.DB.QueryRow(ctx, query, postID).Scan(&post.ID, &post.UserID, &post.Date, &post.Title, &post.Body)
	if err != nil {
		return nil, fmt.Errorf("No post with ID: %d", postID)
	}

	cacheKey := postCacheKey(postID)

	postBytes, err := json.Marshal(post)
	if err == nil {
		a.DSS.Set(ctx, cacheKey, postBytes, 60*time.Second)
	}

	return r.WithContext(context.WithValue(ctx, "postBytes", postBytes)), nil
}

func (a *Posts) PostContext(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		postID, err := strconv.Atoi(chi.URLParam(r, "postID"))
		if err != nil {
			HTTPErrorWithStatusText(w, 422)
			return
		}

		rCache, err := a.postContextFromCache(r, postID)
		if err == nil {
			next.ServeHTTP(w, rCache)
			return
		}

		rDb, err := a.postContextFromDb(r, postID)
		if err == nil {
			next.ServeHTTP(w, rDb)
			return
		}

		HTTPErrorWithStatusText(w, http.StatusNotFound)
	})
}

func (a *Posts) getPost(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")

	ctx := r.Context()

	postBytes, ok := ctx.Value("postBytes").([]byte)
	if !ok {
		HTTPErrorWithStatusText(w, http.StatusInternalServerError)
		return
	}

	OKBytesJSON(w, postBytes)
}

const latestPostsCacheKey = "posts-latest"

func (a *Posts) getLatestPostsFromCache(w http.ResponseWriter, r *http.Request) error {
	ctx := r.Context()
	cacheValue := a.DSS.Get(ctx, latestPostsCacheKey)
	if cacheValue == nil {
		return fmt.Errorf("Key not present in cache: %s", latestPostsCacheKey)
	}

	bytes, err := cacheValue.Bytes()
	if err != nil {
		return err
	}

	OKBytes(w, "application/json", bytes)
	return nil
}

func (a *Posts) getLatestPostsFromDb(w http.ResponseWriter, r *http.Request) {
	ctx := r.Context()
	query := "SELECT id, user_id, date, title FROM posts ORDER BY date DESC LIMIT 10"
	rows, err := a.DB.Query(ctx, query)

	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	posts, err := pgx.CollectRows(rows, pgx.RowToStructByName[PostPreview])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	bytes, err := json.Marshal(posts)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	a.DSS.Set(ctx, latestPostsCacheKey, bytes, time.Second)

	OKBytesJSON(w, bytes)
}

func (a *Posts) getLatestPosts(w http.ResponseWriter, r *http.Request) {
	err := a.getLatestPostsFromCache(w, r)
	if err == nil {
		return
	}

	a.getLatestPostsFromDb(w, r)
}

func (a *Posts) createPost(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")

	ctx := r.Context()
	query := `INSERT INTO posts (user_id, date, title, body) VALUES ($1, $2, $3, $4) RETURNING ID;`

	var entity Entity
	err := a.DB.QueryRow(ctx, query, 1, time.Now(), "Lorem ipsum", "Dolor sit amet").Scan(&entity.ID)

	if err != nil {
		HTTPErrorWithStatusText(w, http.StatusInternalServerError)
		return
	}

	OKEncodeJSON(w, entity)
}
