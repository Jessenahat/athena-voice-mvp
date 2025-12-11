# Athena Voice MVP (Google Text-to-Speech)

This is a small demo project that shows an MVP for integrating text-to-voice
into Athena using Google Cloud Text-to-Speech (a "Chirp-style" capability).

## Features

- Simple web UI to:
  - Type a question to Athena
  - Get a basic text response
  - Choose a voice (EN female, EN male, PT-BR)
  - Play the response as audio

- Backend (Node + Express) that:
  - Exposes `/api/athena/answer` to simulate Athena's text response
  - Exposes `/api/athena/tts` to call Google Cloud Text-to-Speech and return MP3 audio

## Prerequisites

- Node.js installed
- A Google Cloud project with the **Text-to-Speech API** enabled
(✅ STEP 1 — Create or Log Into Your Google Cloud Account

Go to:
👉 https://console.cloud.google.com/

Log in with your Google account.

✅ STEP 2 — Create a New Project

On the top-left, click the project dropdown.

Click NEW PROJECT.

Give it a name (e.g., athena-voice-mvp).

Click CREATE.

Your project is now created.

✅ STEP 3 — Select Your Project

Top-left corner → Select Project → choose the one you just created.

You MUST be inside this project before enabling APIs.

✅ STEP 4 — Enable the Text-to-Speech API

In the left menu, go to APIs & Services → Library.

Search for Text-to-Speech API.

Click it.

Click ENABLE.

This activates the TTS service for your project.

✅ STEP 5 — Create a Service Account (authentication)

Left menu → IAM & Admin → Service Accounts

Click CREATE SERVICE ACCOUNT

Name it (e.g., athena-tts-service)

Click CREATE AND CONTINUE

Role:

Choose Project → Editor
(for MVP this is fine; later you can restrict permissions)

Click Continue, then Done.

✅ STEP 6 — Generate a JSON Key (this is important!)

Click the service account you just created.

Go to the Keys tab.

Click Add Key → Create New Key.

Choose JSON.

Click Create.

This downloads a .json file → KEEP IT SAFE
You will use it to authenticate the backend.

✅ STEP 7 — Set the Authentication Environment Variable

Find the absolute path of your downloaded JSON file.)
- A service account JSON key with permissions for Text-to-Speech

Set the environment variable before running:

```bash
export GOOGLE_APPLICATION_CREDENTIALS="/absolute/path/to/your-service-account-key.json"
```

## Install and Run

```bash
cd athena-voice-mvp
npm install
npm start
```

Then open your browser at:

- http://localhost:3001

## How it works

- The frontend (public/index.html) is served by Express.
- When you click **Ask**, it calls `/api/athena/answer` to get a simple text response.
- When you click **Play voice**, it calls `/api/athena/tts` with the answer text and selected voice.
- The backend calls Google Text-to-Speech and returns MP3 audio, which is then played in the browser.

This project is a minimal, demo-ready MVP and extend in the future.