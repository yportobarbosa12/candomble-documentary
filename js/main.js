/* ==========================================================
   Candomblé, Roots of Faith - interactions
   Plain JavaScript, no libraries. Settings live in js/config.js
   Every block checks that its elements exist, so this file works
   on every page of the site.
   ========================================================== */

const CFG = window.SITE_CONFIG || {};
const $  = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/* ---------- Analytics (only after consent) ---------- */
function track(eventName, params = {}) {
  if (typeof window.gtag === "function") window.gtag("event", eventName, params);
}

function loadAnalytics() {
  if (!CFG.GA_ID || window.gtag) return;
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + CFG.GA_ID;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", CFG.GA_ID, { anonymize_ip: true });
}

(function consent() {
  if (!CFG.GA_ID) return;
  let choice = null;
  try { choice = localStorage.getItem("analytics-consent"); } catch (e) {}
  if (choice === "yes") { loadAnalytics(); return; }
  if (choice === "no") return;
  const bar = document.createElement("div");
  bar.className = "consent";
  bar.innerHTML =
    '<p>This site uses anonymous analytics to see which channels bring visitors. No personal data is collected.</p>' +
    '<div><button class="btn btn--small" data-consent="yes">Accept</button> ' +
    '<button class="btn btn--small btn--ghost" data-consent="no">Decline</button></div>';
  document.body.appendChild(bar);
  bar.addEventListener("click", e => {
    const v = e.target.dataset.consent;
    if (!v) return;
    try { localStorage.setItem("analytics-consent", v); } catch (err) {}
    if (v === "yes") loadAnalytics();
    bar.remove();
  });
})();

/* ---------- Nav: solid on scroll + mobile menu + progress bar ---------- */
const nav = $("#nav");
const progress = $("#progress");
const navToggle = $("#navToggle");
const navLinks = $("#navLinks");
const heroContent = $(".hero__content");

function onScroll() {
  const y = window.scrollY;
  if (nav && !nav.classList.contains("is-fixed-solid")) nav.classList.toggle("is-solid", y > 60);
  const max = document.documentElement.scrollHeight - window.innerHeight;
  if (progress) progress.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
  if (heroContent && y < window.innerHeight) {
    heroContent.style.transform = `translateY(${y * 0.18}px)`;
    heroContent.style.opacity = 1 - y / (window.innerHeight * 0.9);
  }
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", open);
  });
  $$("a", navLinks).forEach(a => a.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }));
}

document.addEventListener("keydown", e => {
  if (e.key === "Escape" && navLinks && navLinks.classList.contains("is-open")) {
    navLinks.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.focus();
  }
});

/* ---------- Hero video pause (accessibility) ---------- */
const heroVideo = $("#heroVideo");
const heroPause = $("#heroPause");
if (heroVideo && heroPause) {
  heroPause.addEventListener("click", () => {
    const pausing = !heroVideo.paused;
    if (pausing) heroVideo.pause(); else heroVideo.play();
    heroPause.textContent = pausing ? "Play background video" : "Pause background video";
    heroPause.setAttribute("aria-pressed", pausing);
  });
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    heroVideo.pause();
    heroPause.textContent = "Play background video";
    heroPause.setAttribute("aria-pressed", "true");
  }
}

/* ---------- Reveal on scroll ---------- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
$$(".reveal").forEach(el => revealObserver.observe(el));

/* ---------- Animated counters ---------- */
function runCounter(el) {
  const target = Number(el.dataset.count);
  const duration = 1600;
  const start = performance.now();
  function tick(now) {
    const p = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(target * eased);
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      runCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.6 });
$$("[data-count]").forEach(el => counterObserver.observe(el));

/* ---------- Two terreiros tabs (keyboard: arrow keys, Home, End) ---------- */
const terreirosSection = $("#terreiros");
const tabs = $$(".tab");
function selectTab(tab, focus) {
  const place = tab.dataset.place;
  tabs.forEach(t => {
    const active = t === tab;
    t.classList.toggle("is-active", active);
    t.setAttribute("aria-selected", active);
    t.tabIndex = active ? 0 : -1;
  });
  $$(".panel").forEach(p => p.classList.toggle("is-active", p.dataset.panel === place));
  if (terreirosSection) terreirosSection.dataset.place = place;
  if (focus) tab.focus();
}
tabs.forEach((tab, i) => {
  tab.addEventListener("click", () => selectTab(tab, false));
  tab.addEventListener("keydown", e => {
    let next = null;
    if (e.key === "ArrowRight") next = tabs[(i + 1) % tabs.length];
    if (e.key === "ArrowLeft") next = tabs[(i - 1 + tabs.length) % tabs.length];
    if (e.key === "Home") next = tabs[0];
    if (e.key === "End") next = tabs[tabs.length - 1];
    if (next) { e.preventDefault(); selectTab(next, true); }
  });
});

/* ---------- Gallery filter ---------- */
$$(".chip").forEach(chip => {
  chip.addEventListener("click", () => {
    const filter = chip.dataset.filter;
    $$(".chip").forEach(c => {
      c.classList.toggle("is-active", c === chip);
      c.setAttribute("aria-pressed", c === chip);
    });
    $$(".gallery__item").forEach(item => {
      const tags = item.dataset.tags.split(" ");
      item.classList.toggle("is-hidden", filter !== "all" && !tags.includes(filter));
    });
    const grid = document.getElementById("gallery-grid");
    if (grid) grid.dataset.filter = filter;
  });
});

/* ---------- Glossary accordion ---------- */
$$(".acc__btn").forEach((btn, i) => {
  const panel = btn.nextElementSibling;
  if (panel) {
    panel.id = panel.id || "acc-panel-" + i;
    btn.setAttribute("aria-controls", panel.id);
    panel.setAttribute("role", "region");
    panel.setAttribute("aria-labelledby", btn.id = btn.id || "acc-btn-" + i);
  }
  btn.addEventListener("click", () => {
    const item = btn.closest(".acc__item");
    const open = item.classList.toggle("is-open");
    btn.setAttribute("aria-expanded", open);
  });
});

/* ---------- Modals ---------- */
const videoModal = $("#videoModal");
const videoBody = $("#videoBody");
const lightbox = $("#lightbox");
const lightboxImg = $("#lightboxImg");

let lastFocus = null;
function openModal(modal) {
  if (!modal) return;
  lastFocus = document.activeElement;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  document.body.style.overflow = "hidden";
  const closeBtn = $(".modal__close", modal);
  if (closeBtn) closeBtn.focus();
}
function closeModals() {
  [videoModal, lightbox].forEach(m => {
    if (!m) return;
    m.classList.remove("is-open");
    m.setAttribute("aria-hidden", "true");
  });
  if (videoBody) videoBody.innerHTML = "";
  document.body.style.overflow = "";
  if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  lastFocus = null;
}
// Keep keyboard focus inside an open modal
document.addEventListener("keydown", e => {
  if (e.key !== "Tab") return;
  const open = $$(".modal.is-open")[0];
  if (!open) return;
  const focusable = $$("button, a[href], iframe, video[controls], [tabindex]:not([tabindex='-1'])", open);
  if (!focusable.length) return;
  const first = focusable[0], last = focusable[focusable.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});

function openVideo(url, title) {
  if (!videoBody) return;
  if (!url) {
    videoBody.innerHTML =
      `<div class="modal__msg"><strong>${title || "Video"} coming soon</strong>This video will be added shortly.</div>`;
  } else if (/\.(mp4|webm|mov)$/i.test(url)) {
    videoBody.innerHTML = `<video src="${url}" controls autoplay></video>`;
  } else {
    const sep = url.includes("?") ? "&" : "?";
    videoBody.innerHTML =
      `<iframe src="${url}${sep}autoplay=1" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="${title || "Video"}"></iframe>`;
  }
  openModal(videoModal);
  track("video_open", { video_title: title || "video" });
}

$$("[data-open-trailer]").forEach(btn =>
  btn.addEventListener("click", () => openVideo(CFG.TRAILER_URL, "Trailer")));
$$(".clip").forEach(btn =>
  btn.addEventListener("click", () => openVideo(btn.dataset.video, btn.dataset.title)));

/* ---------- Lightbox with previous/next (any element with data-lightbox) ---------- */
const lbPrev = $("#lbPrev");
const lbNext = $("#lbNext");
const lbCaption = $("#lightboxCaption");
let lbList = [];
let lbIndex = 0;

function lbVisibleItems() {
  return $$("[data-lightbox]").filter(el => el.offsetParent !== null && $("img", el));
}
function lbShow(i) {
  if (!lbList.length) return;
  lbIndex = (i + lbList.length) % lbList.length;
  const item = lbList[lbIndex];
  const img = $("img", item);
  lightboxImg.src = img.currentSrc || img.src;
  lightboxImg.alt = img.alt;
  const text = item.dataset.label || img.alt;
  lbCaption.textContent = lbList.length > 1 ? text + "  (" + (lbIndex + 1) + " of " + lbList.length + ")" : text;
  [lbPrev, lbNext].forEach(b => { if (b) b.style.display = lbList.length > 1 ? "" : "none"; });
}
function lbOpen(item) {
  if (!lightbox || !$("img", item)) return;
  lbList = lbVisibleItems();
  lbIndex = Math.max(0, lbList.indexOf(item));
  lbShow(lbIndex);
  openModal(lightbox);
}
$$("[data-lightbox]").forEach(item => {
  item.addEventListener("click", () => lbOpen(item));
  item.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); lbOpen(item); }
  });
});
if (lbPrev) lbPrev.addEventListener("click", () => lbShow(lbIndex - 1));
if (lbNext) lbNext.addEventListener("click", () => lbShow(lbIndex + 1));
document.addEventListener("keydown", e => {
  if (!lightbox || !lightbox.classList.contains("is-open")) return;
  if (e.key === "ArrowLeft") lbShow(lbIndex - 1);
  if (e.key === "ArrowRight") lbShow(lbIndex + 1);
});

/* ---------- Roots in time (era tabs with arrow keys) ---------- */
const eraTabs = $$(".era");
const eraPanels = $$(".era-panel");
function selectEra(tab, focus) {
  eraTabs.forEach(t => {
    const on = t === tab;
    t.classList.toggle("is-active", on);
    t.setAttribute("aria-selected", on);
    t.tabIndex = on ? 0 : -1;
  });
  eraPanels.forEach(p => p.classList.toggle("is-active", p.id === tab.getAttribute("aria-controls")));
  const track = $(".era-track");
  if (track) track.style.setProperty("--progress", (eraTabs.indexOf(tab) + 1) / eraTabs.length);
  if (focus) tab.focus();
}
eraTabs.forEach((tab, i) => {
  tab.addEventListener("click", () => selectEra(tab, false));
  tab.addEventListener("keydown", e => {
    let next = null;
    if (e.key === "ArrowRight") next = eraTabs[(i + 1) % eraTabs.length];
    if (e.key === "ArrowLeft") next = eraTabs[(i - 1 + eraTabs.length) % eraTabs.length];
    if (e.key === "Home") next = eraTabs[0];
    if (e.key === "End") next = eraTabs[eraTabs.length - 1];
    if (next) { e.preventDefault(); selectEra(next, true); }
  });
});
if (eraTabs.length) selectEra(eraTabs[0], false);

/* ---------- Photo bands: gentle parallax ---------- */
const bands = $$("[data-band]:not(.band--full)");
if (bands.length && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const moveBands = () => {
    bands.forEach(b => {
      const r = b.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      const img = $("img", b);
      if (!img) return;
      const shift = ((r.top + r.height / 2) - window.innerHeight / 2) * -0.12;
      img.style.transform = "translateY(" + shift.toFixed(1) + "px) scale(1.18)";
    });
  };
  window.addEventListener("scroll", moveBands, { passive: true });
  window.addEventListener("resize", moveBands);
  moveBands();
}

$$("[data-close]").forEach(el => el.addEventListener("click", closeModals));
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModals(); });

/* ---------- Downloads are tracked ---------- */
$$("a[data-download]").forEach(a =>
  a.addEventListener("click", () => track("file_download", { file_name: a.dataset.download })));

/* ---------- Copy buttons (captions, links) ---------- */
$$("[data-copy]").forEach(btn => {
  btn.addEventListener("click", async () => {
    const target = document.getElementById(btn.dataset.copy);
    if (!target) return;
    const text = target.value !== undefined && target.tagName !== "DIV" ? target.value : target.innerText;
    try { await navigator.clipboard.writeText(text.trim()); } catch (e) {
      const range = document.createRange(); range.selectNodeContents(target);
      const sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(range);
      document.execCommand("copy"); sel.removeAllRanges();
    }
    const old = btn.textContent;
    btn.textContent = "Copied";
    setTimeout(() => (btn.textContent = old), 1600);
    track("toolkit_copy", { item: btn.dataset.copy });
  });
});

/* ---------- UTM link builder (toolkit page) ---------- */
const utmChannel = $("#utmChannel");
if (utmChannel) {
  const out = $("#utmOutput");
  const campaign = $("#utmCampaign");
  campaign.value = CFG.CAMPAIGN || "campaign";
  function buildUtm() {
    const [source, medium] = utmChannel.value.split("|");
    const base = CFG.SITE_URL || window.location.origin + "/";
    const params = new URLSearchParams({
      utm_source: source, utm_medium: medium,
      utm_campaign: campaign.value.trim().toLowerCase().replace(/\s+/g, "-") || "campaign"
    });
    out.textContent = base + "?" + params.toString();
  }
  utmChannel.addEventListener("change", buildUtm);
  campaign.addEventListener("input", buildUtm);
  buildUtm();
}

/* ---------- Forms ---------- */
// If FORM_ENDPOINT is empty but FORM_EMAIL is set, send through FormSubmit (no account needed).
const FORM_URL = CFG.FORM_ENDPOINT ||
  (CFG.FORM_EMAIL ? "https://formsubmit.co/ajax/" + encodeURIComponent(CFG.FORM_EMAIL) : "");

function handleForm(form, noteEl, opts) {
  if (!form) return;
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const data = new FormData(form);
    const fields = Object.fromEntries(data.entries());
    const text = Object.entries(fields).map(([k, v]) => `${k}: ${v}`).join("\n");
    track(opts.event, { form: opts.event });
    if (FORM_URL) {
      if (data.get("_honey")) return; // spam trap
      data.append("_subject", opts.subject(fields));
      data.append("_captcha", "false");
      noteEl.textContent = "Sending...";
      try {
        const res = await fetch(FORM_URL, {
          method: "POST", headers: { Accept: "application/json" }, body: data
        });
        if (res.ok) { form.reset(); noteEl.textContent = opts.success; return; }
      } catch (err) { /* fall through to email */ }
      noteEl.textContent = "The form could not send right now. Opening your email app instead.";
    }
    const subject = encodeURIComponent(opts.subject(fields));
    const body = encodeURIComponent(text);
    window.location.href = `mailto:${CFG.CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    noteEl.textContent = "Thank you. Your email app should open with the message ready to send.";
  });
}
handleForm($("#contactForm"), $("#formNote"), {
  event: "contact_message",
  success: "Thank you. Your message was sent.",
  subject: f => "Candomblé, Roots of Faith: message from " + f.name
});
handleForm($("#requestForm"), $("#requestNote"), {
  event: "educator_request",
  success: "Thank you. Your request was received. You will get a private viewing link by email.",
  subject: f => "Educator request: " + (f.course || "course") + " at " + (f.institution || "institution")
});

/* ---------- Footer year ---------- */
const yearEl = $("#year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
