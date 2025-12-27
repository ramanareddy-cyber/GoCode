// Requires a custom k6 build with xk6-browser: https://github.com/grafana/xk6-browser
// Build: xk6 build --with github.com/grafana/xk6-browser
// Run the produced binary (not the standard k6) to execute this script.

import { chromium } from 'k6/x/browser';
import { check } from 'k6';

export const options = {
  vus: 1,
  duration: '30s',
};

export default function () {
  const browser = chromium.launch({ headless: true });
  const context = browser.newContext();
  const page = context.newPage();

  page.goto(__ENV.TARGET_URL || 'https://example.com');

  const title = page.title();
  check(title, { 'title contains Example': (t) => t && t.includes('Example') });

  // Example interaction: click first link if present
  const link = page.querySelector('a');
  if (link) {
    link.click();
    // wait for navigation
    page.waitForLoadState('load');
    const newTitle = page.title();
    check(newTitle, { 'navigated': (t) => !!t });
  }

  page.close();
  context.close();
  browser.close();
}
