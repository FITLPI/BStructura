import { ChangeEvent, useMemo, useState } from "react";
import { useGetTodosQuery } from "../api/todoApi";
import { ErrorHandler } from "../components/ErrorHandler";
import { LoadHandler } from "../components/LoadHandler";
import { useDebounce } from "../shared/hooks/useDebounce";

export const SearchPanel = () => {
  const { data, error, isLoading } = useGetTodosQuery();
  const [text, setText] = useState<string>("");

  const inputHandler = (event: ChangeEvent<HTMLInputElement>) => {
    setText(event.target.value);
  };

  const filter = useDebounce(text, 500).trim().toLowerCase();

  const filteredList = useMemo(() => {
    if (!filter) {
      return data ?? [];
    }
    return (
      data?.filter(({ title }) => title.toLowerCase().includes(filter)) ?? []
    );
  }, [data, filter]);

  return (
    <>
      <LoadHandler isLoading={isLoading}>
        <ErrorHandler error={error}>
          <input
            value={text}
            style={{ margin: "25px" }}
            placeholder="Поиск ..."
            onChange={inputHandler}
          />
          <ul>
            {filteredList.map((todo) => {
              return (
                <li key={todo.id}>
                  {todo.title} - {todo.completed ? "Completed" : "Pending"}
                </li>
              );
            })}
          </ul>
        </ErrorHandler>
      </LoadHandler>
    </>
  );
};
