---
route: 'auth-core'
title: 'auth-core — Librería de Autenticación en Rust'
description: 'Librería reutilizable de autenticación para axum y PostgreSQL: JWT de acceso, refresh tokens rotativos con detección de robo, Argon2id, verificación de email, recuperación de contraseña y OAuth (GitHub y Google) con PKCE. Todas las tablas viven en el esquema auth y la lógica queda en un solo sitio para importarla desde varios servicios.'
heroImage: 'auth-core'
pubDate: '2026-12-16'
githubRepo: 'https://github.com/PC0staS/auth-core'
tags: ['Rust', 'Axum', 'PostgreSQL', 'OAuth']
---

# auth-core

Librería reutilizable de autenticación para [axum](https://github.com/tokio-rs/axum) + PostgreSQL. Mantiene toda la lógica de autenticación en un único lugar para que varios servicios puedan importarla. Es una **librería** (`lib.rs`), no un binario.

**Código:** [GitHub](https://github.com/PC0staS/auth-core)

## Qué hace

auth-core expone un `Router<AppState>` con todos los endpoints de autenticación y un pool de PostgreSQL, de modo que cualquier aplicación axum puede integrar el sistema de usuarios sin reimplementarlo. Deliberadamente no envía emails (se implementa el trait `Mailer`), no decide qué usuarios crear en logins OAuth (se implementa `UserProvisioner`), no entiende de planes o facturación y no mete datos de negocio en los JWT (solo `sub`, `exp`, `iat`).

El registro no abre sesión: la sesión se crea con `login` y se renueva con `refresh`. El login responde igual para «email desconocido» y «contraseña incorrecta», evitando enumeración de usuarios, y `forgot-password` devuelve siempre `204`.

## Cómo funciona

- **Access token:** JWT HS256 (15 min por defecto) enviado como `Authorization: Bearer`. Solo se valida por firma: no se guarda en base de datos ni es revocable.
- **Refresh token:** valor opaco de 32 bytes almacenado como `sha256(token)` y enviado en una cookie `HttpOnly; SameSite=Lax; Secure` (configurable). Cada refresh rota el token y crea uno nuevo en la misma `family_id`; reutilizar uno ya rotado revoca la familia entera (tratado como robo) y devuelve `401`.
- **Contraseñas:** hash Argon2id (~64 MB por hash).
- **Extractor `AuthUser`:** cualquier handler axum puede exigir un token válido declarándolo como argumento; también implementa `OptionalFromRequestParts`, permitiendo rutas públicas que muestran datos extra al propietario. Con `REQUIRE_VERIFIED_EMAIL=true` rechaza cuentas sin verificar.
- **OAuth (GitHub y Google):** flujo Authorization Code con PKCE (S256). El `state` se ata al navegador mediante cookie, se consume una sola vez y la provisión del usuario local queda en manos del `UserProvisioner`.
- **Rate limiting:** un único `tower_governor` protege `register`, `login`, `forgot-password`, `resend-verification` y `oauth/{provider}` (4 req/s sostenido, ráfaga de 5), devolviendo `429` con `Retry-After`.
- **Esquema `auth`:** todas las tablas (usuarios, refresh tokens, resets, verificaciones, cuentas OAuth, estados OAuth e iconos) viven en su propio esquema con migraciones embebidas, para no colisionar con el `public` de la aplicación.

## Tech stack

- **Lenguaje:** Rust 2024 (`auth-core` 1.0.0)
- **Framework:** axum 0.8, axum-extra (cookies), tower_governor (rate limiting)
- **Base de datos:** PostgreSQL con sqlx 0.9 (migraciones embebidas, runtime Tokio + TLS rustls)
- **Criptografía:** argon2 0.6, jsonwebtoken 12 (HS256), sha2 0.11, oauth2 5 (PKCE), rand 0.10
- **Otros:** serde, thiserror, time, tracing, uuid

## Características clave

- Registro, login, logout, refresh con rotación y detección de reutilización de tokens
- Verificación de email, reenvío de verificación y recuperación de contraseña sin enumeración de usuarios
- Perfil: consulta, actualización parcial, borrado y gestión de icono (PNG/JPEG/GIF/WebP hasta 256 KB, detectado por magic bytes)
- Extractor `AuthUser` y variante opcional para proteger handlers o sub-routers completos
- OAuth con GitHub y Google usando PKCE y binding de `state` contra CSRF de login
- Migraciones embebidas en el esquema `auth` con tabla propia de iconos separada de la de usuarios
- Rate limiting por IP en los endpoints sensibles y errores consistentes mapeados a códigos HTTP (`WWW-Authenticate: Bearer` en los `401`)
