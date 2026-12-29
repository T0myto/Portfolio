/** La veille est collectée à 0 h, 6 h, 12 h et 18 h, heure de Paris (voir deploy-pages.yml). */
const SLOT = 6 * 60 * 60;

const parisTime = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
  timeZone: "Europe/Paris",
});

/** Secondes écoulées depuis le dernier horaire de collecte, pour un instant Unix en secondes. */
export function secondsSinceUpdate(now: number) {
  const [hours, minutes, seconds] = parisTime.format(new Date(now * 1000)).split(":").map(Number);
  return (hours * 3600 + minutes * 60 + seconds) % SLOT;
}

/** Secondes restantes avant le prochain horaire de collecte. */
export function secondsUntilUpdate(now: number) {
  const next = now + SLOT - secondsSinceUpdate(now);
  // La nuit du changement d'heure, l'horaire visé tombe une heure trop tôt ou trop tard.
  const drift = secondsSinceUpdate(next);
  return next - now + (drift > SLOT / 2 ? SLOT - drift : -drift);
}
