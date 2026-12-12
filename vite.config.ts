import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// Dev-only: serve Netlify functions (e.g. /.netlify/functions/substack) under plain `vite`,
// so the Tech Diary section works locally without `netlify dev`.
const netlifyFunctionsDev = (): Plugin => ({
  name: "netlify-functions-dev",
  apply: "serve",
  configureServer(server) {
    server.middlewares.use("/.netlify/functions", async (req, res) => {
      try {
        const url = new URL(req.url ?? "/", "http://localhost");
        const name = url.pathname.replace(/^\/+/, "").split("/")[0];
        if (!/^[\w-]+$/.test(name)) {
          res.statusCode = 404;
          return res.end("Not found");
        }
        const mod = await server.ssrLoadModule(
          path.resolve(__dirname, `netlify/functions/${name}.js`)
        );
        const result = await mod.handler({
          httpMethod: req.method,
          path: url.pathname,
          headers: req.headers,
          queryStringParameters: Object.fromEntries(url.searchParams),
        });
        res.statusCode = result?.statusCode ?? 200;
        for (const [k, v] of Object.entries(result?.headers ?? {})) {
          res.setHeader(k, String(v));
        }
        res.end(result?.body ?? "");
      } catch (err) {
        res.statusCode = 500;
        res.end(String(err));
      }
    });
  },
});

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    netlifyFunctionsDev(),
    mode === "development" && componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
