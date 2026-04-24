import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  route("counter", "routes/counter.tsx"),
  index("routes/index.tsx"),
  route("home", "routes/home.tsx"),
  route("name-change", "routes/name-change.tsx"),
] satisfies RouteConfig;
