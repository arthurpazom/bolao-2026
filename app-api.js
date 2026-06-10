(function () {
  let appState = null;
  let player = localStorage.getItem("bolao-player-name") || "";
  let playerData = { picks: {}, submissions: {} };
  let draft = {};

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
    Brazil: ["#009b3a", "#ffdf00"],
    USA: ["#3c3b6e", "#b22234"],
    Argentina: ["#74acdf", "#f6b40e"],
    Portugal: ["#006600", "#ff0000"],
    England: ["#ffffff", "#c8102e"],
    France: ["#0055a4", "#ef4135"],
    Spain: ["#aa151b", "#f1bf00"],
    Germany: ["#000000", "#dd0000"],
  };

  async function api(path, options = {}) {
    const response = await fetch(path, {
      ...options,
      headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Erro no servidor.");
    return data;
  }

  async function load() {
    appState = await api("/api/bootstrap");
    if (player) {
      playerData = await api(`/api/player/${encodeURIComponent(player)}`);
      draft = { ...(playerData.picks || {}) };
    }
    render();
  }

  function activeMatches() {
    return appState.matches.filter((match) => match.round === appState.activeRound);
  }

  function isAdvanced(match) {
    return ["quarters", "semis", "third", "final"].includes(match.phase);
  }

  function submitted() {
    return Boolean(playerData.submissions?.[appState.activeRound]);
  }

  function hasPick(match) {
    const pick = draft[match.id];
    if (!pick) return false;
    if (isAdvanced(match)) return pick.winner && pick.homeScore !== "" && pick.awayScore !== "";
    return Boolean(pick.result);
  }

  function render() {
    document.getElementById("app").innerHTML = `
      <div class="app">
        <aside class="sidebar">
          <div class="brand"><div class="brand-mark">26</div><div><strong>Bolao 2026</strong><span>Online</span></div></div>
          <nav class="nav">
            ${nav("palpites", "Palpites", "list")}
            ${nav("ranking", "Ranking", "trophy")}
            ${nav("admin", "Controle", "settings")}
            ${nav("regras", "Regras", "rules")}
          </nav>
          <div class="side-note">Backend ativo. Rodada aberta: <strong>${appState.activeRound}</strong>.</div>
        </aside>
        <main class="main">
          <header class="topbar">
            <div class="title"><h1>Bolao 2026</h1><p>Palpites sincronizados entre celulares, ranking central e placares online.</p></div>
            <div class="top-actions"><button class="btn" data-action="refresh">Atualizar</button></div>
          </header>
          ${view()}
        </main>
      </div>
      <div class="toast" id="toast"></div>
    `;
    bind();
  }

  function nav(view, label) {
    const current = sessionStorage.getItem("bolao-view") || "palpites";
    return `<button class="${current === view ? "active" : ""}" data-view="${view}">${label}</button>`;
  }

  function view() {
    const current = sessionStorage.getItem("bolao-view") || "palpites";
    if (current === "ranking") return rankingView();
    if (current === "admin") return adminView();
    if (current === "regras") return rulesView();
    return picksView();
  }

  function nameGate() {
    return `
      <div class="panel gate">
        <div><h2>Entre no bolao</h2><p>Digite seu nome. Ele sera usado para salvar seus palpites no servidor.</p></div>
        <div class="name-form">
          <input class="field name-input" data-name-input placeholder="Seu nome" value="${escapeHtml(player)}" maxlength="32" />
          <button class="btn primary" data-action="join">Entrar</button>
        </div>
      </div>
    `;
  }

  function picksView() {
    if (!player) return nameGate();
    const missing = activeMatches().filter((match) => !hasPick(match)).length;
    return `
      <div class="layout">
        <section class="stack">
          <div class="panel gate compact">
            <div><h2>${escapeHtml(player)}</h2><p>${submitted() ? "Rodada enviada e bloqueada para voce." : "Preencha a rodada aberta. Depois de enviar, nao da para alterar."}</p></div>
            <div class="tools"><span class="status-pill ${submitted() ? "locked" : "open"}">${submitted() ? "Enviado" : "Aberto"}</span><button class="btn" data-action="change-name">Trocar nome</button></div>
          </div>
          <div class="panel">
            <div class="panel-head"><div><h2>${appState.activeRound}</h2><p>${roundText()}</p></div><span class="field">${activeMatches().length} jogos</span></div>
            <div class="match-list">${activeMatches().map(renderMatch).join("")}</div>
            <div class="submit-bar"><span>${submitted() ? "Voce ja enviou esta rodada." : missing ? `${missing} jogos sem palpite.` : "Tudo preenchido."}</span><button class="btn primary" data-action="submit" ${submitted() || missing ? "disabled" : ""}>Enviar rodada</button></div>
          </div>
        </section>
        <aside class="stack">${rankingPanel("Ranking da rodada", appState.rankings.round)}${rankingPanel("Ranking geral", appState.rankings.general)}</aside>
      </div>
    `;
  }

  function roundText() {
    return ["Quartas", "Semifinais", "3o lugar", "Final"].includes(appState.activeRound)
      ? "Escolha vencedor e placar exato."
      : "Escolha vencedor ou empate. Cada acerto vale 1 ponto.";
  }

  function renderMatch(match) {
    const pick = draft[match.id] || {};
    const locked = submitted();
    return `<div class="match-row ${isAdvanced(match) ? "knockout-row" : ""} ${locked ? "locked-row" : ""}">
      <div class="meta"><strong>${match.date} · ${match.group}</strong><span>${phaseLabels[match.phase]} · ${match.round}</span></div>
      <div class="teams">${team(match.home)}${team(match.away)}</div>
      ${isAdvanced(match) ? advancedPick(match, pick, locked) : simplePick(match, pick, locked)}
    </div>`;
  }

  function team(name) {
    const colors = flagColors[name] || ["#075a37", "#e8ff52"];
    return `<div class="team"><span class="flag" style="--c1:${colors[0]};--c2:${colors[1]}"></span><span>${escapeHtml(name)}</span></div>`;
  }

  function simplePick(match, pick, locked) {
    return `<div class="segmented">
      ${choice(match.id, "home", match.home, pick.result, locked)}
      ${choice(match.id, "draw", "Empate", pick.result, locked)}
      ${choice(match.id, "away", match.away, pick.result, locked)}
    </div>`;
  }

  function choice(id, value, label, selected, locked) {
    return `<button class="choice ${selected === value ? "active" : ""}" data-pick="${id}" data-value="${value}" ${locked ? "disabled" : ""}>${escapeHtml(label)}</button>`;
  }

  function advancedPick(match, pick, locked) {
    return `<div class="advanced-pick">
      <select class="field" data-winner="${match.id}" ${locked ? "disabled" : ""}>
        <option value="">Vencedor</option>
        <option value="home" ${pick.winner === "home" ? "selected" : ""}>${escapeHtml(match.home)}</option>
        <option value="away" ${pick.winner === "away" ? "selected" : ""}>${escapeHtml(match.away)}</option>
      </select>
      <input class="score-input" type="number" min="0" max="20" data-score="${match.id}" data-side="homeScore" value="${pick.homeScore ?? ""}" placeholder="Casa" ${locked ? "disabled" : ""} />
      <input class="score-input" type="number" min="0" max="20" data-score="${match.id}" data-side="awayScore" value="${pick.awayScore ?? ""}" placeholder="Fora" ${locked ? "disabled" : ""} />
    </div>`;
  }

  function rankingPanel(title, rows) {
    return `<div class="panel"><div class="panel-head"><div><h2>${title}</h2><p>Atualizado pelo servidor.</p></div></div><div class="ranking">${
      rows.length ? rows.map((row, i) => `<div class="rank-row"><div class="rank-pos">${i + 1}</div><div class="rank-name"><strong>${escapeHtml(row.name)}</strong><span>${row.submittedRounds} rodadas enviadas</span></div><div class="points">${row.points}</div></div>`).join("") : '<div class="empty">Nenhum palpite enviado ainda.</div>'
    }</div></div>`;
  }

  function rankingView() {
    return `<div class="layout"><section class="stack">${rankingPanel(`Ranking de ${appState.activeRound}`, appState.rankings.round)}</section><aside class="stack">${rankingPanel("Ranking geral", appState.rankings.general)}</aside></div>`;
  }

  function adminView() {
    const selected = activeMatches();
    return `<div class="stack">
      <div class="panel gate compact"><div><h2>Controle do bolao</h2><p>O servidor fica online, importa placares da ESPN e permite ajuste manual.</p></div><div class="tools"><select class="field" data-admin-round>${appState.rounds.map((r) => `<option ${r === appState.activeRound ? "selected" : ""}>${r}</option>`).join("")}</select><button class="btn" data-action="sync">Sincronizar placares</button></div></div>
      <div class="panel"><div class="panel-head"><div><h2>Resultados: ${appState.activeRound}</h2><p>Ultima sync: ${appState.provider.lastSync || "nunca"} ${appState.provider.lastError ? `· erro: ${escapeHtml(appState.provider.lastError)}` : ""}</p></div></div><div class="admin-grid">${selected.map(resultEditor).join("")}</div></div>
    </div>`;
  }

  function resultEditor(match) {
    const result = appState.results[match.id] || {};
    return `<div class="admin-card"><h3>${match.date} · ${escapeHtml(match.home)} x ${escapeHtml(match.away)}</h3><div class="result-row"><span>${match.group}</span><select class="field" data-result-winner="${match.id}" ${isAdvanced(match) ? "" : "disabled"}><option value="">Vencedor</option><option value="home" ${result.winner === "home" ? "selected" : ""}>Casa</option><option value="away" ${result.winner === "away" ? "selected" : ""}>Fora</option></select><input class="score-input" data-result-score="${match.id}" data-side="homeScore" value="${result.homeScore ?? ""}" placeholder="Casa" /><input class="score-input" data-result-score="${match.id}" data-side="awayScore" value="${result.awayScore ?? ""}" placeholder="Fora" /></div></div>`;
  }

  function rulesView() {
    return `<div class="panel"><div class="panel-head"><div><h2>Como fica 24h online</h2><p>Hospede este projeto em Render, Railway, Fly.io ou VPS. O processo Node precisa permanecer rodando.</p></div></div><div class="rules"><div class="rule"><b>1</b><div><strong>Servidor central</strong><p>Todos os celulares acessam o mesmo endereco e gravam no mesmo banco JSON.</p></div></div><div class="rule"><b>2</b><div><strong>Placares online</strong><p>O backend consulta a ESPN a cada intervalo e computa os pontos quando jogos aparecem como finalizados.</p></div></div><div class="rule"><b>3</b><div><strong>Fallback</strong><p>Se a fonte online falhar, o painel Controle permite registrar placares manualmente.</p></div></div></div></div>`;
  }

  function bind() {
    document.querySelectorAll("[data-view]").forEach((button) => button.addEventListener("click", () => {
      sessionStorage.setItem("bolao-view", button.dataset.view);
      render();
    }));
    document.querySelector("[data-action='refresh']")?.addEventListener("click", () => load());
    document.querySelector("[data-action='join']")?.addEventListener("click", join);
    document.querySelector("[data-name-input]")?.addEventListener("keydown", (event) => {
      if (event.key === "Enter") join();
    });
    document.querySelector("[data-action='change-name']")?.addEventListener("click", () => {
      localStorage.removeItem("bolao-player-name");
      player = "";
      playerData = { picks: {}, submissions: {} };
      draft = {};
      render();
    });
    document.querySelectorAll("[data-pick]").forEach((button) => button.addEventListener("click", () => {
      draft[button.dataset.pick] = { result: button.dataset.value };
      render();
    }));
    document.querySelectorAll("[data-winner]").forEach((select) => select.addEventListener("change", () => {
      draft[select.dataset.winner] = { ...(draft[select.dataset.winner] || {}), winner: select.value };
    }));
    document.querySelectorAll("[data-score]").forEach((input) => input.addEventListener("input", () => {
      draft[input.dataset.score] = { ...(draft[input.dataset.score] || {}), [input.dataset.side]: input.value };
    }));
    document.querySelector("[data-action='submit']")?.addEventListener("click", submitRound);
    document.querySelector("[data-admin-round]")?.addEventListener("change", async (event) => {
      appState = await api("/api/admin/round", { method: "POST", body: JSON.stringify({ activeRound: event.target.value }) });
      render();
    });
    document.querySelector("[data-action='sync']")?.addEventListener("click", async () => {
      appState = await api("/api/admin/sync-results", { method: "POST" });
      toast("Sincronizacao concluida.");
      render();
    });
    document.querySelectorAll("[data-result-score]").forEach((input) => input.addEventListener("change", saveResult));
    document.querySelectorAll("[data-result-winner]").forEach((select) => select.addEventListener("change", saveResult));
  }

  async function join() {
    const input = document.querySelector("[data-name-input]");
    const name = input.value.trim().replace(/\s+/g, " ").slice(0, 32);
    if (!name) return toast("Digite seu nome.");
    const data = await api("/api/player", { method: "POST", body: JSON.stringify({ name }) });
    player = data.name;
    localStorage.setItem("bolao-player-name", player);
    await load();
  }

  async function submitRound() {
    appState = await api("/api/picks/submit", {
      method: "POST",
      body: JSON.stringify({ name: player, round: appState.activeRound, picks: draft }),
    });
    playerData = await api(`/api/player/${encodeURIComponent(player)}`);
    toast("Rodada enviada e bloqueada.");
    render();
  }

  async function saveResult(event) {
    const matchId = event.target.dataset.resultScore || event.target.dataset.resultWinner;
    const card = event.target.closest(".admin-card");
    const homeScore = card.querySelector(`[data-result-score="${matchId}"][data-side="homeScore"]`).value;
    const awayScore = card.querySelector(`[data-result-score="${matchId}"][data-side="awayScore"]`).value;
    const winner = card.querySelector(`[data-result-winner="${matchId}"]`)?.value || "";
    appState = await api("/api/admin/results", {
      method: "POST",
      body: JSON.stringify({ results: { [matchId]: { homeScore, awayScore, winner } } }),
    });
  }

  function toast(message) {
    const el = document.getElementById("toast");
    el.textContent = message;
    el.classList.add("show");
    setTimeout(() => el.classList.remove("show"), 2400);
  }

  function escapeHtml(value) {
    return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#039;");
  }

  load().catch((error) => {
    document.getElementById("app").innerHTML = `<div class="main"><div class="panel gate"><div><h2>Backend offline</h2><p>Inicie o servidor com <strong>npm start</strong>. Erro: ${escapeHtml(error.message)}</p></div></div></div>`;
  });
})();
