(function () {
  const STORAGE_KEY = "bolao-2026-v3";

  const rounds = [
    "Rodada 1",
    "Rodada 2",
    "Rodada 3",
    "32 avos",
    "Oitavas",
    "Quartas",
    "Semifinais",
    "3o lugar",
    "Final",
  ];

  const phaseLabels = {
    groups: "Primeira fase",
    round32: "32 avos",
    round16: "Oitavas",
    quarters: "Quartas",
    semis: "Semifinais",
    third: "3o lugar",
    final: "Final",
  };

  const flagColors = {
    Mexico: ["#006847", "#ce1126"],
    "South Africa": ["#007a4d", "#ffb612"],
    "South Korea": ["#003478", "#c60c30"],
    Czechia: ["#11457e", "#d7141a"],
    Canada: ["#ff0000", "#ffffff"],
    "Bosnia and Herzegovina": ["#002f6c", "#f7d117"],
    Qatar: ["#8a1538", "#ffffff"],
    Switzerland: ["#ff0000", "#ffffff"],
    Brazil: ["#009b3a", "#ffdf00"],
    Morocco: ["#c1272d", "#006233"],
    Scotland: ["#005eb8", "#ffffff"],
    Haiti: ["#00209f", "#d21034"],
    USA: ["#3c3b6e", "#b22234"],
    Paraguay: ["#0038a8", "#d52b1e"],
    Australia: ["#00008b", "#ffcc00"],
    Turkiye: ["#e30a17", "#ffffff"],
    Germany: ["#000000", "#dd0000"],
    Ecuador: ["#fcd116", "#003893"],
    "Ivory Coast": ["#f77f00", "#009e60"],
    Curacao: ["#002b7f", "#f9e814"],
    Netherlands: ["#ae1c28", "#21468b"],
    Japan: ["#ffffff", "#bc002d"],
    Tunisia: ["#e70013", "#ffffff"],
    Sweden: ["#006aa7", "#fecc00"],
    Belgium: ["#000000", "#fae042"],
    Iran: ["#239f40", "#da0000"],
    Egypt: ["#ce1126", "#000000"],
    "New Zealand": ["#00247d", "#cc142b"],
    Spain: ["#aa151b", "#f1bf00"],
    Uruguay: ["#0038a8", "#ffffff"],
    "Saudi Arabia": ["#006c35", "#ffffff"],
    "Cape Verde": ["#003893", "#cf2027"],
    France: ["#0055a4", "#ef4135"],
    Senegal: ["#00853f", "#fdef42"],
    Norway: ["#ba0c2f", "#00205b"],
    Iraq: ["#ce1126", "#000000"],
    Argentina: ["#74acdf", "#f6b40e"],
    Austria: ["#ed2939", "#ffffff"],
    Algeria: ["#006233", "#d21034"],
    Jordan: ["#007a3d", "#ce1126"],
    Portugal: ["#006600", "#ff0000"],
    Colombia: ["#fcd116", "#003893"],
    Uzbekistan: ["#1eb53a", "#0099b5"],
    "DR Congo": ["#007fff", "#f7d618"],
    England: ["#ffffff", "#c8102e"],
    Croatia: ["#ff0000", "#171796"],
    Panama: ["#005293", "#d21034"],
    Ghana: ["#fcd116", "#006b3f"],
  };

  const groupFixtures = [
    ["g-a-1", "groups", "Rodada 1", "11 jun", "Grupo A", "Mexico", "South Africa"],
    ["g-a-2", "groups", "Rodada 1", "11 jun", "Grupo A", "South Korea", "Czechia"],
    ["g-a-3", "groups", "Rodada 2", "18 jun", "Grupo A", "Czechia", "South Africa"],
    ["g-a-4", "groups", "Rodada 2", "18 jun", "Grupo A", "Mexico", "South Korea"],
    ["g-a-5", "groups", "Rodada 3", "24 jun", "Grupo A", "Czechia", "Mexico"],
    ["g-a-6", "groups", "Rodada 3", "24 jun", "Grupo A", "South Africa", "South Korea"],
    ["g-b-1", "groups", "Rodada 1", "12 jun", "Grupo B", "Canada", "Bosnia and Herzegovina"],
    ["g-b-2", "groups", "Rodada 1", "13 jun", "Grupo B", "Qatar", "Switzerland"],
    ["g-b-3", "groups", "Rodada 2", "18 jun", "Grupo B", "Switzerland", "Bosnia and Herzegovina"],
    ["g-b-4", "groups", "Rodada 2", "18 jun", "Grupo B", "Canada", "Qatar"],
    ["g-b-5", "groups", "Rodada 3", "24 jun", "Grupo B", "Switzerland", "Canada"],
    ["g-b-6", "groups", "Rodada 3", "24 jun", "Grupo B", "Bosnia and Herzegovina", "Qatar"],
    ["g-c-1", "groups", "Rodada 1", "13 jun", "Grupo C", "Brazil", "Morocco"],
    ["g-c-2", "groups", "Rodada 1", "13 jun", "Grupo C", "Haiti", "Scotland"],
    ["g-c-3", "groups", "Rodada 2", "19 jun", "Grupo C", "Scotland", "Morocco"],
    ["g-c-4", "groups", "Rodada 2", "19 jun", "Grupo C", "Brazil", "Haiti"],
    ["g-c-5", "groups", "Rodada 3", "24 jun", "Grupo C", "Scotland", "Brazil"],
    ["g-c-6", "groups", "Rodada 3", "24 jun", "Grupo C", "Morocco", "Haiti"],
    ["g-d-1", "groups", "Rodada 1", "12 jun", "Grupo D", "USA", "Paraguay"],
    ["g-d-2", "groups", "Rodada 1", "13 jun", "Grupo D", "Australia", "Turkiye"],
    ["g-d-3", "groups", "Rodada 2", "19 jun", "Grupo D", "USA", "Australia"],
    ["g-d-4", "groups", "Rodada 2", "19 jun", "Grupo D", "Turkiye", "Paraguay"],
    ["g-d-5", "groups", "Rodada 3", "25 jun", "Grupo D", "Turkiye", "USA"],
    ["g-d-6", "groups", "Rodada 3", "25 jun", "Grupo D", "Paraguay", "Australia"],
    ["g-e-1", "groups", "Rodada 1", "14 jun", "Grupo E", "Germany", "Curacao"],
    ["g-e-2", "groups", "Rodada 1", "14 jun", "Grupo E", "Ivory Coast", "Ecuador"],
    ["g-e-3", "groups", "Rodada 2", "20 jun", "Grupo E", "Germany", "Ivory Coast"],
    ["g-e-4", "groups", "Rodada 2", "20 jun", "Grupo E", "Ecuador", "Curacao"],
    ["g-e-5", "groups", "Rodada 3", "25 jun", "Grupo E", "Ecuador", "Germany"],
    ["g-e-6", "groups", "Rodada 3", "25 jun", "Grupo E", "Curacao", "Ivory Coast"],
    ["g-f-1", "groups", "Rodada 1", "14 jun", "Grupo F", "Netherlands", "Japan"],
    ["g-f-2", "groups", "Rodada 1", "14 jun", "Grupo F", "Sweden", "Tunisia"],
    ["g-f-3", "groups", "Rodada 2", "20 jun", "Grupo F", "Netherlands", "Sweden"],
    ["g-f-4", "groups", "Rodada 2", "20 jun", "Grupo F", "Tunisia", "Japan"],
    ["g-f-5", "groups", "Rodada 3", "25 jun", "Grupo F", "Japan", "Sweden"],
    ["g-f-6", "groups", "Rodada 3", "25 jun", "Grupo F", "Tunisia", "Netherlands"],
    ["g-g-1", "groups", "Rodada 1", "15 jun", "Grupo G", "Iran", "New Zealand"],
    ["g-g-2", "groups", "Rodada 1", "15 jun", "Grupo G", "Belgium", "Egypt"],
    ["g-g-3", "groups", "Rodada 2", "21 jun", "Grupo G", "Belgium", "Iran"],
    ["g-g-4", "groups", "Rodada 2", "21 jun", "Grupo G", "New Zealand", "Egypt"],
    ["g-g-5", "groups", "Rodada 3", "26 jun", "Grupo G", "Egypt", "Iran"],
    ["g-g-6", "groups", "Rodada 3", "26 jun", "Grupo G", "New Zealand", "Belgium"],
    ["g-h-1", "groups", "Rodada 1", "15 jun", "Grupo H", "Spain", "Cape Verde"],
    ["g-h-2", "groups", "Rodada 1", "15 jun", "Grupo H", "Saudi Arabia", "Uruguay"],
    ["g-h-3", "groups", "Rodada 2", "21 jun", "Grupo H", "Spain", "Saudi Arabia"],
    ["g-h-4", "groups", "Rodada 2", "21 jun", "Grupo H", "Uruguay", "Cape Verde"],
    ["g-h-5", "groups", "Rodada 3", "26 jun", "Grupo H", "Cape Verde", "Saudi Arabia"],
    ["g-h-6", "groups", "Rodada 3", "26 jun", "Grupo H", "Uruguay", "Spain"],
    ["g-i-1", "groups", "Rodada 1", "16 jun", "Grupo I", "France", "Senegal"],
    ["g-i-2", "groups", "Rodada 1", "16 jun", "Grupo I", "Iraq", "Norway"],
    ["g-i-3", "groups", "Rodada 2", "22 jun", "Grupo I", "France", "Iraq"],
    ["g-i-4", "groups", "Rodada 2", "22 jun", "Grupo I", "Norway", "Senegal"],
    ["g-i-5", "groups", "Rodada 3", "26 jun", "Grupo I", "Norway", "France"],
    ["g-i-6", "groups", "Rodada 3", "26 jun", "Grupo I", "Senegal", "Iraq"],
    ["g-j-1", "groups", "Rodada 1", "16 jun", "Grupo J", "Argentina", "Algeria"],
    ["g-j-2", "groups", "Rodada 1", "16 jun", "Grupo J", "Austria", "Jordan"],
    ["g-j-3", "groups", "Rodada 2", "22 jun", "Grupo J", "Argentina", "Austria"],
    ["g-j-4", "groups", "Rodada 2", "22 jun", "Grupo J", "Jordan", "Algeria"],
    ["g-j-5", "groups", "Rodada 3", "27 jun", "Grupo J", "Algeria", "Austria"],
    ["g-j-6", "groups", "Rodada 3", "27 jun", "Grupo J", "Jordan", "Argentina"],
    ["g-k-1", "groups", "Rodada 1", "17 jun", "Grupo K", "Portugal", "DR Congo"],
    ["g-k-2", "groups", "Rodada 1", "17 jun", "Grupo K", "Uzbekistan", "Colombia"],
    ["g-k-3", "groups", "Rodada 2", "23 jun", "Grupo K", "Portugal", "Uzbekistan"],
    ["g-k-4", "groups", "Rodada 2", "23 jun", "Grupo K", "Colombia", "DR Congo"],
    ["g-k-5", "groups", "Rodada 3", "27 jun", "Grupo K", "Colombia", "Portugal"],
    ["g-k-6", "groups", "Rodada 3", "27 jun", "Grupo K", "DR Congo", "Uzbekistan"],
    ["g-l-1", "groups", "Rodada 1", "17 jun", "Grupo L", "England", "Croatia"],
    ["g-l-2", "groups", "Rodada 1", "17 jun", "Grupo L", "Ghana", "Panama"],
    ["g-l-3", "groups", "Rodada 2", "23 jun", "Grupo L", "England", "Ghana"],
    ["g-l-4", "groups", "Rodada 2", "23 jun", "Grupo L", "Panama", "Croatia"],
    ["g-l-5", "groups", "Rodada 3", "27 jun", "Grupo L", "Panama", "England"],
    ["g-l-6", "groups", "Rodada 3", "27 jun", "Grupo L", "Croatia", "Ghana"],
  ];

  const round32Fixtures = [
    ["r32-73", "round32", "32 avos", "28 jun", "Jogo 73", "2o Grupo A", "2o Grupo B"],
    ["r32-76", "round32", "32 avos", "29 jun", "Jogo 76", "1o Grupo C", "2o Grupo F"],
    ["r32-74", "round32", "32 avos", "29 jun", "Jogo 74", "1o Grupo E", "3o A/B/C/D/F"],
    ["r32-75", "round32", "32 avos", "29 jun", "Jogo 75", "1o Grupo F", "2o Grupo C"],
    ["r32-78", "round32", "32 avos", "30 jun", "Jogo 78", "2o Grupo E", "2o Grupo I"],
    ["r32-77", "round32", "32 avos", "30 jun", "Jogo 77", "1o Grupo I", "3o C/D/F/G/H"],
    ["r32-79", "round32", "32 avos", "30 jun", "Jogo 79", "1o Grupo A", "3o C/E/F/H/I"],
    ["r32-80", "round32", "32 avos", "01 jul", "Jogo 80", "1o Grupo L", "3o E/H/I/J/K"],
    ["r32-82", "round32", "32 avos", "01 jul", "Jogo 82", "1o Grupo G", "3o A/E/H/I/J"],
    ["r32-81", "round32", "32 avos", "01 jul", "Jogo 81", "1o Grupo D", "3o B/E/F/I/J"],
    ["r32-84", "round32", "32 avos", "02 jul", "Jogo 84", "1o Grupo H", "2o Grupo J"],
    ["r32-83", "round32", "32 avos", "02 jul", "Jogo 83", "2o Grupo K", "2o Grupo L"],
    ["r32-85", "round32", "32 avos", "02 jul", "Jogo 85", "1o Grupo B", "3o E/F/G/I/J"],
    ["r32-88", "round32", "32 avos", "03 jul", "Jogo 88", "2o Grupo D", "2o Grupo G"],
    ["r32-86", "round32", "32 avos", "03 jul", "Jogo 86", "1o Grupo J", "2o Grupo H"],
    ["r32-87", "round32", "32 avos", "03 jul", "Jogo 87", "1o Grupo K", "3o D/E/I/J/L"],
  ];

  const knockoutFixtures = [
    ["r16-90", "round16", "Oitavas", "04 jul", "Jogo 90", "Venc. J73", "Venc. J75"],
    ["r16-89", "round16", "Oitavas", "04 jul", "Jogo 89", "Venc. J74", "Venc. J77"],
    ["r16-91", "round16", "Oitavas", "05 jul", "Jogo 91", "Venc. J76", "Venc. J78"],
    ["r16-92", "round16", "Oitavas", "05 jul", "Jogo 92", "Venc. J79", "Venc. J80"],
    ["r16-93", "round16", "Oitavas", "06 jul", "Jogo 93", "Venc. J83", "Venc. J84"],
    ["r16-94", "round16", "Oitavas", "06 jul", "Jogo 94", "Venc. J81", "Venc. J82"],
    ["r16-95", "round16", "Oitavas", "07 jul", "Jogo 95", "Venc. J86", "Venc. J88"],
    ["r16-96", "round16", "Oitavas", "07 jul", "Jogo 96", "Venc. J85", "Venc. J87"],
    ["qf-97", "quarters", "Quartas", "09 jul", "Jogo 97", "Venc. J89", "Venc. J90"],
    ["qf-98", "quarters", "Quartas", "10 jul", "Jogo 98", "Venc. J93", "Venc. J94"],
    ["qf-99", "quarters", "Quartas", "11 jul", "Jogo 99", "Venc. J91", "Venc. J92"],
    ["qf-100", "quarters", "Quartas", "11 jul", "Jogo 100", "Venc. J95", "Venc. J96"],
    ["sf-101", "semis", "Semifinais", "14 jul", "Jogo 101", "Venc. J97", "Venc. J98"],
    ["sf-102", "semis", "Semifinais", "15 jul", "Jogo 102", "Venc. J99", "Venc. J100"],
    ["tp-103", "third", "3o lugar", "18 jul", "Jogo 103", "Perd. J101", "Perd. J102"],
    ["f-104", "final", "Final", "19 jul", "Jogo 104", "Venc. J101", "Venc. J102"],
  ];

  const matches = [...groupFixtures, ...round32Fixtures, ...knockoutFixtures].map(
    ([id, phase, round, date, group, home, away]) => ({ id, phase, round, date, group, home, away })
  );

  const seed = {
    currentView: "palpites",
    currentName: "",
    activeRound: "Rodada 1",
    picks: {},
    submissions: {},
    results: {},
  };

  let state = loadState();

  function loadState() {
    try {
      const fromHash = decodeFromHash();
      if (fromHash) return { ...structuredClone(seed), ...fromHash };
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      return saved ? { ...structuredClone(seed), ...saved } : structuredClone(seed);
    } catch {
      return structuredClone(seed);
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function decodeFromHash() {
    if (!location.hash.startsWith("#dados=")) return null;
    return JSON.parse(decodeURIComponent(escape(atob(location.hash.replace("#dados=", "")))));
  }

  function encodeState() {
    const exported = {
      activeRound: state.activeRound,
      picks: state.picks,
      submissions: state.submissions,
      results: state.results,
    };
    return btoa(unescape(encodeURIComponent(JSON.stringify(exported))));
  }

  function currentName() {
    return cleanName(state.currentName);
  }

  function cleanName(name) {
    return String(name || "").trim().replace(/\s+/g, " ").slice(0, 32);
  }

  function players() {
    return Array.from(new Set([
      ...Object.keys(state.picks || {}),
      ...Object.keys(state.submissions || {}),
    ])).filter(Boolean).sort((a, b) => a.localeCompare(b));
  }

  function playerPicks(name) {
    const key = cleanName(name);
    state.picks[key] ||= {};
    return state.picks[key];
  }

  function playerSubmissions(name) {
    const key = cleanName(name);
    state.submissions[key] ||= {};
    return state.submissions[key];
  }

  function roundMatches(round = state.activeRound) {
    return matches.filter((match) => match.round === round);
  }

  function isAdvanced(match) {
    return ["quarters", "semis", "third", "final"].includes(match.phase);
  }

  function isSubmitted(name, round = state.activeRound) {
    return Boolean(state.submissions[cleanName(name)]?.[round]);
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

  function matchScore(match, name) {
    const pick = state.picks[cleanName(name)]?.[match.id];
    const result = state.results[match.id];
    if (!pick || !result) return 0;
    if (!isAdvanced(match)) {
      return pick.result && pick.result === resultOutcome(result) ? 1 : 0;
    }
    let points = 0;
    if (pick.winner && pick.winner === winnerOutcome(result)) points += 1;
    if (
      pick.homeScore !== "" &&
      pick.awayScore !== "" &&
      String(pick.homeScore) === String(result.homeScore) &&
      String(pick.awayScore) === String(result.awayScore)
    ) {
      points += 2;
    }
    return points;
  }

  function rankPlayers(round = "Todas") {
    return players()
      .map((name) => {
        const selected = round === "Todas" ? matches : roundMatches(round);
        const points = selected.reduce((sum, match) => sum + matchScore(match, name), 0);
        const sent = rounds.filter((roundName) => state.submissions[name]?.[roundName]).length;
        return { name, points, sent };
      })
      .sort((a, b) => b.points - a.points || a.name.localeCompare(b.name));
  }

  function roundComplete(round = state.activeRound) {
    const selected = roundMatches(round);
    return selected.length > 0 && selected.every((match) => hasResult(match.id));
  }

  function hasResult(matchId) {
    const result = state.results[matchId];
    return result && result.homeScore !== "" && result.awayScore !== "";
  }

  function nextRound() {
    const index = rounds.indexOf(state.activeRound);
    return rounds[index + 1] || state.activeRound;
  }

  function icon(name) {
    const paths = {
      list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
      trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4Z"/><path d="M5 6H3a3 3 0 0 0 3 3h1M19 6h2a3 3 0 0 1-3 3h-1"/>',
      settings: '<path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 8.92 4a1.65 1.65 0 0 0 1-1.51V2a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09A1.65 1.65 0 0 0 19.4 15Z"/>',
      rules: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/>',
      link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    };
    return `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
  }

  function render() {
    document.getElementById("app").innerHTML = `
      <div class="app">
        <aside class="sidebar">
          <div class="brand">
            <div class="brand-mark">26</div>
            <div><strong>Bolao 2026</strong><span>Copa do Mundo</span></div>
          </div>
          <nav class="nav">
            ${navButton("palpites", "Palpites", "list")}
            ${navButton("ranking", "Ranking", "trophy")}
            ${navButton("admin", "Controle", "settings")}
            ${navButton("regras", "Regras", "rules")}
          </nav>
          <div class="side-note">Rodada aberta: <strong>${state.activeRound}</strong>. Enviou, travou. A proxima rodada so abre no controle do bolao.</div>
        </aside>
        <main class="main">
          <header class="topbar">
            <div class="title">
              <h1>Bolao 2026</h1>
              <p>Entre com seu nome, envie os palpites da rodada aberta e acompanhe os rankings.</p>
            </div>
            <div class="top-actions">
              <button class="btn" data-action="share">${icon("link")} Copiar link</button>
            </div>
          </header>
          ${renderCurrentView()}
        </main>
      </div>
      <div class="toast" id="toast"></div>
    `;
    bindEvents();
  }

  function navButton(view, label, iconName) {
    return `<button class="${state.currentView === view ? "active" : ""}" data-view="${view}">${icon(iconName)} ${label}</button>`;
  }

  function renderCurrentView() {
    if (state.currentView === "ranking") return renderRankingView();
    if (state.currentView === "admin") return renderAdminView();
    if (state.currentView === "regras") return renderRulesView();
    return renderPicksView();
  }

  function renderNameGate() {
    return `
      <div class="panel gate">
        <div>
          <h2>Identifique seu palpite</h2>
          <p>Digite seu nome exatamente como quer aparecer no ranking. Nao ha nomes pre-cadastrados.</p>
        </div>
        <div class="name-form">
          <input class="field name-input" data-name-input placeholder="Seu nome" maxlength="32" value="${escapeAttr(state.currentName)}" />
          <button class="btn primary" data-action="save-name">Entrar</button>
        </div>
      </div>
    `;
  }

  function renderPicksView() {
    const name = currentName();
    if (!name) return renderNameGate();

    const submitted = isSubmitted(name);
    const selectedMatches = roundMatches();
    const missing = selectedMatches.filter((match) => !hasPick(match, name)).length;
    const lockedMessage = submitted
      ? "Palpites enviados. Esta rodada esta bloqueada para voce."
      : "Preencha todos os jogos da rodada aberta e envie para travar seus palpites.";

    return `
      <div class="layout">
        <section class="stack">
          <div class="panel gate compact">
            <div>
              <h2>${escapeHtml(name)}</h2>
              <p>${lockedMessage}</p>
            </div>
            <div class="tools">
              <span class="status-pill ${submitted ? "locked" : "open"}">${submitted ? "Enviado" : "Aberto"}</span>
              <button class="btn" data-action="change-name">Trocar nome</button>
            </div>
          </div>
          <div class="panel">
            <div class="panel-head">
              <div>
                <h2>${state.activeRound}</h2>
                <p>${roundDescription(state.activeRound)}</p>
              </div>
              <span class="field">${selectedMatches.length} jogos</span>
            </div>
            <div class="match-list">${selectedMatches.map((match) => renderMatch(match, submitted)).join("")}</div>
            <div class="submit-bar">
              <span>${submitted ? "Voce ja enviou esta rodada." : missing ? `${missing} jogos sem palpite.` : "Tudo preenchido."}</span>
              <button class="btn primary" data-action="submit-round" ${submitted || missing ? "disabled" : ""}>Enviar rodada</button>
            </div>
          </div>
        </section>
        <aside class="stack">
          ${rankingPanel("Ranking da rodada", state.activeRound, "Pontua automaticamente quando os resultados entram.")}
          ${rankingPanel("Ranking geral", "Todas", "Soma todos os pontos computados.")}
        </aside>
      </div>
    `;
  }

  function roundDescription(round) {
    if (["Quartas", "Semifinais", "3o lugar", "Final"].includes(round)) {
      return "Escolha o vencedor e o placar exato. Vencedor vale 1 ponto; placar exato vale 2 pontos.";
    }
    return "Escolha vencedor ou empate. Cada acerto vale 1 ponto.";
  }

  function hasPick(match, name) {
    const pick = state.picks[cleanName(name)]?.[match.id];
    if (!pick) return false;
    if (isAdvanced(match)) {
      return pick.winner && pick.homeScore !== "" && pick.awayScore !== "";
    }
    return Boolean(pick.result);
  }

  function renderMatch(match, locked) {
    const pick = state.picks[currentName()]?.[match.id] || {};
    return `
      <div class="match-row ${isAdvanced(match) ? "knockout-row" : ""} ${locked ? "locked-row" : ""}">
        ${matchMeta(match)}
        ${teams(match)}
        ${isAdvanced(match) ? renderAdvancedPick(match, pick, locked) : renderSimplePick(match, pick, locked)}
      </div>
    `;
  }

  function renderSimplePick(match, pick, locked) {
    return `
      <div class="segmented" role="group" aria-label="Palpite para ${escapeAttr(match.home)} contra ${escapeAttr(match.away)}">
        ${choice(match, "home", match.home, pick.result, locked)}
        ${choice(match, "draw", "Empate", pick.result, locked)}
        ${choice(match, "away", match.away, pick.result, locked)}
      </div>
    `;
  }

  function renderAdvancedPick(match, pick, locked) {
    return `
      <div class="advanced-pick">
        <select class="field" data-pick-winner="${match.id}" ${locked ? "disabled" : ""}>
          <option value="">Vencedor</option>
          <option value="home" ${pick.winner === "home" ? "selected" : ""}>${escapeHtml(match.home)}</option>
          <option value="away" ${pick.winner === "away" ? "selected" : ""}>${escapeHtml(match.away)}</option>
        </select>
        <input class="score-input" type="number" min="0" max="20" placeholder="Casa" value="${pick.homeScore ?? ""}" data-pick-score="${match.id}" data-side="homeScore" ${locked ? "disabled" : ""} />
        <input class="score-input" type="number" min="0" max="20" placeholder="Fora" value="${pick.awayScore ?? ""}" data-pick-score="${match.id}" data-side="awayScore" ${locked ? "disabled" : ""} />
      </div>
    `;
  }

  function choice(match, value, label, selected, locked) {
    return `<button class="choice ${selected === value ? "active" : ""}" data-pick-result="${match.id}" data-value="${value}" title="${escapeAttr(label)}" ${locked ? "disabled" : ""}>${escapeHtml(label)}</button>`;
  }

  function matchMeta(match) {
    return `<div class="meta"><strong>${escapeHtml(match.date)} · ${escapeHtml(match.group)}</strong><span>${escapeHtml(phaseLabels[match.phase])} · ${escapeHtml(match.round)}</span></div>`;
  }

  function teams(match) {
    return `<div class="teams">${team(match.home)}${team(match.away)}</div>`;
  }

  function team(name) {
    const colors = flagColors[name] || ["#075a37", "#e8ff52"];
    return `<div class="team"><span class="flag" style="--c1:${colors[0]};--c2:${colors[1]}"></span><span>${escapeHtml(name)}</span></div>`;
  }

  function rankingPanel(title, round, subtitle) {
    const rows = rankPlayers(round);
    return `
      <div class="panel">
        <div class="panel-head">
          <div><h2>${escapeHtml(title)}</h2><p>${escapeHtml(subtitle)}</p></div>
          <span class="field">${escapeHtml(round)}</span>
        </div>
        <div class="ranking">
          ${rows.length ? rows.map((row, index) => `
            <div class="rank-row">
              <div class="rank-pos">${index + 1}</div>
              <div class="rank-name"><strong>${escapeHtml(row.name)}</strong><span>${row.sent} rodadas enviadas</span></div>
              <div class="points">${row.points}</div>
            </div>
          `).join("") : `<div class="empty">Nenhum palpite enviado ainda.</div>`}
        </div>
      </div>
    `;
  }

  function renderRankingView() {
    return `
      <div class="layout">
        <section class="stack">
          ${rankingPanel(`Ranking de ${state.activeRound}`, state.activeRound, "Mostra a rodada que esta aberta ou em apuracao.")}
          <div class="panel">
            <div class="panel-head"><div><h2>Rodadas enviadas</h2><p>Controle rapido de quem ja travou cada rodada.</p></div></div>
            <div class="round-table">
              ${rounds.map((round) => `
                <div class="round-status">
                  <strong>${escapeHtml(round)}</strong>
                  <span>${players().filter((name) => state.submissions[name]?.[round]).length} enviados</span>
                </div>
              `).join("")}
            </div>
          </div>
        </section>
        <aside class="stack">${rankingPanel("Ranking geral", "Todas", "Ranking paralelo acumulado.")}</aside>
      </div>
    `;
  }

  function renderAdminView() {
    const selected = roundMatches(state.activeRound);
    return `
      <div class="stack">
        <div class="panel gate compact">
          <div>
            <h2>Controle do bolao</h2>
            <p>Use este painel para registrar resultados e liberar a proxima rodada. Em um site estatico, esta informacao fica salva neste navegador ou no link copiado.</p>
          </div>
          <div class="tools">
            <select class="field" data-action="active-round">
              ${rounds.map((round) => `<option ${round === state.activeRound ? "selected" : ""}>${escapeHtml(round)}</option>`).join("")}
            </select>
            <button class="btn primary" data-action="advance-round" ${roundComplete() ? "" : "disabled"}>Abrir proxima</button>
          </div>
        </div>
        <div class="panel">
          <div class="panel-head">
            <div><h2>Resultados: ${escapeHtml(state.activeRound)}</h2><p>Ao salvar placares, os rankings recalculam automaticamente.</p></div>
            <span class="field">${selected.filter((m) => hasResult(m.id)).length}/${selected.length}</span>
          </div>
          <div class="admin-grid">${selected.map(renderResultEditor).join("")}</div>
        </div>
      </div>
    `;
  }

  function renderResultEditor(match) {
    const result = state.results[match.id] || {};
    const advanced = isAdvanced(match);
    return `
      <div class="admin-card">
        <h3>${escapeHtml(match.date)} · ${escapeHtml(match.home)} x ${escapeHtml(match.away)}</h3>
        <div class="result-row">
          <span>${escapeHtml(match.group)}</span>
          ${advanced ? `
            <select class="field" data-result-winner="${match.id}">
              <option value="">Vencedor</option>
              <option value="home" ${result.winner === "home" ? "selected" : ""}>Casa</option>
              <option value="away" ${result.winner === "away" ? "selected" : ""}>Fora</option>
            </select>
          ` : `<select class="field" disabled><option>1X2</option></select>`}
          <input class="score-input" type="number" min="0" max="20" placeholder="Casa" value="${result.homeScore ?? ""}" data-result-score="${match.id}" data-side="homeScore" />
          <input class="score-input" type="number" min="0" max="20" placeholder="Fora" value="${result.awayScore ?? ""}" data-result-score="${match.id}" data-side="awayScore" />
        </div>
      </div>
    `;
  }

  function renderRulesView() {
    return `
      <div class="panel">
        <div class="panel-head"><div><h2>Regras</h2><p>Fluxo fechado por rodada.</p></div></div>
        <div class="rules">
          <div class="rule"><b>1</b><div><strong>Nome livre</strong><p>Quem abre o link digita o proprio nome. A lista com Arthur, Lari, Bruno e Camila foi removida.</p></div></div>
          <div class="rule"><b>2</b><div><strong>Envio trava</strong><p>Depois de enviar uma rodada, os palpites daquela pessoa ficam bloqueados e nao podem ser alterados.</p></div></div>
          <div class="rule"><b>3</b><div><strong>Rodada aberta</strong><p>So a rodada atual recebe palpites. As seguintes ficam bloqueadas ate o controle do bolao abrir a proxima.</p></div></div>
          <div class="rule"><b>4</b><div><strong>Pontuacao</strong><p>Ate oitavas: 1 ponto por acertar vencedor ou empate. Das quartas em diante: 1 ponto pelo vencedor e 2 pelo placar exato.</p></div></div>
          <div class="rule"><b>5</b><div><strong>Dados</strong><p>Esta versao estatica salva no navegador e no link compartilhado. Para varios celulares gravarem no mesmo banco em tempo real, o proximo passo e conectar um backend.</p></div></div>
        </div>
      </div>
    `;
  }

  function bindEvents() {
    document.querySelectorAll("[data-view]").forEach((button) => {
      button.addEventListener("click", () => {
        state.currentView = button.dataset.view;
        saveState();
        render();
      });
    });

    const nameInput = document.querySelector("[data-name-input]");
    if (nameInput) {
      nameInput.addEventListener("keydown", (event) => {
        if (event.key === "Enter") saveName(nameInput.value);
      });
    }

    document.querySelectorAll("[data-action='save-name']").forEach((button) => {
      button.addEventListener("click", () => saveName(document.querySelector("[data-name-input]")?.value));
    });

    document.querySelectorAll("[data-action='change-name']").forEach((button) => {
      button.addEventListener("click", () => {
        state.currentName = "";
        saveState();
        render();
      });
    });

    document.querySelectorAll("[data-pick-result]").forEach((button) => {
      button.addEventListener("click", () => {
        if (isSubmitted(currentName())) return;
        const picks = playerPicks(currentName());
        picks[button.dataset.pickResult] = { result: button.dataset.value };
        saveState();
        render();
      });
    });

    document.querySelectorAll("[data-pick-winner]").forEach((select) => {
      select.addEventListener("change", () => updateAdvancedPick(select.dataset.pickWinner, { winner: select.value }));
    });

    document.querySelectorAll("[data-pick-score]").forEach((input) => {
      input.addEventListener("input", () => updateAdvancedPick(input.dataset.pickScore, { [input.dataset.side]: input.value }));
    });

    document.querySelectorAll("[data-action='submit-round']").forEach((button) => {
      button.addEventListener("click", () => {
        const name = currentName();
        if (!name || roundMatches().some((match) => !hasPick(match, name))) return;
        playerSubmissions(name)[state.activeRound] = new Date().toISOString();
        saveState();
        render();
        toast("Rodada enviada e bloqueada.");
      });
    });

    document.querySelectorAll("[data-action='active-round']").forEach((select) => {
      select.addEventListener("change", () => {
        state.activeRound = select.value;
        saveState();
        render();
      });
    });

    document.querySelectorAll("[data-action='advance-round']").forEach((button) => {
      button.addEventListener("click", () => {
        state.activeRound = nextRound();
        saveState();
        render();
        toast(`Rodada aberta: ${state.activeRound}`);
      });
    });

    document.querySelectorAll("[data-result-winner]").forEach((select) => {
      select.addEventListener("change", () => {
        state.results[select.dataset.resultWinner] = { ...(state.results[select.dataset.resultWinner] || {}), winner: select.value };
        saveState();
      });
    });

    document.querySelectorAll("[data-result-score]").forEach((input) => {
      input.addEventListener("input", () => {
        state.results[input.dataset.resultScore] = { ...(state.results[input.dataset.resultScore] || {}), [input.dataset.side]: input.value };
        saveState();
      });
    });

    document.querySelectorAll("[data-action='share']").forEach((button) => {
      button.addEventListener("click", async () => {
        const url = `${location.origin}${location.pathname}#dados=${encodeState()}`;
        try {
          await navigator.clipboard.writeText(url);
          toast("Link copiado com dados atuais do bolao.");
        } catch {
          prompt("Copie o link:", url);
        }
      });
    });
  }

  function saveName(value) {
    const name = cleanName(value);
    if (!name) {
      toast("Digite um nome para entrar.");
      return;
    }
    state.currentName = name;
    playerPicks(name);
    saveState();
    render();
  }

  function updateAdvancedPick(matchId, patch) {
    if (isSubmitted(currentName())) return;
    const picks = playerPicks(currentName());
    picks[matchId] = { ...(picks[matchId] || {}), ...patch };
    saveState();
  }

  function toast(message) {
    const el = document.getElementById("toast");
    el.textContent = message;
    el.classList.add("show");
    setTimeout(() => el.classList.remove("show"), 2600);
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function escapeAttr(value) {
    return escapeHtml(value);
  }

  render();
})();
