/* Access guard for the AMC 8 app.
 *
 * The hub has its own gate page, but the app is a static site: anyone who knows
 * the URL can open it directly. This module closes that hole by covering the app
 * with a sign-in panel unless a valid family session is already present.
 *
 * Design choices, deliberately:
 *  - It does NOT touch app.js. The app still loads underneath; the overlay simply
 *    stands in front of it, so every existing test and behaviour is unchanged.
 *  - It fails OPEN. If the auth module or Firebase cannot be reached, the panel
 *    shows a "continue" button instead of locking Pingping out of her own work.
 *  - ?preview=1 keeps the parent-preview path that the app already uses.
 */
const params = new URLSearchParams(location.search);
if (params.has("preview") || params.has("nogate")) {
  /* Parent preview / local test: no panel. */
} else {
  start();
}

async function start() {
  /* The app does not normally load the hub's config; pull it in first because
     auth-shared.js reads window.PINGPING_AUTH when the module is evaluated.
     A failed load means there is no hub beside this copy: stay open. */
  const configured = await loadConfig();
  if (!configured) return;

  let auth = null;
  try {
    auth = await import("/pingping/js/auth-shared.js");
  } catch (error) {
    return; // No hub next to the app (local file, standalone copy): stay open.
  }

  if (!auth || !auth.isAuthConfigured()) return;

  let user = null;
  let reachable = true;
  try {
    user = await withTimeout(auth.currentUser(), 9000);
  } catch (error) {
    reachable = false;
  }

  if (user) return;
  showPanel(reachable ? "signed-out" : "offline");
}

function loadConfig() {
  if (window.PINGPING_AUTH) return Promise.resolve(true);
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "/pingping/data/auth.js";
    script.onload = () => resolve(Boolean(window.PINGPING_AUTH));
    script.onerror = () => resolve(false);
    document.head.appendChild(script);
  });
}

function withTimeout(promise, ms) {
  return Promise.race([
    promise,
    new Promise((resolve, reject) => setTimeout(() => reject(new Error("timeout")), ms))
  ]);
}

function showPanel(reason) {
  if (document.getElementById("access-gate")) return;

  const loginHref =
    "/pingping/login.html?next=" + encodeURIComponent("/AMC-Tutorial/");

  const gate = document.createElement("div");
  gate.id = "access-gate";
  gate.className = "access-gate";
  gate.setAttribute("role", "dialog");
  gate.setAttribute("aria-modal", "true");
  gate.setAttribute("aria-labelledby", "access-gate-title");

  const offline = reason === "offline";

  gate.innerHTML = `
    <div class="access-gate-panel">
      <div class="access-gate-mark" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"
             stroke-linecap="round" stroke-linejoin="round">
          <rect x="4.5" y="10.5" width="15" height="9.5" rx="2.2"/>
          <path d="M8 10.5V7.8a4 4 0 0 1 8 0v2.7"/>
          <path d="M12 14.2v2.6"/>
        </svg>
      </div>
      <p class="access-gate-eyebrow">${offline ? "SIGN-IN UNREACHABLE" : "FAMILY SIGN-IN REQUIRED"}</p>
      <h1 id="access-gate-title">Pingping’s math lab</h1>
      <p class="access-gate-copy">${
        offline
          ? "The sign-in service could not be reached. You can keep practising — the work still saves on this device."
          : "This room keeps her papers, hints and exam records. Sign in with an approved family Google account to open it."
      }</p>
      <div class="access-gate-actions">
        ${
          offline
            ? `<button class="access-gate-button" id="access-gate-continue" type="button">Continue to the problems</button>
               <a class="access-gate-link" href="${loginHref}">Try signing in</a>`
            : `<a class="access-gate-button" href="${loginHref}">Sign in to open the room</a>
               <a class="access-gate-link" href="/pingping/learning/">Back to the studio</a>`
        }
      </div>
      <p class="access-gate-note">Private family space · only approved accounts.</p>
    </div>`;

  document.body.appendChild(gate);
  document.body.classList.add("access-gate-open");

  const continueButton = document.getElementById("access-gate-continue");
  if (continueButton) {
    continueButton.addEventListener("click", () => {
      gate.remove();
      document.body.classList.remove("access-gate-open");
    });
  }
}
