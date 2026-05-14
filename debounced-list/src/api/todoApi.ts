import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { Todo } from "../shared/type";

const todoBaseURL = "https://jsonplaceholder.typicode.com/";

export const todoApi = createApi({
  reducerPath: "todoApi",
  baseQuery: fetchBaseQuery({
    baseUrl: todoBaseURL
  }),
  endpoints: (builder) => ({
    getTodos: builder.query<Todo[], void>({
      query: () => "todos"
    })
  })
});

export const { useGetTodosQuery } = todoApi;
