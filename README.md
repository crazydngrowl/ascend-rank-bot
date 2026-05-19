# ASCEND Rank Bot

Discord-Bot mit RP-System, Daily-Streak, Voice-XP, Leaderboard und Inactivity-Abzug.

## Setup

1. Node.js installieren
2. MongoDB-Datenbank erstellen
3. `.env.example` zu `.env` kopieren
4. Token, Client-ID, Server-ID und MongoDB-URI eintragen
5. Pakete installieren:

```bash
npm install
```

6. Slash Commands registrieren:

```bash
npm run deploy
```

7. Bot starten:

```bash
npm start
```

## Discord Developer Portal

Aktiviere beim Bot:
- Server Members Intent
- Message Content Intent
- Presence Intent optional

## Commands

- `/rank`
- `/daily`
- `/leaderboard`

## Anpassbare Werte

In `.env`:

- `RP_PER_MESSAGE`
- `RP_PER_DAILY`
- `RP_PER_VOICE_MINUTE`
- `INACTIVITY_PENALTY`
- `INACTIVITY_DAYS`
