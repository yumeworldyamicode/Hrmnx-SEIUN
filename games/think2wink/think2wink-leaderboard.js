(() => {
  "use strict";

  const client = window.supabase.createClient(
    "https://bftgnubawqwvpbqkldpm.supabase.co",
    "sb_publishable_Uoky_Y8iSnzCu0wOa5_y-w_McGOJcJ4",
    { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } }
  );

  const list = document.getElementById("leaderboard-list");
  const state = document.getElementById("leaderboard-state");
  const refresh = document.getElementById("leaderboard-refresh");

  function setState(text) {
    state.textContent = text || "";
  }

  function renderRows(rows) {
    list.replaceChildren();
    if (!rows.length) {
      const empty = document.createElement("p");
      empty.className = "leaderboard-empty";
      empty.textContent = "No scores yet. Be the first to play!";
      list.append(empty);
      return;
    }

    rows.forEach(row => {
      const item = document.createElement("article");
      item.className = "leaderboard-row";

      const rank = document.createElement("span");
      rank.className = "leaderboard-rank";
      rank.textContent = String(row.rank);

      const player = document.createElement("div");
      player.className = "leaderboard-player";

      if (row.avatar_url) {
        const avatar = document.createElement("img");
        avatar.className = "leaderboard-avatar";
        avatar.src = row.avatar_url;
        avatar.alt = "";
        avatar.loading = "lazy";
        avatar.referrerPolicy = "no-referrer";
        avatar.addEventListener("error", () => avatar.remove(), { once: true });
        player.append(avatar);
      }

      const copy = document.createElement("div");
      copy.className = "leaderboard-player-copy";
      const name = document.createElement("strong");
      name.className = "leaderboard-player-name";
      name.textContent = row.display_name || "SEIUN listener";
      const handle = document.createElement("span");
      handle.className = "leaderboard-player-handle";
      handle.textContent = row.username ? "@" + row.username : "think2wink player";
      copy.append(name, handle);
      player.append(copy);

      const score = document.createElement("div");
      score.className = "leaderboard-stat";
      const scoreLabel = document.createElement("small");
      scoreLabel.textContent = "score";
      const scoreValue = document.createElement("span");
      scoreValue.textContent = String(row.score ?? 0);
      score.append(scoreLabel, scoreValue);

      const wins = document.createElement("div");
      wins.className = "leaderboard-stat";
      const winsLabel = document.createElement("small");
      winsLabel.textContent = "wins";
      const winsValue = document.createElement("span");
      winsValue.textContent = String(row.wins ?? 0);
      wins.append(winsLabel, winsValue);

      item.append(rank, player, score, wins);
      list.append(item);
    });
  }

  async function loadLeaderboard() {
    refresh.disabled = true;
    setState("Loading the global scores...");
    try {
      const { data: sessionData, error: sessionError } = await client.auth.getSession();
      if (sessionError) throw sessionError;
      if (!sessionData.session) {
        const returnUrl = new URL("./leaderboard.html", window.location.href);
        window.location.replace("./auth.html?next=" + encodeURIComponent(returnUrl.pathname));
        return;
      }

      const { data, error } = await client.rpc("think2wink_get_leaderboard", { p_limit: 50 });
      if (error) throw error;
      renderRows(Array.isArray(data) ? data : []);
      setState("Showing the top " + Math.min(Array.isArray(data) ? data.length : 0, 50) + " players.");
    } catch (error) {
      console.error("Think2Wink leaderboard failed:", error);
      setState(error.message || "The leaderboard couldn't be loaded. Please try again.");
    } finally {
      refresh.disabled = false;
    }
  }

  refresh.addEventListener("click", loadLeaderboard);
  loadLeaderboard();
})();