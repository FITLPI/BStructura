import { useEffect, useState } from "react";

export function useDebounce<T>(data: T, delay: number) {
  const [result, setResult] = useState(data);

  useEffect(() => {
    const timeOut = setTimeout(() => setResult(data), delay);

    return () => {
      clearTimeout(timeOut);
    };
  }, [data, delay]);

  return result;
}
