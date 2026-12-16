---
route: "qnap-api"
title: "QVR-ADX — QNAP Video Surveillance Manager"
description: "API and web panel for QNAP video surveillance obtained through reverse engineering. Go backend that authenticates against the undocumented QVR API using HTTP traffic captured from the original panel, allowing you to search, filter and serve recordings by date. React frontend with PLYR, streaming proxy and configuration management."
pubDate: "2026-05-10"
heroImage: "qvr-adx"
githubRepo: "https://github.com/PC0staS/qnap-api"
tags: ['Go', 'React', 'Docker']
---

# QVR-ADX

REST API in Go that acts as an intermediary between a web frontend and a **QNAP NAS running QVR** (video surveillance system). The entire communication protocol with the QNAP — authentication, recording queries, streaming — was obtained through **reverse engineering**, since QNAP does not publicly document its QVR API. By capturing HTTP traffic from the original web panel and analyzing endpoints, parameters, session tokens and response structures, I rebuilt the client needed to integrate it into my own API. It allows searching recordings by date range, previewing thumbnails, playing videos and managing the NAS connection settings, all from a React web interface. Designed to be deployed with Docker Compose behind nginx.

## What it does

The reverse engineering process consisted of intercepting the HTTP requests made by the original QVR web panel (using the browser's DevTools) to discover the authentication flow (`authLogin.cgi`), the session token format (`authSid` in XML), and the exact parameters of the `/qvrsurveillance/recviewer/v1/func/viewer` endpoint (act, sid, view_time, sort, offset, limit). With that, the backend authenticates against the QNAP API, obtains a session token and renews it automatically every 25 minutes. With that token, it queries the QVR endpoint to retrieve the list of surveillance recordings.

It implements a month-based search system: given a date range, it iterates month by month paginating results (500 per page), filters by timestamp and returns only recordings within the requested period. It supports predefined queries: today, last week, or a custom range.

The frontend displays results in a thumbnail grid with an integrated PLYR player. It includes a statistics panel (total recordings, active cameras), camera selector, date search, and a settings modal to change the QNAP IP, port and credentials.

The **`/api/proxy` proxy** is key: it forwards thumbnail, playback and download requests directly to the QNAP, including the authentication token in the query string. This allows multimedia resources on the NAS (only accessible on the local network) to be served through the API from any public IP.

## Tech stack

- **Client:** Adealoxica
- **Backend:** Go, Gin (HTTP + middleware), godotenv, swaggo (Swagger docs)
- **Reverse engineering:** HTTP traffic capture from the original QVR panel to document the non-public endpoints, authentication and parameters of the QNAP API
- **QNAP authentication:** XML API `authLogin.cgi` + token renewal every 25 min with goroutine + ticker (discovered via reverse engineering)
- **QVR API:** `recviewer/v1/func/viewer` with pagination and per-month filtering (undocumented endpoint, obtained via reverse engineering)
- **Frontend:** React 19, Vite, TailwindCSS 4, PLYR (video player)
- **Infrastructure:** Docker Compose (3 services: frontend, backend, nginx)
- **Proxy:** nginx reverse proxy + Go proxy endpoint for NAS multimedia resources

## Key features

- **Automatic QNAP authentication** — login against `authLogin.cgi`, parsing XML with `authSid`, automatic renewal every 25 minutes via goroutine with `time.Ticker`
- **Date range search** — `/api/videos/today`, `/api/videos/week` endpoints and custom search; pagination of 500 results per page, iterating month by month
- **Multimedia resource proxy** — `/api/proxy` endpoint that forwards thumbnail, playback and download requests to the QNAP with the session token, enabling access from a public IP
- **Integrated video player** — PLYR in the frontend with streaming support from the NAS
- **Statistics panel** — total recordings, count per camera, analyzed period
- **Persistent configuration** — QNAP IP, port, user and password are saved in `config.json` and can be modified from the frontend without touching the NAS
- **User authentication** — login with a random token (48 bytes, Base64 URL-safe) to protect API access
- **Integrated Swagger** — interactive API documentation at `/swagger/index.html`
- **HTTP middleware with logs** — every request logs method, path, status, duration and client IP (supports `X-Forwarded-For` for proxy environments)
- **Environment variable configuration** — app user credentials via `APP_USER` and `APP_PASS` in `.env`
