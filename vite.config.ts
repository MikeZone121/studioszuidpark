import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

/**
 * Draait de Vercel-functies uit /api ook tijdens `npm run dev`,
 * zodat het contactformulier lokaal te testen is zonder de Vercel CLI.
 */
function devApi(): Plugin {
  return {
    name: "dev-api",
    apply: "serve",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = req.url?.split("?")[0];
        if (!url?.startsWith("/api/")) return next();

        const modulePath = `.${url}.ts`;

        try {
          const chunks: Buffer[] = [];
          for await (const chunk of req) chunks.push(chunk as Buffer);
          const raw = Buffer.concat(chunks).toString("utf8");

          // Vercel levert req.body al geparsed aan; dat bootsen we hier na.
          (req as unknown as { body: unknown }).body = raw
            ? req.headers["content-type"]?.includes("application/json")
              ? JSON.parse(raw)
              : raw
            : undefined;

          const mod = await server.ssrLoadModule(modulePath);
          const handler = mod.default as (req: unknown, res: unknown) => Promise<void>;

          // Minimale Vercel-achtige helpers op het Node-response object.
          const vercelRes = Object.assign(res, {
            status(code: number) {
              res.statusCode = code;
              return vercelRes;
            },
            json(payload: unknown) {
              res.setHeader("Content-Type", "application/json");
              res.end(JSON.stringify(payload));
              return vercelRes;
            },
          });

          await handler(req, vercelRes);
        } catch (error) {
          server.config.logger.error(`[dev-api] ${modulePath}: ${String(error)}`);
          res.statusCode = 500;
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify({ error: "dev-api-failed" }));
        }
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  // Server-side variabelen (zonder VITE_ prefix) beschikbaar maken in dev.
  Object.assign(process.env, loadEnv(mode, process.cwd(), ""));

  return {
    plugins: [react(), tailwindcss(), devApi()],
  };
});
