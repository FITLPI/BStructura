import { SerializedError } from "@reduxjs/toolkit";
import { FetchBaseQueryError } from "@reduxjs/toolkit/query";
import React from "react";

interface ErrorHandlerProps {
  children: React.ReactNode;
  error: FetchBaseQueryError | SerializedError | undefined;
}
export const ErrorHandler: React.FC<ErrorHandlerProps> = ({
  error,
  children
}) => {
  console.log(error);
  return error ? <h1>Ошибка: {error?.toString()}</h1> : <>{children}</>;
};
