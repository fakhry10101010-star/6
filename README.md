# MIND CODE V30 — Server Edition

This project starts from **MIND CODE FINAL V30** and keeps the existing game UI/game logic.
The important networking change is that PeerJS signaling is now hosted by this Node.js
server instead of using the public PeerJS Cloud.

## What this gives you

- One public website URL for the game.
- Self-hosted PeerJS signaling.
- Automatic PeerJS reconnection behavior already present in V30.
- `/health` endpoint for hosting health checks.
- HTTPS-ready same-origin PeerJS path: `/peerjs`.
- Optional TURN configuration for difficult NAT/mobile networks.
- Railway-ready configuration and Dockerfile.

## Important limitation

PeerJS is WebRTC P2P: the signaling server helps peers discover and negotiate, but game
data/audio normally travel directly between players. PeerJS documentation recommends a
TURN relay for users behind symmetric NAT. For a larger multiplayer room, a central
server/SFU architecture is preferable.

## Run locally

1. Install Node.js 20+.
2. Open this folder in CMD/PowerShell.
3. Run:

   npm install
   npm start

4. Open:
   http://localhost:3000

## Deploy to Railway

Railway can deploy this repository directly from GitHub.

1. Push this folder to a GitHub repository.
2. In Railway: New Project -> Deploy from GitHub.
3. Select the repository.
4. Railway detects Node.js and uses `npm start`.
5. Generate a public domain.
6. Open the generated HTTPS URL.

The included `railway.toml` sets the start command and `/health` health check.

## TURN

For the most reliable WebRTC connectivity across restrictive mobile/NAT networks,
set:

TURN_URL
TURN_USERNAME
TURN_CREDENTIAL

You can put multiple TURN URLs in TURN_URL separated by commas.

Do not commit real TURN credentials to GitHub.

## Files

- public/index.html — V30 game
- server.js — Express + self-hosted PeerJS
- package.json — dependencies/start command
- railway.toml — Railway deployment config
- Dockerfile — Docker deployment
- .env.example — environment variables
