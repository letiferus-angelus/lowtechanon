/* ============================================================
   ALA! — site config + effects
   Edit CONFIG below to update event details without touching HTML.
   ============================================================ */

const CONFIG = {
  tagline: "A hacker event focused on technical talks and fun.",

  nextMeetup: {
    // Leave dateLabel empty to show the fallback line instead of a specific date.
    dateLabel: "",            // e.g. "Thursday, January 15, 2027"
    time: "6:00 PM",
    venue: "Poki Poki",
    address: "#Suite B, Albuquerque, NM 87111",
    price: "Free — ticket required",
    capacity: 25,
    ticketUrl:
      "https://www.eventbrite.com/e/albuquerque-lowtechs-anonymous-tickets-798974804147?aff=oddtdtcreator",
  },

  // Leave contactEmail empty to hide the email line.
  contactEmail: "",           // e.g. "contact@lowtechanon.com"
};

/* ---------- render next meetup ---------- */
(function renderMeetup() {
  const m = CONFIG.nextMeetup;
  const kv = document.getElementById("meetup-kv");
  if (!kv) return;

  const rows = [];
  rows.push(["date", m.dateLabel || "Dates announced on Eventbrite"]);
  rows.push(["time", m.time]);
  rows.push(["venue", m.venue]);
  rows.push(["address", m.address]);
  rows.push(["price", m.price]);
  rows.push(["capacity", m.capacity + " seats — first come, first served"]);

  kv.innerHTML = rows
    .map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`)
    .join("");

  const note = document.getElementById("meetup-note");
  if (note) {
    note.textContent = m.dateLabel
      ? "Tickets go fast — the room is small on purpose."
      : "We post each date on Eventbrite as it's confirmed. Grab a ticket when one drops.";
  }

  const btn = document.getElementById("ticket-btn");
  if (btn && m.ticketUrl) btn.href = m.ticketUrl;
})();

/* ---------- render contact ---------- */
(function renderContact() {
  const body = document.getElementById("contact-body");
  if (!body) return;

  let html = "";
  if (CONFIG.contactEmail) {
    html += `<p><span class="key">email</span> <a href="mailto:${esc(CONFIG.contactEmail)}">${esc(CONFIG.contactEmail)}</a></p>`;
  }
  html += `<p><span class="key">eventbrite</span> Questions about a specific meetup? Message the organizer from the <a href="${esc(CONFIG.nextMeetup.ticketUrl)}" target="_blank" rel="noopener">Eventbrite page</a>.</p>`;
  html += `<p><span class="key">speaking</span> Want to give a turbo-talk? Show up early and sign up — no abstracts, no vetting, just bring your topic.</p>`;
  body.innerHTML = html;
})();

/* ---------- typing effect ---------- */
(function typeTagline() {
  const el = document.getElementById("typed");
  if (!el) return;
  const text = CONFIG.tagline;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) { el.textContent = text; return; }

  let i = 0;
  (function tick() {
    if (i <= text.length) {
      el.textContent = text.slice(0, i);
      i++;
      setTimeout(tick, 34 + Math.random() * 40);
    }
  })();
})();

/* ---------- status bar clock ---------- */
(function startClock() {
  const el = document.getElementById("clock");
  if (!el) return;
  function update() {
    el.textContent = new Date().toLocaleTimeString([], { hour12: false });
  }
  update();
  setInterval(update, 1000);
})();

/* ---------- util ---------- */
function esc(s) {
  const d = document.createElement("div");
  d.textContent = String(s ?? "");
  return d.innerHTML;
}
