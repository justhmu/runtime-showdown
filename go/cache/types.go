package main

import (
	"time"
)

type Entity struct {
	ID   int    `json:"id"`
}

type PostPreview struct {
	Entity
	UserID int `json:"userId"`
	Date time.Time `json:"date"`
	Title string `json:"title"`
}

type Post struct {
	PostPreview
	Body string `json:"body"`
}

type Response struct {
	Message string `json:"message"`
}
