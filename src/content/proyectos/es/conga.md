---
route: "conga"
title: "CONGA — Generador de Configuración"
description: "Herramienta CLI ligera para generar de forma interactiva archivos de configuración de infraestructura: configuraciones de proxy inverso Nginx, archivos Docker Compose y configuraciones de pares WireGuard. Publicada en Snap, Homebrew y Copr."
pubDate: "2026-03-22"
heroImage: "conga"
githubRepo: "https://github.com/PC0staS/conga"
tags: ['Go', 'CLI']
---

# CONGA

Herramienta CLI ligera para generar archivos de configuración de infraestructura mediante preguntas interactivas. Pensada para desarrolladores y administradores de sistemas que necesitan producir configuraciones de Nginx, Docker Compose o WireGuard rápidamente sin escribirlas a mano.

**Código:** [GitHub](https://github.com/PC0staS/conga)

## Qué hace

CONGA ofrece generadores interactivos para tres tipos habituales de configuración de infraestructura. En lugar de copiar y modificar plantillas, el usuario responde una serie de preguntas y obtiene un archivo de configuración listo para usar.

Para Nginx genera `default.conf` con soporte para rutas estáticas, proxy inverso, HTTPS (vía mkcert) y proxy WebSocket. Para Docker Compose define servicios, puertos, volúmenes y variables de entorno. Para WireGuard gestiona la generación de claves y la configuración de pares de servidor y cliente. La herramienta se distribuye como binarios precompilados y está disponible en Snap, Homebrew y Copr.

## Tech stack

- **Lenguaje:** Go 1.21
- **Librerías:** promptui, readline (interacción TTY)
- **Distribución:** Snap, Homebrew (tap), Fedora Copr, binarios precompilados

## Características clave

- Generadores interactivos para configuraciones de Nginx, Docker Compose y WireGuard
- Soporte HTTPS/SSL con integración de mkcert para desarrollo local
- Binarios multiplataforma (Linux x86_64/arm64, macOS Intel/Apple Silicon)
- Disponible en los gestores de paquetes Snap, Homebrew y Copr
