import { execSync } from "node:child_process"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import { VitePWA } from "vite-plugin-pwa"

function buildLabel(): string {
  const sha = process.env.GITHUB_SHA
  let hash = "dev"
  if (sha && sha.length >= 7) hash = sha.slice(0, 7)
  else {
    try {
      hash = execSync("git rev-parse --short=7 HEAD", { encoding: "utf8" }).trim()
    } catch {
      hash = "dev"
    }
  }
  const time = new Date().toISOString().slice(0, 16).replace("T", " ")
  return `${hash} · ${time}Z`
}

export default defineConfig({
  base: "/finnish-app/",
  define: {
    __BUILD_LABEL__: JSON.stringify(buildLabel()),
  },
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      injectRegister: null,
      includeAssets: ["favicon.svg", "apple-touch-icon.png"],
      manifest: {
        name: "Финская грамматика",
        short_name: "Грамматика",
        description: "Карманный справочник финской грамматики для начинающих. Учебный язык и разговорный.",
        lang: "ru",
        dir: "ltr",
        display: "standalone",
        start_url: "/finnish-app/",
        scope: "/finnish-app/",
        theme_color: "#1d4e89",
        background_color: "#f4f0e6",
        icons: [
          { src: "pwa-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
          { src: "pwa-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
          { src: "pwa-maskable-192.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
          { src: "pwa-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
        ],
      },
      workbox: {
        skipWaiting: true,
        clientsClaim: true,
        cleanupOutdatedCaches: true,
        // index.html is network-first so an update is not stuck behind a precached page.
        globPatterns: ["**/*.{js,css,svg,png,ico,webmanifest}"],
        navigateFallback: undefined,
        runtimeCaching: [
          {
            urlPattern: ({ request }) => request.mode === "navigate",
            handler: "NetworkFirst",
            options: {
              cacheName: "html-network-first",
              networkTimeoutSeconds: 3,
            },
          },
        ],
      },
    }),
  ],
})
