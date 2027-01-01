export const HSTS_HEADER_VALUE = 'max-age=63072000; includeSubDomains; preload';

export const PERMISSIONS_POLICY_HEADER_VALUE = [
  'accelerometer=()',
  'camera=()',
  'geolocation=()',
  'gyroscope=()',
  'magnetometer=()',
  'microphone=()',
  'payment=()',
  'usb=()',
].join(', ');

export function contentSecurityPolicy(isDev = process.env.NODE_ENV === 'development'): string {
  // Next.js App Router injects inline bootstrap scripts. Without a per-request nonce
  // those scripts need 'unsafe-inline'. Seller photographs can fall back to the
  // original https URL when the image proxy is blocked, and the owner review queue
  // loads candidate photos from seller hosts, so img-src allows https:.
  const scriptSrc = ["'self'", "'unsafe-inline'", ...(isDev ? ["'unsafe-eval'"] : [])].join(' ');
  return [
    "default-src 'self'",
    `script-src ${scriptSrc}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' blob: data: https:",
    "font-src 'self'",
    "connect-src 'self'",
    "media-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-src 'none'",
    "frame-ancestors 'none'",
    "worker-src 'self'",
    "manifest-src 'self'",
    'upgrade-insecure-requests',
  ].join('; ');
}

export function securityHeaders(isDev = process.env.NODE_ENV === 'development') {
  return [
    {key: 'Strict-Transport-Security', value: HSTS_HEADER_VALUE},
    {key: 'X-Content-Type-Options', value: 'nosniff'},
    {key: 'X-Frame-Options', value: 'DENY'},
    {key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin'},
    {key: 'Permissions-Policy', value: PERMISSIONS_POLICY_HEADER_VALUE},
    {key: 'Content-Security-Policy', value: contentSecurityPolicy(isDev)},
  ];
}
