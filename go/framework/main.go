package main

import (
	"encoding/json"
	"log"
	"net/http"
	"time"

	"github.com/go-chi/chi/v5"
)

func main() {
	r := chi.NewRouter()

	r.Get("/post/latest", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json")

		posts := []PostPreview{
				{ID: 1, UserID: 1, Date: time.Now(), Title: "Lorem ipsum" },
				{ID: 1, UserID: 1, Date: time.Now(), Title: "Lorem ipsum" },
				{ID: 1, UserID: 1, Date: time.Now(), Title: "Lorem ipsum" },
				{ID: 1, UserID: 1, Date: time.Now(), Title: "Lorem ipsum" },
				{ID: 1, UserID: 1, Date: time.Now(), Title: "Lorem ipsum" },
				{ID: 1, UserID: 1, Date: time.Now(), Title: "Lorem ipsum" },
				{ID: 1, UserID: 1, Date: time.Now(), Title: "Lorem ipsum" },
				{ID: 1, UserID: 1, Date: time.Now(), Title: "Lorem ipsum" },
				{ID: 1, UserID: 1, Date: time.Now(), Title: "Lorem ipsum" },
				{ID: 1, UserID: 1, Date: time.Now(), Title: "Lorem ipsum" },
			}

		if err := json.NewEncoder(w).Encode(posts); err != nil {
			http.Error(w, err.Error(), http.StatusInternalServerError)
		}
	})

	r.Get("/post/create", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json")

		res := Entity{ ID: 1 }
		if err := json.NewEncoder(w).Encode(res); err != nil {
			http.Error(w, err.Error(), http.StatusInternalServerError)
		}
	})

	r.Get("/post/{id}", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json")

		res := Post{ ID: 1, UserID: 1, Date: time.Now(), Title: "Lorem ipsum", Body: "Dolor Sit Amet" }
		if err := json.NewEncoder(w).Encode(res); err != nil {
			http.Error(w, err.Error(), http.StatusInternalServerError)
		}
	})

	log.Println("Server listening on port 3001")
	log.Fatal(http.ListenAndServe(":3001", r))
}
