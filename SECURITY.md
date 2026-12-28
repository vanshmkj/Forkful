# Forkful Security Status

## Frontend protections

- User-facing forms validate required values, email, password complexity, phone, text length, quantities, OTP digits, and promo codes.
- Cart quantities are bounded to whole numbers from 1 through 99.
- React renders values as text; the project has no `dangerouslySetInnerHTML` usage.
- The API helper uses a public `VITE_API_BASE_URL`, sends cookie credentials, rejects unexpected response types, and supports a backend-provided `csrf-token` meta value.
- Authentication UI uses an in-memory demo state only and persists no password or token. It is not authentication security.
- Account/profile navigation is gated in memory so unauthenticated users see the login interface.

## Backend requirements

- Implement real login, registration, password reset, session restoration, logout, and invalid-session handling.
- Use backend-issued HttpOnly, Secure, SameSite cookies or an equally secure session mechanism. Do not store authentication tokens in browser storage.
- Authorize every account, cart, order, profile, upload, and checkout request on the backend.
- Implement CSRF protection for authenticated cookie-based state changes; configure the CSRF token/header or a suitable backend mechanism.
- Validate uploaded MIME types and extensions, size, storage location, malware, and authorization on the backend. A 5 MB client-side image limit is not a security boundary.
- Calculate prices, delivery fees, taxes, discounts, and order totals on the backend. The current UI calculations are presentation-only.
- Implement payment-provider tokenization or hosted checkout; never collect or store raw payment card data in this frontend.

## Production headers

Configure these on the production server or CDN, not in React:

- `Content-Security-Policy`: start from `default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; img-src 'self' data: https:; font-src 'self'; style-src 'self' 'unsafe-inline'; script-src 'self'`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `X-Frame-Options: DENY`
- `Permissions-Policy: geolocation=(), camera=(), microphone=()`

CSP and third-party integrations must be tested against the production host. Vite development-server behavior should not be treated as a production security boundary.
