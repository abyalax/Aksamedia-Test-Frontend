import type { QueryKey } from "@/common/const/querykey.ts";
import { RouterProvider } from "react-router-dom";
import { createRoot } from "react-dom/client";
import { router } from "./routes.tsx";
import { StrictMode } from "react";
import "./index.css";
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "@/lib/reactquery/index.ts";

declare module "@tanstack/react-query" {
  interface Register {
    mutationMeta: {
      invalidateQueries: QueryKey[];
    };
  }
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      <ReactQueryDevtools position="bottom" />
    </QueryClientProvider>
  </StrictMode>
);
