---
route: "galicia-localiza"
title: "Galicia Localiza — Enterprise Fleet Manager"
description: "Professional fleet management system for Adealoxica. Receives real-time GPS data from Ruptela devices over a binary TCP protocol, processes it with a Go backend, and displays it on an interactive map with React and Leaflet. Includes geofences with push notifications (FCM), automatic trip detection, WebSockets for live tracking, and a partitioned SQL Server database for high telemetry volume."
pubDate: "2026-06-01"
heroImage: "ruptela"
githubRepo: "https://github.com/PC0staS/ruptela-analizador"
tags: ['Go', 'React', 'SQL Server']
---

# Galicia Localiza

Fleet management platform developed for **Adealoxica** that receives, processes and displays real-time GPS data from **Ruptela** devices installed in vehicles. Go backend with its own TCP server that decodes the Ruptela binary protocol, React frontend with an interactive Leaflet map, and a partitioned SQL Server database to handle large volumes of telemetry.

## What it does

The system receives continuous TCP connections from Ruptela GPS devices through port 9016. A custom-written binary parser extracts coordinates, speed, altitude, angle, satellites and timestamp from each proprietary protocol packet. Data is validated (HDOP filtering and authorized IMEI), converted from raw units to real values, and inserted in batches of 100 records into a table partitioned by month.

The system detects the vehicle's ignition state in real time through IO element 409 of the Ruptela protocol. When the engine turns on or off, an immediate push notification (FCM) is sent to the car's topic and the state is updated in the database. This information is also used to speed up trip-end detection: if the engine is off, the grace period to close a trip is reduced from 15 to 3 minutes.

The backend automatically detects the start of a new trip when a vehicle has gone more than 15 minutes without sending data (or 3 minutes if the engine is off), creating a trip record and associating all subsequent movements. It includes an optimization to avoid flooding the database with duplicate positions when the vehicle is parked (speed 0).

The frontend shows an interactive map with each vehicle's last known position and active geofences overlaid as polygons, allows querying historical tracks by date range, replaying temporal snapshots of the whole fleet, and receiving real-time updates. It includes an admin panel with tabs for devices, geofences and logs, a notification panel with alert history, and global statistics.

Every received GPS point is evaluated against the geofences assigned to the vehicle using the ray casting algorithm. If an entry or exit is detected, the event is recorded in the database and, if the alert configuration allows it (alert type, per-car entry/exit preferences, day-of-week and time-range filters), a push notification is fired via Firebase Cloud Messaging to the device topic. Administrators can manage geofences from a dedicated panel with a visual polygon editor on the map and vehicle assignment.

## Tech stack

- **Backend:** Go 1.25, Gin (HTTP), GORM (ORM)
- **Database:** SQL Server with monthly partitioning (RANGE RIGHT on DATETIME2)
- **GPS protocol:** Ruptela Command 68 binary decoder (TCP), including parsing of IO elements (ignition)
- **Frontend:** React 19, Vite, Leaflet + react-leaflet, TailwindCSS 4
- **Real time:** Polling
- **Authentication:** Company proprietary method
- **Push notifications:** Firebase Cloud Messaging (FCM) — per-car topics, Android/iOS notifications with channels and sound
- **In-app notifications:** react-toastify + history panel with localStorage
- **Infrastructure:** Docker Compose, connection to external corporate SQL Server

## Key features

- **Own TCP server** — receives and decodes the Ruptela binary protocol with no third-party dependencies
- **Live tracking** — positions updated on the map every time a device sends data, broadcast via WebSocket
- **Engine ignition detection** — real-time reading of IO element 409 of the Ruptela protocol, with instant FCM push notifications on start/stop (separate topics `e{idCoche}` and `a{idCoche}`), and `Encendido` state update in the database
- **Automatic trip detection** — new trip when gap > 15 min between movements (reduced to 3 min if the engine is off), with database record and per-vehicle statistics update
- **Stop optimization** — duplicate positions with speed 0 are not persisted, preventing the database from flooding while the vehicle is parked
- **Partitioned database** — `tblCocheMov` table partitioned by month with automatic maintenance of future partitions every 24h
- **Temporal snapshot** — queries the state of the whole fleet at a specific timestamp in the past
- **Historical tracks** — visualization of complete routes with date-range filtering and statistics (average, max, min speed, distance)
- **In-memory Device Manager** — cache of authorized devices with `sync.RWMutex`, avoiding DB queries for every incoming packet
- **Complete REST API** — 15+ documented endpoints: statistics, devices, movements, map, tracks, snapshots
- **Early IMEI filter** — the TCP server rejects connections from unauthorized devices before parsing the full packet
- **Geofences** — polygons loaded from Adealoxica's corporate API, with per-car assignment, day-of-week and time-range filters, and entry/exit detection via ray casting
- **Push notifications (FCM)** — real-time alerts on entering/leaving a geofence and at trip end, sent via Firebase Cloud Messaging to per-device topics, with data payload (car ID, geofence, coordinates) and Android notification channels
- **Notification panel** — complete history of geofence and trip-end alerts in the frontend, grouped by date, persisted in localStorage with permissions configurable per event type and car
- **Multi-level cache** — stats (30s TTL) and snapshots (5s TTL) cached in memory with automatic cleanup
- **Optimized connection pool** — max 25 connections to SQL Server with automatic recycling every 5 minutes
