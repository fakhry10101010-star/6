const express = require("express");
const http = require("http");
const path = require("path");
const { ExpressPeerServer } = require("peer");

const app = express();
const server = http.createServer(app);

const PORT = Number(process.env.PORT || 3000);
const PUBLIC_DIR = path.join(__dirname, "public");

app.disable("x-powered-by");

app.get("/health", (_req, res) => {
  res.status(200).json({
    ok: true,
    service: "MIND CODE V30",
    time: new Date().toISOString()
  });
});

/*
 * Runtime configuration for the browser.
 * The game itself remains the V30 frontend; PeerJS now uses this server
 * for signaling instead of PeerJS Cloud.
 */
app.get("/config.js", (_req, res) => {
  const isHttps = process.env.FORCE_HTTPS === "1" ||
    process.env.NODE_ENV === "production";

  const turn = [];
  if (process.env.TURN_URL && process.env.TURN_USERNAME && process.env.TURN_CREDENTIAL) {
    turn.push({
      urls: process.env.TURN_URL.split(",").map(s => s.trim()),
      username: process.env.TURN_USERNAME,
      credential: process.env.TURN_CREDENTIAL
    });
  }

  const config = {
    peerHost: process.env.PEER_HOST || "",
    peerPort: process.env.PEER_PORT ? Number(process.env.PEER_PORT) : 0,
    peerPath: process.env.PEER_PATH || "/peerjs",
    peerSecure: isHttps,
    iceServers: [
      { urls: "stun:stun.l.google.com:19302" },
      ...turn
    ]
  };

  res.type("application/javascript").send(
    "window.GAME_CONFIG=" + JSON.stringify(config) + ";"
  );
});

/* Self-hosted PeerJS signaling server. */
const peerServer = ExpressPeerServer(server, {
  path: "/peerjs",
  proxied: true,
  allow_discovery: false,
  alive_timeout: 60000,
  expire_timeout: 10000
});

app.use("/peerjs", peerServer);
app.use(express.static(PUBLIC_DIR));

app.get("*", (_req, res) => {
  res.sendFile(path.join(PUBLIC_DIR, "index.html"));
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`MIND CODE V30 server listening on 0.0.0.0:${PORT}`);
  console.log(`Health: http://localhost:${PORT}/health`);
});
