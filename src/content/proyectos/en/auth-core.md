---
route: 'auth-core'
title: 'auth-core — Authentication Library in Rust'
description: 'Reusable authentication library for axum and PostgreSQL: JWT access tokens, rotating refresh tokens with theft detection, Argon2id, email verification, password reset and OAuth (GitHub and Google) with PKCE. All tables live in the auth schema and the logic stays in one place to be imported by several services.'
heroImage: 'auth-core'
pubDate: '2026-12-16's
githubRepo: 'https://github.com/PC0staS/auth-core'
tags: ['Rust', 'Axum', 'PostgreSQL', 'OAuth']
---

# auth-core

A reusable authentication library for [axum](https://github.com/tokio-rs/axum) + PostgreSQL. It keeps all the auth logic in one place so several services can import it. It is a **library** (`lib.rs`), not a binary.

**Code:** [GitHub](https://github.com/PC0staS/auth-core)

## What it does

auth-core exposes a `Router<AppState>` with every authentication endpoint and a PostgreSQL pool, so any axum application can integrate the user system without rebuilding it. It deliberately does not send email (you implement the `Mailer` trait), does not decide which users to create on OAuth sign-ins (you implement `UserProvisioner`), knows nothing about plans or billing, and puts no business data in JWTs (only `sub`, `exp`, `iat`).

Registration issues no session: a session is created by `login` and renewed by `refresh`. Login responds identically for "unknown email" and "wrong password", avoiding user enumeration, and `forgot-password` always returns `204`.

## How it works

- **Access token:** HS256 JWT (15 min by default) sent as `Authorization: Bearer`. It is validated by signature only — not stored in the database and not revocable.
- **Refresh token:** opaque 32-byte value stored as `sha256(token)` and sent in an `HttpOnly; SameSite=Lax; Secure` cookie (configurable). Each refresh rotates the token and creates a new one in the same `family_id`; reusing an already-rotated token revokes the whole family (treated as theft) and returns `401`.
- **Passwords:** Argon2id hash (~64 MB per hash).
- **`AuthUser` extractor:** any axum handler can require a valid token just by declaring it as an argument; it also implements `OptionalFromRequestParts`, allowing public routes that show extra data to the owner. With `REQUIRE_VERIFIED_EMAIL=true` it rejects unverified accounts.
- **OAuth (GitHub and Google):** Authorization Code flow with PKCE (S256). The `state` is bound to the browser via cookie, consumed exactly once, and local user provisioning is left to the `UserProvisioner`.
- **Rate limiting:** a single `tower_governor` limiter guards `register`, `login`, `forgot-password`, `resend-verification` and `oauth/{provider}` (4 requests/second sustained, burst of 5), returning `429` with `Retry-After`.
- **`auth` schema:** all tables (users, refresh tokens, resets, verifications, OAuth accounts, OAuth states and icons) live in their own schema with embedded migrations, so they never collide with the app's `public` schema.

## Tech stack

- **Language:** Rust 2024 (`auth-core` 1.0.0)
- **Framework:** axum 0.8, axum-extra (cookies), tower_governor (rate limiting)
- **Database:** PostgreSQL with sqlx 0.9 (embedded migrations, Tokio runtime + rustls TLS)
- **Cryptography:** argon2 0.6, jsonwebtoken 12 (HS256), sha2 0.11, oauth2 5 (PKCE), rand 0.10
- **Other:** serde, thiserror, time, tracing, uuid

## Key features

- Registration, login, logout and refresh with token rotation and reuse detection
- Email verification, resend verification and password reset without user enumeration
- Profile: read, partial update, delete and icon management (PNG/JPEG/GIF/WebP up to 256 KB, detected by magic bytes)
- `AuthUser` extractor and optional variant to protect handlers or entire sub-routers
- OAuth with GitHub and Google using PKCE and `state` binding against login CSRF
- Embedded migrations in the `auth` schema with a dedicated icons table kept separate from users
- Per-IP rate limiting on sensitive endpoints and consistent errors mapped to HTTP status codes (`WWW-Authenticate: Bearer` on `401`)
