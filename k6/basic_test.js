import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '10s', target: 10 }, // ramp to 10 VUs
    { duration: '20s', target: 10 }, // stay at 10 VUs
    { duration: '10s', target: 0 },  // ramp down
  ],
  thresholds: {
    http_req_duration: ['p(95)<500'],
  },
};

export default function () {
  const url = __ENV.TARGET_URL || 'https://example.com';
  const res = http.get(url);

  check(res, {
    'status is 200': (r) => r.status === 200,
    'content is not empty': (r) => r.body && r.body.length > 0,
  });

  sleep(1);
}
