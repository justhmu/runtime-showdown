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
)

type Posts struct {
	DB *pgxpool.Pool
}

func (a *Posts) postContextFromDb(r *http.Request, postID int) (*http.Request, error) {
	query := `SELECT id, user_id, date, title, body FROM posts WHERE id=$1;`
	ctx := r.Context();
	post := new (Post)

	err := a.DB.QueryRow(ctx, query, postID).Scan(&post.ID, &post.UserID, &post.Date, &post.Title, &post.Body)
	if err != nil {
	  return nil, fmt.Errorf("No post with ID: %d", postID)
	}

	return r.WithContext(context.WithValue(ctx, "post", post)), nil;
}

func (a *Posts) PostContext(next http.Handler) http.Handler {
  return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
    postID, err := strconv.Atoi(chi.URLParam(r, "postID"))
    if err != nil {
    	HTTPErrorWithStatusText(w, 422)
     	return
    }

    rDb, err := a.postContextFromDb(r, postID)
    if (err == nil) {
   		next.ServeHTTP(w, rDb)
     	return
    }

    HTTPErrorWithStatusText(w, http.StatusNotFound)
  })
}

func (a *Posts) getPost(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")

	ctx := r.Context()

	post, ok := ctx.Value("post").(*Post)

	if !ok {
		HTTPErrorWithStatusText(w, http.StatusInternalServerError)
		return;
	}

	OKEncodeJSON(w, post)
}

const latestPostsCacheKey = "posts-latest"

func (a *Posts) getLatestPostsFromDb(w http.ResponseWriter, r *http.Request) {
	ctx := r.Context();
	query := "SELECT id, user_id, date, title FROM posts ORDER BY date DESC LIMIT 10"
	rows, err := a.DB.Query(ctx, query)

	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return;
	}

	posts, err := pgx.CollectRows(rows, pgx.RowToStructByName[PostPreview])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return;
	}

	bytes, err := json.Marshal(posts)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return;
	}

	OKBytesJSON(w, bytes)
}

func (a *Posts) getLatestPosts(w http.ResponseWriter, r *http.Request) {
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
