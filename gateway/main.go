package main

import (
	"context"
	"fmt"
	"log"
	"net/http"

	pb "gateway/proto"

	"github.com/go-chi/chi"
	"github.com/go-chi/cors"
	"google.golang.org/grpc"
)

func main() {
	conn, err := grpc.Dial("localhost:50051", grpc.WithInsecure())
	if err != nil {
		log.Printf("Ошибка подключения к gRPC: %v", err)
	}
	defer conn.Close()

	grpcClient := pb.NewObjectServiceClient(conn)

	r := chi.NewRouter()

	r.Use(cors.Handler(cors.Options{
        AllowedOrigins:   []string{
			"http://localhost:3000",      // локальный фронтенд
		}, 
        AllowedMethods:   []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
        AllowedHeaders:   []string{"*"},
        AllowCredentials: true,
    }))

	r.Use(func(h http.Handler) http.Handler {
		return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			h.ServeHTTP(w, r)
			log.Printf("%s %s", r.Method, r.URL.Path)
		})
	})

	r.Get("/health", func(w http.ResponseWriter, r *http.Request) {
		w.WriteHeader(http.StatusOK)
		w.Write([]byte(`{"status": "ok"}`))
	})

	r.Get("/api/objects", func(w http.ResponseWriter, r *http.Request) {
		resp, err := grpcClient.GetAllObjects(context.Background(), &pb.Empty{})
		if err != nil {
			log.Printf("gRPC ошибка: %v", err)
			http.Error(w, err.Error(), http.StatusInternalServerError)
			return
		}

		w.Header().Set("Content-Type", "application/json")
		w.Write([]byte(`{"objects": [`))
		for i, obj := range resp.Objects {
			if i > 0 {
				w.Write([]byte(`,`))
			}
			w.Write([]byte(fmt.Sprintf(`{"uuid":"%s","name":"%s"}`, obj.Uuid, obj.Name)))
		}
		w.Write([]byte(`]}`))
	})

	port := ":8080"
    fmt.Printf("Сервер запущен на порту %s\n", port)
	log.Fatal(http.ListenAndServe(port, r))

}