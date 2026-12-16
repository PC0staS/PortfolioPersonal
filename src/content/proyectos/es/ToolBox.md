---
route: "toolbox"
title: "ToolBox"
description: "Aplicación web full-stack que ofrece herramientas de procesamiento de imágenes, manipulación de PDF, generación de códigos QR, descarga de vídeos, codificación de texto y generación de hashes. Construida con Astro, GO y seguridad de nivel empresarial."
pubDate: "2026-04-23"
heroImage: "toolbox"
githubRepo: "https://github.com/PC0staS"
demoLink: "https://toolbox.pablocostas.dev"
tags: ['Astro', 'Go', 'React', 'TailwindCSS', 'TypeScript']
---

# ToolBox

Aplicación web full-stack que reúne una suite de herramientas de productividad y utilidades para procesamiento de imágenes, manipulación de archivos, codificación/decodificación y descarga de contenido multimedia. Construida con foco en seguridad, rendimiento y experiencia de usuario.

**Demo:** [toolbox.pablocostas.dev](https://toolbox.pablocostas.dev) | **Código:** [GitHub](https://github.com/PC0staS)

## Qué hace

ToolBox ofrece un conjunto de herramientas basadas en navegador para tareas habituales de procesamiento de archivos sin instalar software de escritorio. Los usuarios pueden comprimir, convertir, desenfocar y redimensionar imágenes; unir PDFs; generar códigos QR; descargar vídeos de YouTube; y codificar/decodificar texto en varios formatos. Los usuarios autenticados acceden a funciones premium como descargas de vídeo en 4K.

El backend implementa medidas de seguridad como tokens firmados con HMAC, prevención de SSRF, protección contra path traversal, límites de tasa y endurecimiento frente a inyección de comandos. Una cola de trabajos basada en Redis gestiona el procesamiento asíncrono con streaming de progreso en tiempo real al cliente.

## Tech stack

- **Frontend:** Astro 5, React, TypeScript, TailwindCSS
- **Backend:** GO, Gin
- **Autenticación:** Clerk
- **Infraestructura:** Docker, Nginx, Cloudflare Tunnel, Ansible
- **Seguridad:** límites de tasa con SlowAPI, tokens HMAC-SHA256, saneamiento de entradas

## Características clave

- Compresión, conversión, desenfoque y redimensionado de imágenes con previsualización en tiempo real
- Unión de PDFs, generación de códigos QR y descarga de vídeos de YouTube
- Codificación/decodificación de texto (Base64, Hex, URL) y generación de hashes (MD5, SHA-256)
- Autenticación segura con control de acceso por roles para funciones premium
- Cola de trabajos asíncrona con streaming de progreso vía WebSocket
- Límites de tasa, endurecimiento de CORS y protección frente a DoS
