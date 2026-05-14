package main

import (
	"context"
	"database/sql"
	"log"
	"net"
	"objects-model/repository"

	pb "objects-model/proto"

	"google.golang.org/grpc"
)

type myGrpcServer struct {
    pb.UnimplementedObjectServiceServer
    db *sql.DB  // храним подключение к базе
}

func (s *myGrpcServer) GetAllObjects(ctx context.Context, req *pb.Empty) (*pb.ObjectsList, error) {
    rows, err := s.db.Query(`SELECT uuid, name" FROM "Objects"`)
    if err != nil {
        return nil, err
    }
    defer rows.Close()

    var objects []*pb.Object
    for rows.Next() {
        var uuid, name string
        rows.Scan(&uuid, &name)
        objects = append(objects, &pb.Object{Uuid: uuid, Name: name})
    }

    return &pb.ObjectsList{Objects: objects}, nil
}

func main() {
	// Подключаемся к базе
    db, err := repository.NewPostgresDB()
    if err != nil {
        log.Fatalf("Ошибка подключения к БД: %v", err)
    }
    defer db.Close()

	grpcServer := &myGrpcServer{
        db: db,
    }
    
    lis, err := net.Listen("tcp", ":50051")


    s := grpc.NewServer()
    pb.RegisterObjectServiceServer(s, grpcServer)
    
    log.Println("gRPC сервер запущен на порту :50051")
    if err := s.Serve(lis); err != nil {
        log.Fatalf("Ошибка запуска сервера: %v", err)
    }


}