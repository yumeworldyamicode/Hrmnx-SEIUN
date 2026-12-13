(() => {
  "use strict";

  const SUPABASE_URL = "https://bftgnubawqwvpbqkldpm.supabase.co";
  const SUPABASE_KEY = "sb_publishable_Uoky_Y8iSnzCu0wOa5_y-w_McGOJcJ4";
  const client = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
  });

  const message = document.getElementById("auth-message");
  const loginButton = document.getElementById("kiki-login");
  const signupButton = document.getElementById("kiki-signup");
  const params = new URLSearchParams(window.location.search);

  function say(text, kind) {
    message.textContent = text || "";
    message.dataset.kind = kind || "";
  }

  function safeReturnUrl() {
    const requested = params.get("next");
    if (!requested) return new URL("./index.html", window.location.href).href;
    try {
      const target = new URL(requested, window.location.href);
      if (target.origin !== window.location.origin) return new URL("./index.html", window.location.href).href;
      return target.href;
    } catch {
      return new URL("./index.html", window.location.href).href;
    }
  }

  function currentCallbackUrl() {
    const callback = new URL(window.location.href);
    callback.hash = "";
    return callback.href;
  }

  function buildKiKiUrl(mode) {
    const url = new URL("https://kiki.hrmnx.site/logsignin.html");
    url.searchParams.set("next", currentCallbackUrl());
    url.searchParams.set("hrmnx_oauth", "1");
    if (mode === "signup") url.searchParams.set("mode", "signup");
    return url.href;
  }

  async function acceptHrmnxHandoff() {
    const hash = new URLSearchParams(window.location.hash.replace(/^#/, ""));
    const accessToken = hash.get("hrmnx_access_token");
    const refreshToken = hash.get("hrmnx_refresh_token");

    if (accessToken && refreshToken) {
      say("connecting your Hrmnx account...", "");
      const { error } = await client.auth.setSession({
        access_token: accessToken,
        refresh_token: refreshToken
      });
      if (error) throw error;

      // Remove credentials from the visible URL and browser history.
      window.history.replaceState({}, document.title, window.location.pathname + window.location.search);
      window.location.replace(safeReturnUrl());
      return true;
    }

    const { data, error } = await client.auth.getSession();
    if (error) throw error;
    if (data.session) {
      window.location.replace(safeReturnUrl());
      return true;
    }
    return false;
  }

  loginButton.addEventListener("click", () => {
    loginButton.disabled = true;
    window.location.assign(buildKiKiUrl("login"));
  });

  signupButton.addEventListener("click", () => {
    signupButton.disabled = true;
    window.location.assign(buildKiKiUrl("signup"));
  });

  acceptHrmnxHandoff().then(connected => {
    if (!connected) say("Sign in or create your account through KiKi to continue.", "");
  }).catch(error => {
    console.error("Think2Wink Hrmnx sign-in handoff failed:", error);
    say("We couldn't connect your Hrmnx account. Please try again.", "error");
  });
})();