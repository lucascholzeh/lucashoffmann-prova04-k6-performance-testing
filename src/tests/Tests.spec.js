import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/latest/dist/bundle.js';
import { textSummary } from 'https://jslib.k6.io/k6-summary/0.0.1/index.js';
import http from 'k6/http';
import { check, sleep } from 'k6';

const endpoint = 'http://127.0.0.1:8080/post';
const payload = JSON.stringify({ scenario: 'satc-performance-test' });
const params = {
  headers: { 'Content-Type': 'application/json' },
  redirects: 0,
  responseCallback: http.expectedStatuses(200)
};

export const options = {
  thresholds: {
    http_req_duration: ['p(90)<6800'],
    http_req_failed: ['rate<0.25']
  },
  scenarios: {
    httpbingo: {
      executor: 'ramping-vus',
      startVUs: 7,
      gracefulRampDown: '0s',
      gracefulStop: '0s',
      stages: [
        { duration: '90s', target: 92 },
        { duration: '60s', target: 92 },
        { duration: '60s', target: 0 }
      ]
    }
  }
};

export function handleSummary(data) {
  return {
    './src/output/index.html': htmlReport(data),
    stdout: textSummary(data, { indent: ' ', enableColors: true })
  };
}

export default function () {
  const response = http.post(endpoint, payload, params);
  check(response, {
    'POST HTTPBingo - HTTP 200': res => res.status === 200
  });
  sleep(10);
}
