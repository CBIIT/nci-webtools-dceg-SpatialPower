import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import autoprefixer from "autoprefixer";

// The backend answers under api/ (see docker/httpd-spatial-power.conf for production).
const apiProxy = {
  "/api": { target: "http://localhost:8000" },
};

export default defineConfig({
  // Relative asset paths: the app is served from a sub-path (/spatial-power/).
  base: "./",
  plugins: [react()],
  css: {
    // Vite's own CSS minifier is off (see build.cssMinify). It would have added the vendor prefixes, so
    // autoprefixer adds them, for the browsers in the "browserslist" entry of package.json.
    postcss: { plugins: [autoprefixer()] },
    preprocessorOptions: {
      scss: {
        // Bootstrap 4 is written for the old Sass @import system; its deprecation notices are not ours to fix.
        quietDeps: true,
        silenceDeprecations: ["import", "global-builtin"],
        // With the minifier off, Sass writes its output compressed; plain .css files ship as written.
        style: "compressed",
      },
    },
  },
  // input-form.jsx imports the example .geojson file as a URL and fetches it.
  assetsInclude: ["**/*.geojson"],
  server: {
    port: 3000,
    proxy: apiProxy,
  },
  preview: {
    port: 3000,
    proxy: apiProxy,
  },
  build: {
    outDir: "build",
    // public/ already has an assets/ folder; keep the hashed bundles apart from it.
    assetsDir: "static",
    // The default CSS minifier drops Bootstrap's ".font-weight-bold { font-weight: 700 !important }" because
    // utils.scss declares the same selector again later, so bold text would render at 500. See the css block above.
    cssMinify: false,
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: "./src/setupTests.js",
    css: false,
  },
});
