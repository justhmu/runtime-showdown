package main

import (
	"io"
	"net/http"
)
func main() {
  http.HandleFunc("/", helloWorld)
  http.ListenAndServe(":3001", nil)
}
func helloWorld(w http.ResponseWriter, r *http.Request) {
  io.WriteString(w, "Hello World")
}
