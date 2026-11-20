// The first screen: asks for the player's name (no password). A name already
// kept in this browser skips it. Resolves with the name once there is one.
import { cleanName, loadPlayerName, NAME_MAX, savePlayerName } from "../storage/player-store";

export function askPlayerName(root: HTMLElement): Promise<string> {
  const known = loadPlayerName();
  if (known) return Promise.resolve(known);

  return new Promise((resolve) => {
    const el = document.createElement("form");
    el.className = "pause login";
    el.innerHTML = `
      <div class="pause-box">
        <h1 class="pause-title">Delirio</h1>
        <label class="login-label" for="login-name">Your name</label>
        <input class="login-input" id="login-name" type="text" maxlength="${NAME_MAX}"
          autocomplete="nickname" spellcheck="false" required />
        <button class="pause-resume" type="submit">Enter</button>
        <p class="pause-error" role="alert"></p>
      </div>
    `;
    const input = el.querySelector<HTMLInputElement>(".login-input")!;
    const error = el.querySelector<HTMLElement>(".pause-error")!;
    el.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = cleanName(input.value);
      if (!name) {
        error.textContent = "Write a name.";
        input.focus();
        return;
      }
      savePlayerName(name);
      el.remove();
      resolve(name);
    });
    root.appendChild(el);
    input.focus();
  });
}
