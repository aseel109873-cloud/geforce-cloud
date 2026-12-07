# GeForce Cloud

A lightweight, responsive, bilingual (Arabic/English) front-end launcher for the official NVIDIA GeForce NOW service.

## Files
- `index.html` — page structure and content
- `style.css` — responsive styling
- `script.js` — language toggle, game filtering, local preferences, and official launch links

## Run
Open `index.html` in a modern browser, or publish the folder to any static hosting provider.

## Important limitation
This project is an independent front-end launcher. It does not embed NVIDIA's cloud stream, authenticate NVIDIA accounts, select NVIDIA data centers, or remotely change stream quality/FPS. The launch buttons open `https://play.geforcenow.com/`. The quality, FPS, server, and data-saver controls are saved locally as preferences only. Actual availability and settings are controlled by NVIDIA, your region, membership, device, and network.

The game tiles are illustrative discovery shortcuts to GeForce NOW, not guarantees that each title is currently available in every region.
