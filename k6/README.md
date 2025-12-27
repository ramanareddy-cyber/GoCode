# k6 examples for Playwright-like flows

This folder contains two example k6 scripts and instructions to run them from VS Code.

Files:
- `basic_test.js` — simple HTTP load test using core k6 (no browser automation).
- `browser_test.js` — example using `xk6-browser` to run browser-style flows (requires custom k6 build).

Prerequisites
- Install k6: https://k6.io/docs/getting-started/installation/
- For browser automation: install `xk6` and build k6 with `xk6-browser`:

```bash
# install xk6 (Go required)
go install github.com/k6io/xk6/cmd/xk6@latest
# build a custom k6 binary with browser extension
xk6 build --with github.com/grafana/xk6-browser
# this produces a k6 binary in the current folder you can run
./k6 run browser_test.js
```

Running the basic HTTP test

```bash
# from C:\GoCode\k6
k6 run basic_test.js
# or set a target URL
TARGET_URL=https://your-app.local k6 run basic_test.js
# on Windows PowerShell
$env:TARGET_URL='https://your-app.local'; k6 run basic_test.js
```

Running the browser test (xk6-built binary)

```bash
# after building xk6 with xk6-browser
# from the folder where custom k6 binary exists
./k6 run browser_test.js
# pass TARGET_URL if needed
TARGET_URL=https://your-app.local ./k6 run browser_test.js
```

VS Code tips
- Install "k6" extension or use the built-in terminal to run commands.
- Use the VS Code `launch.json` to add a compound task that runs k6 commands.
- Keep load tests separate from functional Playwright tests — use k6 for performance, Playwright for functional/browser automation.

Notes
- `xk6-browser` is experimental; browser tests in k6 are resource-heavy. For large-scale load, prefer HTTP-level scenarios.
- You cannot directly execute Playwright test files inside k6; instead, either:
  - Recreate the important HTTP flows in k6, or
  - Run Playwright functional tests separately and use k6 for load testing the same endpoints.
