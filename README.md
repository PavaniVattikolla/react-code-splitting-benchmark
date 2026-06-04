# React Code Splitting Benchmark

This repository implements a React benchmark app for four code splitting strategies.

## Available scripts

- `npm run dev` - start the Vite development server
- `npm run build:nosplit` - build the monolithic bundle
- `npm run build:routes` - build route-based splitting
- `npm run build:components` - build component-based splitting with a lazy modal
- `npm run build:libsplit` - build vendor library splitting using manualChunks
- `npm run preview` - preview the last built version with Vite
- `npm run test:e2e` - run Playwright end-to-end tests for component lazy-loading validation
- `npm run start:docker` - build and start the Docker Compose app

## Docker

The repository includes:

- `Dockerfile` - multi-stage build producing a production Nginx image
- `docker-compose.yml` - starts the app on port `8080`

### Local verification

Run:

```bash
npm install
npm run build:libsplit
docker compose up -d --build
```

Then verify the app response:

```bash
curl http://localhost:8080
```

The service is configured with a `healthcheck` that validates the HTML response.

## Playwright E2E Tests

End-to-end tests validate component-level lazy loading and code splitting.

Run tests:

```bash
npm run test:e2e
```

Tests include:
- Dashboard page load with navigation
- Modal lazy-loading verification
- Chart.js dependency bundling validation

### Test Details

The component-split test verifies:
1. Initial page load with button and navigation visible
2. Button click triggers `useTransition` hook
3. QuickReportModal chunk is lazily loaded from disk
4. Modal renders with Chart.js doughnut chart

## Report and screenshots

- `results/report.md` - benchmark comparison table
- `results/screenshots/` - placeholder network waterfall screenshots
