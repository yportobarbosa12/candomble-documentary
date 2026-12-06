/* ==========================================================
   Candomblé, Roots of Fate - interactions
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

/* ---------- Two terreiros tabs ---------- */
const terreirosSection = $("#terreiros");
$$(".tab").forEach(tab => {
  tab.addEventListener("click", () => {
    const place = tab.dataset.place;
    $$(".tab").forEach(t => {
      const active = t === tab;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", active);
    });
    $$(".panel").forEach(p => p.classList.toggle("is-active", p.dataset.panel === place));
    if (terreirosSection) terreirosSection.dataset.place = place;
  });
});

/* ---------- Gallery filter ---------- */
$$(".chip").forEach(chip => {
  chip.addEventListener("click", () => {
    const filter = chip.dataset.filter;
    $$(".chip").forEach(c => c.classList.toggle("is-active", c === chip));
    $$(".gallery__item").forEach(item => {
      const tags = item.dataset.tags.split(" ");
      item.classList.toggle("is-hidden", filter !== "all" && !tags.includes(filter));
    });
  });
});

/* ---------- Glossary accordion ---------- */
$$(".acc__btn").forEach(btn => {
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

function openModal(modal) {
  if (!modal) return;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
function closeModals() {
  [videoModal, lightbox].forEach(m => {
    if (!m) return;
    m.classList.remove("is-open");
    m.setAttribute("aria-hidden", "true");
  });
  if (videoBody) videoBody.innerHTML = "";
  document.body.style.overflow = "";
}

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

$$(".gallery__item").forEach(item => {
  item.addEventListener("click", () => {
    const img = $("img", item);
    if (!img) return;
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    openModal(lightbox);
  });
});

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
function handleForm(form, noteEl, opts) {
  if (!form) return;
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const data = new FormData(form);
    const fields = Object.fromEntries(data.entries());
    const text = Object.entries(fields).map(([k, v]) => `${k}: ${v}`).join("\n");
    track(opts.event, { form: opts.event });
    if (CFG.FORM_ENDPOINT) {
      try {
        const res = await fetch(CFG.FORM_ENDPOINT, {
          method: "POST", headers: { Accept: "application/json" }, body: data
        });
        if (res.ok) { form.reset(); noteEl.textContent = opts.success; return; }
      } catch (err) { /* fall through to email */ }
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
  subject: f => "Candomblé, Roots of Fate: message from " + f.name
});
handleForm($("#requestForm"), $("#requestNote"), {
  event: "educator_request",
  success: "Thank you. Your request was received. You will get a private viewing link by email.",
  subject: f => "Educator request: " + (f.course || "course") + " at " + (f.institution || "institution")
});

/* ---------- Footer year ---------- */
const yearEl = $("#year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
