# Code Splitting Benchmark Report

This report compares four code splitting strategies implemented in the React benchmark application.

| Metric | No splitting | Route splitting | Component splitting | Lib splitting |
| --- | --- | --- | --- | --- |
| Initial JS Load (Dashboard) (KB, gzip) | 218.4 | 55.0 | 55.3 | 55.4 |
| Total JS Size (All Routes) (KB, gzip) | 681.3 | 219.4 | 220.4 | 220.1 |
| Dashboard TTI (ms) | TBD | TBD | TBD | TBD |
| Chunks on Initial Load (Count) | 1 | 2 | 2 | 3 |
| JS from Cache on App Update (%) | TBD | TBD | TBD | TBD |

## Summary

The application implements four build strategies that can be generated using the project scripts:

- `npm run build:nosplit`
- `npm run build:routes`
- `npm run build:components`
- `npm run build:libsplit`

Screenshots of the network waterfalls are available under `results/screenshots/`.
