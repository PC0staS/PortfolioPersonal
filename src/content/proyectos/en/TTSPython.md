---
route: "tts-python"
title: "TTS Python — Announcer for Betting Shops"
description: "Offline text-to-speech system based on Piper TTS running on an ARM64 Jetson Nano. Designed to announce prizes in betting shops, it speaks any text with Spanish voices, inserts sound effects via markers, and associates custom sounds with prize amounts. Includes background ambient sound with automatic ducking, phrase caching by hash, and a REST API documented with FastAPI."
pubDate: "2026-03-15"
heroImage: "ttspython"
githubRepo: "https://github.com/PC0staS/TTSPython"
tags: ['Python', 'FastAPI', 'Docker']
---

# TTS Python

Offline text-to-speech (TTS) system that turns text into spoken audio using **Piper TTS** on a **Jetson Nano (ARM64)**. It exposes a REST API with **FastAPI** behind **nginx** with SSL, specifically designed to announce prizes and messages in betting shops and gaming halls. Fully self-contained in Docker containers with no dependency on cloud services.

## What it does

The system receives HTTP requests with Spanish text and returns or plays spoken audio directly on the USB sound device connected to the Jetson Nano. It uses three Piper voices: `davefx` (Spain Spanish, medium quality), `sharvard` (Spain Spanish, medium quality) and `daniela` (Argentine, high quality), all downloaded as ONNX models.

The `/tts/play/` endpoint is the core for the betting use case: it accepts sound markers in brackets (`[fanfarria.wav]`) that interleave with the spoken text, and automatically detects numeric amounts with an associated prize to play the corresponding sound effect just before saying the number. All audio is assembled into a single WAV and played with one `aplay`, eliminating gaps between segments.

It includes a background ambient sound system (music, rain, etc.) with **ducking**: when an announcement plays, the background volume drops automatically with a crossfade and is restored when it finishes, with no audible silences. The mix is done in memory with pydub+ffmpeg to work around ALSA's limitation without dmix.

## Prize system

The `POST /premios/` endpoint lets you associate a sound with a numeric amount (e.g. `1000 → jackpot.wav`). When `/tts/play/` finds that number in the text, it plays the prize sound immediately before saying the amount. The configuration persists on disk and is reloaded on startup.

## Tech stack

- **Client:** Adealoxica
- **Language:** Python 3.10
- **API:** FastAPI + uvicorn (1 worker)
- **TTS Engine:** Piper TTS (ARM64 binary, offline, no GPU)
- **Voice models:** DaveFX (es_ES), Sharvard (es_ES), Daniela (es_AR) — ONNX from HuggingFace
- **Audio:** pydub + ffmpeg (mixing, ducking, format conversion), aplay (ALSA playback)
- **Web server:** nginx with SSL (own certificates)
- **Infrastructure:** Docker Compose (2 services: app + nginx), Jetson Nano ARM64
- **Audio hardware:** USB PnP Sound Device (`plughw:2,0`) + PulseAudio

## Key features

- **Offline TTS** — Piper runs locally on ARM64, with no network latency or cloud API dependency
- **Sound markers** — inserts effects (`[aplausos.wav]`, `[campana.wav]`) anywhere in the text, detected and mixed automatically
- **Prize system** — associates sounds with amounts (100, 500, 1000€...) and plays them automatically when announcing those numbers
- **Background sound with ducking** — continuous music/ambient loop that lowers automatically while speaking and restores with a crossfade, with no gaps or silences
- **SHA-256 hash cache** — each phrase is cached individually and so are full texts, avoiding regenerating Piper (which takes 5-30s per phrase on ARM64)
- **Sound uploads** — endpoint to upload audio files in any format (WAV, MP3, OGG, FLAC), auto-converted to WAV and persisted in a Docker volume
- **In-memory mixing** — builds the full WAV with pydub before touching ALSA, avoiding the exclusive-device problem (`plughw:2,0` without dmix)
- **Warmup tone** — inaudible 800ms tone at the start of each playback to wake the USB DAC and avoid losing the first milliseconds
- **nginx + SSL** — the whole API exposed over HTTPS with certificates, 300s timeouts for long generations and `client_max_body_size` of 50MB for audio uploads
- **3 Spanish voices** — DaveFX and Sharvard (Spain) + Daniela (Argentina), selectable according to the desired tone
