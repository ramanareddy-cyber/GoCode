//import http from 'k6/http';
import { test } from '@playwright/test';


export let options = {
  vus: 10,           // Virtual users
  duration: '30s',   // Test duration
};

export default function () {
  let res = http.get('https://httpbin.org/get');
  check(res, {
    'status is 200': (r) => r.status === 200,
    'response time < 500ms': (r) => r.timings.duration < 500,
  });
  sleep(1);
}