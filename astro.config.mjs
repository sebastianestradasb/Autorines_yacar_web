import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://autorinesyacar.com",
  // Páginas como /nosotros.html para que Cloudflare las sirva en /nosotros sin redirigir a /nosotros/
  build: { format: "file" },
  trailingSlash: "never",
});
