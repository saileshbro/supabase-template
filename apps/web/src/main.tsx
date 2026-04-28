import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { httpBatchLink } from "@trpc/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { trpc } from "@/utils/api";
import { Layout } from "@/components/layout/layout";
import { ThemeProvider } from "@/theme/theme-provider";
import Home from "@/routes/home";
import Login from "@/routes/login";
import Signup from "@/routes/signup";
import Todos from "@/routes/todos";
import Contact from "@/routes/contact";
import Privacy from "@/routes/privacy";
import Terms from "@/routes/terms";
import { env } from "@workspace/env/web";
import "./index.css";

const queryClient = new QueryClient();
const trpcClient = trpc.createClient({
  links: [
    httpBatchLink({
      url: `${env.VITE_SUPABASE_URL}/functions/v1/api/trpc`,
      headers: () => ({
        Authorization: `Bearer ${env.VITE_SUPABASE_ANON_KEY}`,
      }),
    }),
  ],
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <trpc.Provider client={trpcClient} queryClient={queryClient}>
        <QueryClientProvider client={queryClient}>
          <BrowserRouter>
            <Layout>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/todos" element={<Todos />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Layout>
          </BrowserRouter>
        </QueryClientProvider>
      </trpc.Provider>
    </ThemeProvider>
  </StrictMode>,
);
