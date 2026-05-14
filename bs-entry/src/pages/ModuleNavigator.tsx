import React, { Suspense, useState } from "react";
import { Route } from "../shared/types";

interface NavigatorWrapperProps {
  children: React.ReactNode;
}

const RemoteDebouncedListApp = React.lazy(
  () => import("debouncedList/DebouncedListApp")
);

const EmptyModule = React.lazy(() => import("emptyModule/EmptyModule"));
const ObjectsModel = React.lazy(() => import("objectsModel/ObjectsModel"));

export const ModuleNavigator = () => {
  const routes: Route[] = [
    { key: "DebouncedListApp", module: <RemoteDebouncedListApp /> },
    { key: "ObjectsModel", module: <ObjectsModel /> },
    { key: "EmptyModule", module: <EmptyModule /> }
  ];

  const [route, setRoute] = useState<React.ReactNode | null>(null);

  return (
    <div style={{ display: "flex" }}>
      <NavigatorWraper>
        <ul>
          {routes.map(({ key, module }) => (
            <li key={key} onClick={() => setRoute(module)}>
              {key}
            </li>
          ))}
        </ul>
      </NavigatorWraper>
      <div style={{ overflowX: "auto", height: "calc(100vh - 72px)" }}>
        {route ? (
          <Suspense fallback={<div>Loading...</div>}>{route}</Suspense>
        ) : (
          <>Start page</>
        )}
      </div>
    </div>
  );
};
const NavigatorWraper: React.FC<NavigatorWrapperProps> = ({ children }) => {
  const wrapperStyle: React.CSSProperties = {
    width: "200px",
    height: "calc(100vh - 72px)",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)"
  };

  return <div style={wrapperStyle}>{children}</div>;
};
