// Who is playing in this browser: just a name, kept in localStorage. There is
// no password and nothing leaves the browser; the name only picks which saved
// game (world-store, progress-store) is loaded.

const NAME_KEY = "delirio.player";
// The single character every save used before there were names: the first
// name entered in this browser takes that game over.
const LEGACY_ID = "personaje_3";
const SAVE_PREFIXES = ["delirio.world.", "delirio.progress."];

export const NAME_MAX = 16;

// Trims and squeezes spaces; "" when nothing usable is left.
export function cleanName(raw: string): string {
  return raw.trim().replace(/\s+/g, " ").slice(0, NAME_MAX);
}

// The id the saves are kept under: "Brian" and "brian" are the same player.
export function characterIdFor(name: string): string {
  return `player.${name.toLowerCase()}`;
}

export function loadPlayerName(): string | null {
  try {
    const name = cleanName(localStorage.getItem(NAME_KEY) ?? "");
    return name || null;
  } catch {
    return null; // storage off: ask every time
  }
}

export function savePlayerName(name: string): void {
  try {
    localStorage.setItem(NAME_KEY, name);
    adoptLegacySave(characterIdFor(name));
  } catch {
    // storage off: the name lasts until the page is closed
  }
}

export function clearPlayerName(): void {
  try {
    localStorage.removeItem(NAME_KEY);
  } catch {
    // nothing to clear
  }
}

// Moves the old nameless save to `characterId`, unless that one has its own.
function adoptLegacySave(characterId: string): void {
  for (const prefix of SAVE_PREFIXES) {
    const legacy = localStorage.getItem(prefix + LEGACY_ID);
    if (legacy === null) continue;
    if (localStorage.getItem(prefix + characterId) === null) localStorage.setItem(prefix + characterId, legacy);
    localStorage.removeItem(prefix + LEGACY_ID);
  }
}
