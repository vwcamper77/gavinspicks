import test from 'node:test';
import assert from 'node:assert/strict';
import {
  HSTS_HEADER_VALUE,
  PERMISSIONS_POLICY_HEADER_VALUE,
  contentSecurityPolicy,
  securityHeaders,
} from '../lib/security-headers.ts';

void test('production security headers include the required browser protections', () => {
  const headers = Object.fromEntries(securityHeaders(false).map(({key, value}) => [key, value]));
  assert.equal(headers['Strict-Transport-Security'], 'max-age=63072000; includeSubDomains; preload');
  assert.equal(headers['Strict-Transport-Security'], HSTS_HEADER_VALUE);
  assert.equal(headers['X-Content-Type-Options'], 'nosniff');
  assert.equal(headers['X-Frame-Options'], 'DENY');
  assert.equal(headers['Referrer-Policy'], 'strict-origin-when-cross-origin');
  assert.equal(headers['Permissions-Policy'], PERMISSIONS_POLICY_HEADER_VALUE);
  assert.match(headers['Permissions-Policy'], /camera=\(\)/);
  assert.match(headers['Permissions-Policy'], /microphone=\(\)/);
  assert.match(headers['Permissions-Policy'], /geolocation=\(\)/);
  assert.equal(headers['Content-Security-Policy'], contentSecurityPolicy(false));
});

void test('production CSP matches site loads and blocks framing', () => {
  const csp = contentSecurityPolicy(false);
  assert.match(csp, /default-src 'self'/);
  assert.match(csp, /script-src 'self' 'unsafe-inline'/);
  assert.doesNotMatch(csp, /unsafe-eval/);
  assert.match(csp, /style-src 'self' 'unsafe-inline'/);
  assert.match(csp, /img-src 'self' blob: data: https:/);
  assert.match(csp, /font-src 'self'/);
  assert.match(csp, /connect-src 'self'/);
  assert.match(csp, /object-src 'none'/);
  assert.match(csp, /base-uri 'self'/);
  assert.match(csp, /form-action 'self'/);
  assert.match(csp, /frame-ancestors 'none'/);
  assert.match(csp, /upgrade-insecure-requests/);
  assert.doesNotMatch(csp, /Access-Control-Allow-Origin/);
});

void test('development CSP allows eval for React refresh', () => {
  assert.match(contentSecurityPolicy(true), /script-src 'self' 'unsafe-inline' 'unsafe-eval'/);
});
