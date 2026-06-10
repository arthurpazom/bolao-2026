const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = Number(process.env.PORT || 3000);
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, "data");
const DB_FILE = path.join(DATA_DIR, "bolao-db.json");
const ESPN_URL =
  process.env.RESULTS_URL ||
  "https://site.api.espn.com/apis/site/v2/sports/soccer/fifa.world/scoreboard?limit=200&dates=20260611-20260719";
const POLL_MS = Number(process.env.POLL_MS || 5 * 60 * 1000);

const rounds = ["Rodada 1", "Rodada 2", "Rodada 3", "32 avos", "Oitavas", "Quartas", "Semifinais", "3o lugar", "Final"];
const matches = loadScheduleFromBrowserFile();

const state = loadDb();

function loadScheduleFromBrowserFile() {
  const app = fs.readFileSync(path.join(__dirname, "app.js"), "utf8");
  const groupFixtures = extractArray(app, "groupFixtures");
  const round32Fixtures = extractArray(app, "round32Fixtures");
  const knockoutFixtures = extractArray(app, "knockoutFixtures");
  return [...groupFixtures, ...round32Fixtures, ...knockoutFixtures].map(([id, phase, round, date, group, home, away]) => ({
    id,
    phase,
    round,
    date,
    group,
    home,
    away,
  }));
}

function extractArray(source, name) {
  const start = source.indexOf(`const ${name} = [`);
  if (start < 0) throw new Error(`Schedule array not found: ${name}`);
  let cursor = source.indexOf("[", start);
  let depth = 0;
  for (let i = cursor; i < source.length; i += 1) {
    if (source[i] === "[") depth += 1;
    if (source[i] === "]") depth -= 1;
    if (depth === 0) {
      return Function(`"use strict"; return ${source.slice(cursor, i + 1)};`)();
    }
  }
  throw new Error(`Schedule array not closed: ${name}`);
}

function loadDb() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(DB_FILE)) {
    const initial = {
      activeRound: "Rodada 1",
      players: {},
      picks: {},
      submissions: {},
      results: {},
      provider: { lastSync: null, lastError: null, imported: 0 },
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2));
    return initial;
  }
  return JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
}

function saveDb() {
  fs.writeFileSync(DB_FILE, JSON.stringify(state, null, 2));
}

function send(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
  res.end(JSON.stringify(data));
}

function cleanName(name) {
  return String(name || "").trim().replace(/\s+/g, " ").slice(0, 32);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
      if (body.length > 1_000_000) req.destroy();
    });
    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (error) {
        reject(error);
      }
    });
  });
}

function isAdvanced(match) {
  return ["quarters", "semis", "third", "final"].includes(match.phase);
}

function resultOutcome(result) {
  if (!result || result.homeScore === "" || result.awayScore === "") return null;
  const home = Number(result.homeScore);
  const away = Number(result.awayScore);
  if (Number.isNaN(home) || Number.isNaN(away)) return null;
  if (home > away) return "home";
  if (away > home) return "away";
  return "draw";
}

function winnerOutcome(result) {
  return result?.winner || resultOutcome(result);
}

function scoreMatch(match, name) {
  const pick = state.picks[name]?.[match.id];
  const result = state.results[match.id];
  if (!pick || !result) return 0;
  if (!isAdvanced(match)) return pick.result === resultOutcome(result) ? 1 : 0;
  let points = 0;
  if (pick.winner && pick.winner === winnerOutcome(result)) points += 1;
  if (String(pick.homeScore) === String(result.homeScore) && String(pick.awayScore) === String(result.awayScore)) points += 2;
  return points;
}

function getPlayers() {
  return Object.keys(state.players || {}).sort((a, b) => a.localeCompare(b));
}

function ranking(round = "Todas") {
  const selected = round === "Todas" ? matches : matches.filter((match) => match.round === round);
  return getPlayers()
    .map((name) => ({
      name,
      points: selected.reduce((sum, match) => sum + scoreMatch(match, name), 0),
      submittedRounds: rounds.filter((roundName) => state.submissions[name]?.[roundName]).length,
    }))
    .sort((a, b) => b.points - a.points || a.name.localeCompare(b.name));
}

function roundComplete(round = state.activeRound) {
  const selected = matches.filter((match) => match.round === round);
  return selected.length > 0 && selected.every((match) => {
    const result = state.results[match.id];
    return Boolean(result) && result.homeScore !== "" && result.awayScore !== "" && result.homeScore != null && result.awayScore != null;
  });
}

function nextRoundName(round = state.activeRound) {
  const index = rounds.indexOf(round);
  return rounds[index + 1] || round;
}

function advanceRoundIfComplete() {
  if (!roundComplete(state.activeRound)) return false;
  const next = nextRoundName();
  if (next === state.activeRound) return false;
  state.activeRound = next;
  return true;
}

function publicState() {
  return {
    activeRound: state.activeRound,
    rounds,
    matches,
    results: state.results,
    submissions: state.submissions,
    players: getPlayers(),
    provider: state.provider,
    rankings: {
      round: ranking(state.activeRound),
      general: ranking("Todas"),
    },
    roundComplete: roundComplete(),
  };
}

function validateRoundPicks(name, round, picks) {
  if (round !== state.activeRound) return "Esta rodada nao esta aberta.";
  if (state.submissions[name]?.[round]) return "Voce ja enviou esta rodada.";
  const selected = matches.filter((match) => match.round === round);
  for (const match of selected) {
    const pick = picks?.[match.id];
    if (!pick) return `Falta palpite para ${match.home} x ${match.away}.`;
    if (isAdvanced(match)) {
      if (!pick.winner || pick.homeScore === "" || pick.awayScore === "") return `Falta vencedor ou placar em ${match.home} x ${match.away}.`;
    } else if (!["home", "draw", "away"].includes(pick.result)) {
      return `Palpite invalido em ${match.home} x ${match.away}.`;
    }
  }
  return null;
}

function normalize(value) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "");
}

const aliases = new Map([
  ["unitedstates", "usa"],
  ["us", "usa"],
  ["cotedivoire", "ivorycoast"],
  ["cotedivoire", "ivorycoast"],
  ["congodr", "drcongo"],
  ["democraticrepublicofcongo", "drcongo"],
  ["turkey", "turkiye"],
  ["bosniaherzegovina", "bosniaandherzegovina"],
  ["korearepublic", "southkorea"],
]);

function normalizedTeam(value) {
  const key = normalize(value);
  return aliases.get(key) || key;
}

function findMatchForEvent(home, away, dateText) {
  const homeKey = normalizedTeam(home);
  const awayKey = normalizedTeam(away);
  const teamMatch = matches.find((match) => {
    const mh = normalizedTeam(match.home);
    const ma = normalizedTeam(match.away);
    return (mh === homeKey && ma === awayKey) || (mh === awayKey && ma === homeKey);
  });
  if (teamMatch) return teamMatch;
  return null;
}

async function syncResults() {
  try {
    const response = await fetch(ESPN_URL);
    if (!response.ok) throw new Error(`ESPN HTTP ${response.status}`);
    const data = await response.json();
    let imported = 0;
    for (const event of data.events || []) {
      const competition = event.competitions?.[0];
      const competitors = competition?.competitors || [];
      if (competitors.length < 2) continue;
      const completed = competition.status?.type?.completed || event.status?.type?.completed;
      if (!completed) continue;
      const home = competitors.find((item) => item.homeAway === "home") || competitors[0];
      const away = competitors.find((item) => item.homeAway === "away") || competitors[1];
      const match = findMatchForEvent(home.team?.displayName || home.team?.name, away.team?.displayName || away.team?.name, event.date);
      if (!match) continue;
      const homeIsMatchHome = normalizedTeam(home.team?.displayName || home.team?.name) === normalizedTeam(match.home);
      const homeScore = homeIsMatchHome ? home.score : away.score;
      const awayScore = homeIsMatchHome ? away.score : home.score;
      state.results[match.id] = {
        homeScore: String(homeScore),
        awayScore: String(awayScore),
        source: "espn",
        providerEventId: event.id,
        updatedAt: new Date().toISOString(),
      };
      imported += 1;
    }
    state.provider = { lastSync: new Date().toISOString(), lastError: null, imported };
    advanceRoundIfComplete();
    saveDb();
    return state.provider;
  } catch (error) {
    state.provider = { ...(state.provider || {}), lastSync: new Date().toISOString(), lastError: error.message };
    saveDb();
    return state.provider;
  }
}

async function handleApi(req, res, pathname) {
  if (req.method === "GET" && pathname === "/api/bootstrap") return send(res, 200, publicState());

  if (req.method === "POST" && pathname === "/api/player") {
    const body = await readBody(req);
    const name = cleanName(body.name);
    if (!name) return send(res, 400, { error: "Nome obrigatorio." });
    state.players[name] = { name, joinedAt: state.players[name]?.joinedAt || new Date().toISOString() };
    state.picks[name] ||= {};
    state.submissions[name] ||= {};
    saveDb();
    return send(res, 200, { name, state: publicState() });
  }

  if (req.method === "POST" && pathname === "/api/picks/submit") {
    const body = await readBody(req);
    const name = cleanName(body.name);
    const round = String(body.round || "");
    if (!state.players[name]) return send(res, 400, { error: "Entre com seu nome antes de enviar." });
    const error = validateRoundPicks(name, round, body.picks);
    if (error) return send(res, 409, { error });
    state.picks[name] = { ...(state.picks[name] || {}), ...(body.picks || {}) };
    state.submissions[name][round] = new Date().toISOString();
    saveDb();
    return send(res, 200, publicState());
  }

  if (req.method === "GET" && pathname.startsWith("/api/player/")) {
    const name = cleanName(decodeURIComponent(pathname.replace("/api/player/", "")));
    return send(res, 200, {
      name,
      picks: state.picks[name] || {},
      submissions: state.submissions[name] || {},
    });
  }

  if (req.method === "POST" && pathname === "/api/admin/results") {
    const body = await readBody(req);
    for (const [matchId, result] of Object.entries(body.results || {})) {
      state.results[matchId] = { ...(state.results[matchId] || {}), ...result, source: "manual", updatedAt: new Date().toISOString() };
    }
    advanceRoundIfComplete();
    saveDb();
    return send(res, 200, publicState());
  }

  if (req.method === "POST" && pathname === "/api/admin/round") {
    const body = await readBody(req);
    if (!rounds.includes(body.activeRound)) return send(res, 400, { error: "Rodada invalida." });
    state.activeRound = body.activeRound;
    saveDb();
    return send(res, 200, publicState());
  }

  if (req.method === "POST" && pathname === "/api/admin/sync-results") {
    await syncResults();
    return send(res, 200, publicState());
  }

  return send(res, 404, { error: "API nao encontrada." });
}

function serveStatic(req, res, pathname) {
  const safePath = pathname === "/" ? "/index.html" : pathname;
  const filePath = path.normalize(path.join(__dirname, safePath));
  if (!filePath.startsWith(__dirname)) {
    res.writeHead(403);
    return res.end("Forbidden");
  }
  fs.readFile(filePath, (error, data) => {
    if (error) {
      res.writeHead(404);
      return res.end("Not found");
    }
    const ext = path.extname(filePath);
    const type = ext === ".html" ? "text/html" : ext === ".css" ? "text/css" : ext === ".js" ? "text/javascript" : "application/octet-stream";
    res.writeHead(200, { "Content-Type": `${type}; charset=utf-8`, "Cache-Control": "no-store" });
    res.end(data);
  });
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host}`);
    if (url.pathname.startsWith("/api/")) return await handleApi(req, res, url.pathname);
    return serveStatic(req, res, url.pathname);
  } catch (error) {
    return send(res, 500, { error: error.message });
  }
});

server.listen(PORT, () => {
  console.log(`Bolao 2026 online em http://localhost:${PORT}`);
  syncResults();
  setInterval(syncResults, POLL_MS);
});
