package repository

import (
	"database/sql"
	"log"

	_ "github.com/lib/pq"
)

func NewPostgresDB() (*sql.DB, error ){
	connStr := "host=localhost port=5432 user=postgres password=123456 dbname=ObjectsModel sslmode=disable"

	db, err := sql.Open("postgres", connStr)

	if err != nil {
		return nil, err
	}

	if err := db.Ping(); err != nil {
		return nil, err
	}

	log.Println("Подключено к PostgreSQL")
    return db, nil
}