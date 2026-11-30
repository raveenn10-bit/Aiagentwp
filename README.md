# Apex AI — Personal Voice Assistant

Premium installable PWA prototype by Harsh Apex Digital Solutions. Supports real microphone recording/playback, browser and OpenAI speech-to-text, Sinhala/English mixed commands, voice preview, contact CRUD, camera/photo attachments, GPS, reminders, scheduling UI, history, private PIN access, and confirmation-first WhatsApp delivery.

## Run

```bash
npm install
cp .env.example .env.local
npm run dev
```

Set both `APEX_ACCESS_PIN` and a long random `SESSION_SECRET`; the app refuses sign-in if either is missing.

## Integration status

- Without credentials, the app is explicitly in test mode and never claims WhatsApp delivery.
- OpenAI: set `OPENAI_API_KEY` for cloud transcription and command parsing.
- Groq free tier (recommended): set `GROQ_API_KEY` to enable Whisper Large V3 Turbo transcription and AI command understanding without changing the client.
- ElevenLabs: set API key plus male/female voice IDs for multilingual synthetic audio. Device speech synthesis is the fallback.
- Meta WhatsApp: set phone number ID and permanent access token. Text and location use the official Cloud API. Photo/audio upload delivery is intentionally not claimed until R2 and Meta media-upload credentials are configured.
- Cloudflare: `cloudflare-worker/schema.sql` and binding template define D1/R2 persistence and scheduled processing for the production phase.

## PWA testing

Open the HTTPS URL in Chrome Android or Safari iPhone, allow microphone/camera/location, then use Add to Home Screen / Install App.
