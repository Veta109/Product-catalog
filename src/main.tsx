import { createRoot } from 'react-dom/client';
import "../src/assets/scss/main.scss";
import "../src/assets/scss/mixin.scss";
import { RouterProvider } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { router } from "./routes";

const client = new QueryClient();

createRoot(document.getElementById('root')!).render(
  <>
    <QueryClientProvider client={client}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  </>
);
