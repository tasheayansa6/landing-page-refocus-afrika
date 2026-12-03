import { createBrowserRouter } from "react-router-dom";
import RouteErrorPage from "./components/layout/RouteErrorPage";

/**
 * File-based routing: every file in src/pages becomes a route.
 * - src/pages/index.jsx      -> /
 * - src/pages/register.jsx   -> /register
 * - src/pages/admin.jsx      -> /admin
 * - src/pages/404.jsx        -> catch-all
 */
const pageModules = import.meta.glob("./pages/*.jsx", { eager: true });

function toRoutePath(file) {
  const page = file.replace("./pages/", "").replace(/\.jsx$/, "");

  if (page === "index") return "/";
  if (page === "404") return "*";
  return `/${page}`;
}

const routes = Object.entries(pageModules)
  .map(([file, pageModule]) => ({
    path: toRoutePath(file),
    element: <pageModule.default />,
    errorElement: <RouteErrorPage />,
  }))
  .sort((first, second) => {
    if (first.path === "*") return 1;
    if (second.path === "*") return -1;
    return 0;
  });

export const router = createBrowserRouter(routes);
