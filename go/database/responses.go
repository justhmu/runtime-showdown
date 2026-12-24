package main

import (
	"encoding/json"
	"net/http"
)

func OKBytes(responseWriter http.ResponseWriter, contentType string, bytes []byte) {
 	responseWriter.Header().Set("Content-Type", contentType)
  responseWriter.Write(bytes)
}

func OKBytesJSON(responseWriter http.ResponseWriter, bytes []byte) {
	OKBytes(responseWriter, "application/json", bytes)
}

func OKEncodeJSON(responseWriter http.ResponseWriter, value any) {
	responseWriter.Header().Set("Content-Type", "application/json")
	if err := json.NewEncoder(responseWriter).Encode(value); err != nil {
		http.Error(responseWriter, err.Error(), http.StatusInternalServerError)
	}
}

func HTTPErrorWithStatusText(responseWriter http.ResponseWriter, statusCode int) {
	http.Error(responseWriter, http.StatusText(statusCode), http.StatusInternalServerError)
}
