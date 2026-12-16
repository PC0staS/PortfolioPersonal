---
route: "dopple"
title: "Dopple — Duplicate Detector"
description: "Desktop app for Linux that finds duplicate files by discarding candidates in three passes (size, partial hash and full hash with BLAKE3) and stores the results in SQLite. Pure Rust core and Tauri + React frontend."
pubDate: "2026-10-18"
heroImage: "dopple"
githubRepo: "https://github.com/PC0staS/dopple"
tags: ['Rust', 'Tauri', 'React', 'SQLite']
---

# Dopple

Duplicate file detector for Linux. It walks a folder, groups files by size, confirms candidates with **BLAKE3** hashes and saves the result in **SQLite** to inspect later.

**Code:** [GitHub](https://github.com/PC0staS/dopple)

## What it does

Dopple walks a folder and finds which files are exact copies of each other, showing the duplicate groups so you can decide what to keep. Comparing every file against all others would be unfeasible, so the pipeline discards candidates in three passes, from cheapest to most expensive.

Only groups with more than one copy are stored in the database, so the result is persisted in SQLite and can be queried later without repeating the scan.

## How it works

Progressive discarding is the key to performance:

1. **Walk** — groups by **size**. A file with a unique size cannot be a duplicate of anything, so it is discarded without opening it.
2. **Partial hash** — for those sharing a size, hashes 3 blocks of 64 KB (start, middle and end). Discards almost all of them without reading the whole file.
3. **Full hash** — only for those still tied. These are real duplicates by now.

## Tech stack

- **Core:** Rust 2024 (`dopple-core`), BLAKE3, rayon, rusqlite, walkdir
- **Desktop app:** Tauri 2 (Rust)
- **Frontend:** React 19, Vite, TailwindCSS 4
- **Database:** SQLite
- **Packaging:** AppImage, .deb, .rpm
- **Platform:** Linux (WebKitGTK 4.1 + GTK 3)

## Key features

- **Three discard passes** — size → partial hash (3 blocks of 64 KB) → full hash, minimizing disk reads
- **BLAKE3 hashing** — fast and secure to confirm real duplicates
- **SQLite persistence** — duplicate groups are stored and queried without rescanning
- **Decoupled core** — `dopple-core` knows nothing about Tauri or the UI; it receives a progress *callback* and the app decides what to do with it
- **Non-UTF-8 filename support** — the core uses `std::os::unix` to read paths as bytes and deduplicates by inode
- **Install without sudo** — `make install` copies the binary to `~/.local`, and a portable AppImage is available as an alternative
