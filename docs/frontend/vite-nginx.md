## vite and nginx

Here is a short, easy-to-remember summary in English:

- vite – Dev server that runs your source code directly with hot reload (HMR) while you code.

- vite build – Compiles and bundles your app into static files (dist/), baking in VITE_* variables at build time. It exits when done; it is not a server.

- vite preview – Lightweight local server that serves the already-built dist/ folder so you can test the production build before deploying.

- nginx – Production web server and reverse proxy that serves dist/ to users while handling HTTPS, caching, security headers, and routing to your backend/microservice.

In short: vite for coding, vite build to package, vite preview to sanity-check locally, and nginx to serve in production.
