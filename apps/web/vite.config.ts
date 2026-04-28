import babel from "@rolldown/plugin-babel";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite-plus";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";
import autoprefixer from "autoprefixer";
import tailwindcss from "@tailwindcss/vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
const reactRoot = path.dirname(require.resolve("react/package.json"));
const reactDomRoot = path.dirname(require.resolve("react-dom/package.json"));

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, __dirname, "");
  const siteUrl = (env.VITE_SITE_URL ?? "http://localhost:5173").replace(/\/$/, "");

  return {
    css: {
      postcss: {
        plugins: [autoprefixer()],
      },
    },
    plugins: [
      react(),
      babel({ presets: [reactCompilerPreset()] }),
      tailwindcss(),
      {
        name: "inject-site-url",
        transformIndexHtml(html: string) {
          return html.replaceAll("__SITE_URL__", siteUrl);
        },
      },
    ],
    resolve: {
      dedupe: ["react", "react-dom"],
      alias: {
        "@": path.resolve(__dirname, "./src"),
        react: reactRoot,
        "react-dom": reactDomRoot,
      },
    },
    server: {
      port: 5173,
      proxy: {
        "/trpc": {
          target: "http://localhost:3000",
          changeOrigin: true,
        },
      },
    },
  };
});
