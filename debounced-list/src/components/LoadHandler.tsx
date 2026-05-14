import React from "react";

interface LoadHandlerProps {
  children: React.ReactNode;
  isLoading: boolean;
}

export const LoadHandler: React.FC<LoadHandlerProps> = ({
  isLoading,
  children
}) => {
  return <>{isLoading ? <h1>Загрузка ...</h1> : <>{children}</>}</>;
};
