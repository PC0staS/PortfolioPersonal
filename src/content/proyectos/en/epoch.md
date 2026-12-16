---
route: "epoch"
title: "Epoch — Personal Web Archive"
description: "Desktop app that saves a copy of a page's HTML so you can consult it as it was, even if the original changes or disappears. Launches your Chromium browser via CDP, absolutizes relative URLs and stores each snapshot in SQLite. Pure Rust core and Tauri + React frontend."
pubDate: "2026-10-31"
heroImage: 'epoch'
githubRepo: "https://github.com/PC0staS/epoch"
tags: ['Rust', 'Tauri', 'React', 'SQLite']
---

# Epoch

Personal web archive: open a URL in your browser and save the HTML as it is at that moment. Each snapshot is stored in **SQLite** and can be reviewed later, even if the original page has changed or no longer exists.

**Code:** [GitHub](https://github.com/PC0staS/epoch)

## What it does

Epoch is not a screenshot or a full asset archiver: it saves the DOM at a specific instant and converts relative URLs into absolute ones so the content keeps pointing to the original resources. The result is rendered in an isolated iframe inside the app itself.

The interface is organized into three views: **Home** to paste a URL and capture it, **History** with the list of snapshots and a calendar view, and **Snapshot** to view the saved HTML.

## How it works

1. **Browser detection** — looks for a Chromium-based browser (Chromium, Chrome, Edge or Brave) on the `PATH` and checks that it starts.
2. **CDP capture** — launches it with `chromiumoxide`, waits one second for the page to settle (with a 60 s timeout) and extracts the resulting HTML.
3. **URL absolutization** — uses `lol_html` to rewrite `href` and `src` of links, images, stylesheets, scripts and iframes against the base URL.
4. **Persistence** — extracts the title, inserts the snapshot into `~/.epoch/epoch.sqlite` via `sqlx` and applies migrations when opening the database.
5. **Viewing** — serves the HTML in a `sandbox`ed iframe; origin access can optionally be granted when a site requires it.

## Tech stack

- **Core:** Rust 2024 (`epoch-core`), chromiumoxide, lol_html, sqlx, chrono, url, thiserror
- **Desktop app:** Tauri 2 (Rust)
- **Frontend:** React 19, Vite, TailwindCSS 4, react-big-calendar
- **Database:** SQLite at `~/.epoch/epoch.sqlite`
- **Packaging:** AppImage, .deb, .rpm, .dmg and .msi/.exe
- **Platforms:** Linux, macOS and Windows

## Key features

- **Real DOM capture** — uses the system browser to get the already-rendered HTML, not a simple HTTP request
- **Absolutized URLs** — links, images, CSS, scripts and iframes keep working when opening the snapshot out of context
- **Persistent history** — list of snapshots by URL and calendar view with one event per snapshot
- **Isolated viewer** — the HTML is shown in a `sandbox`ed iframe, with optional origin access for trusted sites
- **Decoupled core** — `epoch-core` knows nothing about Tauri: database, migrations and capture are pure, reusable Rust
- **Cross-platform** — native installers and `make install` without `sudo` into `~/.local`

## Known limitations

- Animations and interaction that depend on JavaScript do not work in the viewer: the DOM is saved at an instant, not the web app. Pure CSS animations do render.
- The snapshot depends on the original server for images and styles: URLs are absolutized, not downloaded. If the site goes down, the page will render without assets.
- Granting origin access to the iframe lets that HTML call the app's commands, so it should only be used with trusted sites.
