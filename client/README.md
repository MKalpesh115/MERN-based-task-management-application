# TaskFlow client

The React/Vite dashboard lives in `src/`. From the repository root, install client dependencies with `npm --prefix client install`, start the dev server with `npm run start:client`, or create a production bundle with `npm --prefix client run build`.

The client uses `VITE_API_URL` as its API base URL. Without it, requests use `/api`, which the Vite development server proxies to `http://localhost:5000`. See the [project README](../README.md) for setup, API, and database documentation.
