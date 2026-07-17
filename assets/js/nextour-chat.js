/* ==========================================================================
   NexTour — chat widget (placeholder for the planned AI assistant)

   Scope note: this is a SCRATCH-BUILT UI, not a live AI and not a third-party
   service. Hosted widgets (Tidio / Crisp / Tawk.to) all need an account +
   public widget id, and they ship visitor data to that vendor — that's the
   client's call, so nothing external is loaded here.

   What it does today: canned quick-replies that route to the relevant page,
   with a WhatsApp hand-off for anything else. When the real assistant lands,
   replace `respond()` with the API call — the rest of the UI can stay.

   The panel is built in JS (not pasted into 24 pages) so there's one source
   of truth. The trigger button (.nx-fab-chat) lives in the page markup.
   ========================================================================== */
(function () {
  "use strict";

  var trigger = document.getElementById("nx-chat-open");
  if (!trigger) return;

  var WA = "https://wa.me/916295672675?text=Hi%2C%20I%20want%20to%20know%20about....";

  // depth-aware links (all public pages are flat, but keep this honest)
  var QUICK = [
    { label: "Holiday packages", reply: "We have Domestic and International holiday packages — itineraries, inclusions and pricing are all listed there.", cta: { text: "Browse packages", href: "packages.html" } },
    { label: "Homestays", reply: "You can browse verified homestays, check availability and send a booking request. You pay the host on arrival — no card needed now.", cta: { text: "Browse homestays", href: "homestay-list.html" } },
    { label: "Flights, hotels & visa", reply: "Flights, hotels, buses, cruises, visa, insurance, airport transfer and car rental are handled by our partner portal Click2Pays.", cta: { text: "Open Click2Pays", href: (window.NEXTOUR_REDIRECTS && window.NEXTOUR_REDIRECTS.base) || "https://click2pays.com", blank: true } },
    { label: "Talk to a human", reply: "Sure — our team replies fastest on WhatsApp.", cta: { text: "Chat on WhatsApp", href: WA, blank: true } }
  ];

  var FALLBACK = "Thanks! Our AI assistant is still being trained, so I can't answer that one yet. Our team can help you right away on WhatsApp.";

  var panel, body, input, badge, opened = false, greeted = false;

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }

  function build() {
    panel = el("div", "nx-chat", ""
      + '<div class="nx-chat-head">'
      +   '<div class="nx-chat-head-top">'
      +     '<span class="nx-chat-avatar"><i class="fa-solid fa-robot"></i></span>'
      +     '<div class="nx-chat-id"><strong>Chat with us!</strong></div>'
      +     '<button type="button" class="nx-chat-min" aria-label="Close chat"><i class="fa-solid fa-chevron-down"></i></button>'
      +   '</div>'
      +   '<p class="nx-chat-sub">We typically reply in a few minutes.</p>'
      + '</div>'
      + '<div class="nx-chat-body" id="nx-chat-body" role="log" aria-live="polite"></div>'
      + '<form class="nx-chat-foot" autocomplete="off">'
      +   '<input class="nx-chat-input" type="text" placeholder="Type your message…" aria-label="Type your message">'
      +   '<button class="nx-chat-send" type="submit" aria-label="Send"><i class="fa-solid fa-paper-plane"></i></button>'
      + '</form>');
    document.body.appendChild(panel);

    body = panel.querySelector(".nx-chat-body");
    input = panel.querySelector(".nx-chat-input");
    panel.querySelector(".nx-chat-min").addEventListener("click", close);
    panel.querySelector(".nx-chat-foot").addEventListener("submit", function (e) {
      e.preventDefault();
      var v = input.value.trim();
      if (!v) return;
      say(v, "me");
      input.value = "";
      respond(v);
    });
  }

  function scroll() { body.scrollTop = body.scrollHeight; }

  function say(text, who) {
    var b = el("div", "nx-chat-msg " + (who === "me" ? "is-me" : "is-bot"));
    b.appendChild(el("div", "nx-chat-bubble", text));
    body.appendChild(b);
    scroll();
    return b;
  }

  function typing() {
    var t = el("div", "nx-chat-msg is-bot nx-chat-typing",
      '<div class="nx-chat-bubble"><span></span><span></span><span></span></div>');
    body.appendChild(t); scroll();
    return t;
  }

  // Swap this for the real assistant call when it's ready.
  function respond(userText) {
    var t = typing();
    setTimeout(function () {
      t.remove();
      var hit = null, q = userText.toLowerCase();
      if (/packag|tour|trip|holiday/.test(q)) hit = QUICK[0];
      else if (/homestay|stay|room|host/.test(q)) hit = QUICK[1];
      else if (/flight|hotel|visa|bus|cruise|insur|transfer|car/.test(q)) hit = QUICK[2];
      else if (/human|agent|support|call|talk/.test(q)) hit = QUICK[3];

      if (hit) { say(hit.reply, "bot"); addCta(hit.cta); }
      else { say(FALLBACK, "bot"); addCta({ text: "Chat on WhatsApp", href: WA, blank: true }); }
    }, 700);
  }

  function addCta(cta) {
    if (!cta) return;
    var a = el("a", "nx-chat-cta", cta.text);
    a.href = cta.href;
    if (cta.blank) { a.target = "_blank"; a.rel = "noopener"; }
    body.appendChild(a); scroll();
  }

  function greet() {
    if (greeted) return;
    greeted = true;
    say("Hi there! 👋 I'm the NexTour assistant. How can I help you today?", "bot");
    var wrap = el("div", "nx-chat-quick");
    QUICK.forEach(function (q) {
      var b = el("button", "nx-chat-quick-btn", q.label);
      b.type = "button";
      b.addEventListener("click", function () {
        say(q.label, "me");
        wrap.remove();
        respond(q.label);
      });
      wrap.appendChild(b);
    });
    body.appendChild(wrap); scroll();
  }

  function open() {
    if (!panel) build();
    panel.classList.add("is-open");
    trigger.classList.add("is-open");
    trigger.setAttribute("aria-expanded", "true");
    badge = document.getElementById("nx-chat-badge");
    if (badge) badge.classList.add("is-hidden");
    opened = true;
    greet();
    setTimeout(function () { input && input.focus(); }, 260);
  }

  function close() {
    if (panel) panel.classList.remove("is-open");
    trigger.classList.remove("is-open");
    trigger.setAttribute("aria-expanded", "false");
    opened = false;
  }

  trigger.addEventListener("click", function () { opened ? close() : open(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && opened) close(); });
})();
