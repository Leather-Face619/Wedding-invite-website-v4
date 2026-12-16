/* =========================================================
   SHADI TALES — script.js  (GSAP + ScrollTrigger)
   ========================================================= */
(function () {
  "use strict";
  gsap.registerPlugin(ScrollTrigger);

  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const rand = (a, b) => a + Math.random() * (b - a);
  const ASSETS = "https://shaditales5.pages.dev/assets/";

  /* ---------------------------------------------------------
     CONFIG — edit here
     --------------------------------------------------------- */
  const WHATSAPP_NUMBER = ""; // e.g. "919876543210" (country code, no +). Empty = user picks a chat.
  const WEDDING = { iso: "2027-02-21T18:00:00+05:30", hours: 4, place: "The Royal Lotus Palace, Pichola Lake Road, Udaipur" };

  const EVENTS = [
    { key: "haldi",     en: "Haldi",     hi: "हल्दी",    iso: "2027-02-19T10:00:00+05:30", loc: "The Sunshine Courtyard", locHi: "द सनशाइन कोर्टयार्ड", hours: 3 },
    { key: "mehendi",   en: "Mehendi",   hi: "मेहंदी",   iso: "2027-02-19T16:00:00+05:30", loc: "The Lotus Garden",       locHi: "द लोटस गार्डन",       hours: 3 },
    { key: "sangeet",   en: "Sangeet",   hi: "संगीत",    iso: "2027-02-20T19:00:00+05:30", loc: "The Royal Ballroom",     locHi: "द रॉयल बॉलरूम",       hours: 4 },
    { key: "wedding",   en: "Wedding",   hi: "विवाह",    iso: "2027-02-21T18:00:00+05:30", loc: "The Lakeside Mandap",    locHi: "द लेकसाइड मंडप",      hours: 4 },
    { key: "reception", en: "Reception", hi: "रिसेप्शन", iso: "2027-02-22T19:00:00+05:30", loc: "The Palace Terrace",     locHi: "द पैलेस टेरेस",       hours: 4 }
  ];

  const COPY = {
    en: {
      langBtn: "हिंदी", skip: "Skip to invitation",
      tap: "Tap to light the temple",
      invited: "You are warmly invited",
      dates: "19–22 February 2027 · Udaipur",
      together: "Together with our families, we invite you to our wedding celebrations.",
      hall1: "Every step brings us closer", hall2: "to a beautiful beginning.",
      th1: "With blessings,", th2: "our story unfolds.",
      blKicker: "With the blessings of our families",
      blTitle: "A promise for a lifetime",
      bride: "Priya, daughter of Meera &amp; Rajesh Sharma",
      and: "and",
      groom: "Arjun, son of Sunita &amp; Vikram Kapoor",
      blInvite: "Invite you to share the moments, the music, and the memories that begin our forever.",
      saveDate: "Save the wedding date",
      addCal: "Add to calendar",
      rvKicker: "By the water, under the stars",
      rvTitle: "Be part of our forever",
      venue: "The Royal Lotus Palace",
      addr: "Pichola Lake Road, Udaipur, Rajasthan",
      replyBy: "Kindly reply by 10 February 2027",
      reply: "Reply to the invitation",
      directions: "Get directions",
      love: "With love, the Sharma &amp; Kapoor families",
      rsTitle: "Will you join us?",
      fName: "Your name", fReply: "Your reply", fGuests: "Guests, including you", fNote: "A note for the couple",
      yes: "Joyfully attending", no: "Regretfully unable to attend",
      wa: "Continue to WhatsApp",
      waHint: "Review your message and tap Send in WhatsApp to confirm your reply.",
      musicPlay: "Play background music", musicPause: "Pause music",
      ist: "IST", locale: "en-GB"
    },
    hi: {
      langBtn: "English", skip: "निमंत्रण पर जाएँ",
      tap: "मंदिर को रोशन करने के लिए टैप करें",
      invited: "आप सादर आमंत्रित हैं",
      dates: "19–22 फ़रवरी 2027 · उदयपुर",
      together: "अपने परिवारों के साथ हम आपको विवाह समारोहों में सादर आमंत्रित करते हैं।",
      hall1: "हर कदम हमें करीब लाता है", hall2: "एक खूबसूरत शुरुआत के।",
      th1: "आशीर्वाद के साथ,", th2: "हमारी कहानी शुरू होती है।",
      blKicker: "अपने परिवारों के आशीर्वाद से",
      blTitle: "जीवनभर का वादा",
      bride: "प्रिया, मीरा और राजेश शर्मा की पुत्री",
      and: "और",
      groom: "अर्जुन, सुनीता और विक्रम कपूर के पुत्र",
      blInvite: "हमारे नए जीवन की खुशियों, संगीत और यादों में शामिल होने के लिए आपको आमंत्रित करते हैं।",
      saveDate: "विवाह की तारीख सेव करें",
      addCal: "कैलेंडर में जोड़ें",
      rvKicker: "पानी के किनारे, सितारों के नीचे",
      rvTitle: "हमारे हमेशा का हिस्सा बनें",
      venue: "द रॉयल लोटस पैलेस",
      addr: "पिछोला लेक रोड, उदयपुर, राजस्थान",
      replyBy: "कृपया 10 फ़रवरी 2027 तक उत्तर दें",
      reply: "निमंत्रण का उत्तर दें",
      directions: "रास्ता देखें",
      love: "प्यार सहित, शर्मा और कपूर परिवार",
      rsTitle: "क्या आप हमारे साथ होंगे?",
      fName: "आपका नाम", fReply: "आपका उत्तर", fGuests: "मेहमान (आपको मिलाकर)", fNote: "दंपति के लिए संदेश",
      yes: "ख़ुशी से आ रहे हैं", no: "क्षमा करें, नहीं आ पाएंगे",
      wa: "WhatsApp पर आगे बढ़ें",
      waHint: "अपना संदेश देखें और पुष्टि के लिए WhatsApp में Send दबाएँ।",
      musicPlay: "बैकग्राउंड संगीत चलाएँ", musicPause: "संगीत रोकें",
      ist: "IST", locale: "hi-IN"
    }
  };

  let lang = "hi";
  const t = k => COPY[lang][k];

  /* ---------------- date helpers ---------------- */
  const fmt = (iso, opts) => new Intl.DateTimeFormat(t("locale"), { timeZone: "Asia/Kolkata", ...opts }).format(new Date(iso));
  const dayDate = iso => fmt(iso, { weekday: "short", day: "numeric", month: "long", year: "numeric" });
  const longDate = iso => fmt(iso, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const time = iso => fmt(iso, { hour: "numeric", minute: "2-digit", hour12: true }).replace(/\s?AM/i, " am").replace(/\s?PM/i, " pm");

  function gcal(title, iso, hours, location) {
    const s = new Date(iso), e = new Date(s.getTime() + hours * 36e5);
    const f = d => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    return "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent(title) +
      "&dates=" + f(s) + "/" + f(e) + "&location=" + encodeURIComponent(location);
  }

  /* ---------------- ceremony cards ---------------- */
  $("#cards").innerHTML = EVENTS.map((e, i) => `
    <article class="card" data-i="${i}">
      <img src="${ASSETS}${e.key}.webp" alt="${e.en} wedding illustration" ${i ? 'loading="lazy"' : ""}>
      <div class="card-text">
        <p class="card-date"></p>
        <h3 class="card-name"></h3>
        <p class="card-meta"></p>
        <a class="card-cal" href="${gcal(e.en + " — Priya & Arjun", e.iso, e.hours, e.loc + ", Udaipur")}" target="_blank" rel="noopener"></a>
      </div>
    </article>`).join("");
  $("#cerDots").innerHTML = EVENTS.map(() => "<i></i>").join("");

  // keep card text inside the cream frame at the bottom of each image (image is 1024x1536)
  function placeCardText() {
    const st = $(".cer-stage");
    const scale = Math.max(st.clientWidth / 1024, st.clientHeight / 1536);
    st.style.setProperty("--oval-y", Math.round(255 * scale) + "px");
  }
  placeCardText();
  addEventListener("resize", placeCardText);

  /* ---------------- apply language ---------------- */
  function applyLang() {
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach(el => { el.innerHTML = t(el.dataset.i18n); });
    $("#langBtn").textContent = t("langBtn");
    $("#langBtn").setAttribute("aria-label", lang === "hi" ? "Read in English" : "हिंदी में पढ़ें");
    $("#weddingDate").textContent = `${longDate(WEDDING.iso)} · ${time(WEDDING.iso)} ${t("ist")}`;
    $$(".card").forEach((c, i) => {
      const e = EVENTS[i];
      c.querySelector(".card-date").textContent = dayDate(e.iso);
      c.querySelector(".card-name").textContent = lang === "hi" ? e.hi : e.en;
      c.querySelector(".card-meta").textContent = `${time(e.iso)} ${t("ist")} · ${lang === "hi" ? e.locHi : e.loc}`;
      c.querySelector(".card-cal").textContent = t("addCal");
    });
    $("#musicLabel").textContent = t(musicOn ? "musicPause" : "musicPlay");
    ScrollTrigger.refresh();
  }
  $("#langBtn").addEventListener("click", () => {
    lang = lang === "hi" ? "en" : "hi";
    gsap.to("main, .hud", { opacity: .4, duration: .15, yoyo: true, repeat: 1 });
    applyLang();
  });
  $("#saveDate").href = gcal("Wedding — Priya & Arjun", WEDDING.iso, WEDDING.hours, WEDDING.place);

  /* ---------------- stars ---------------- */
  $$(".stars").forEach(box => {
    const n = +box.dataset.count || 30;
    for (let i = 0; i < n; i++) {
      const s = document.createElement("i");
      s.style.cssText = `left:${rand(0, 100)}%;top:${rand(0, 100)}%;--s:${rand(1, 3).toFixed(1)}px;--t:${rand(2, 5).toFixed(1)}s;--d:${-rand(0, 5).toFixed(1)}s`;
      box.appendChild(s);
    }
  });

  /* ---------------- music ---------------- */
  const music = $("#music");
  let musicOn = false;
  function setMusic(on) {
    musicOn = on;
    if (on) {
      music.volume = 0;
      music.play().then(() => gsap.to(music, { volume: .7, duration: 2 })).catch(() => { musicOn = false; syncMusic(); });
    } else {
      gsap.to(music, { volume: 0, duration: .6, onComplete: () => music.pause() });
    }
    syncMusic();
  }
  function syncMusic() {
    $("#musicBtn").classList.toggle("on", musicOn);
    $("#musicLabel").textContent = t(musicOn ? "musicPause" : "musicPlay");
  }
  $("#musicBtn").addEventListener("click", () => setMusic(!musicOn));
  document.addEventListener("visibilitychange", () => {
    if (!musicOn) return;
    document.hidden ? music.pause() : music.play().catch(() => {});
  });

  /* ---------------------------------------------------------
     1. LIGHT THE TEMPLE
     --------------------------------------------------------- */
  let lit = false;
  gsap.from("#lightBtn", { y: 30, opacity: 0, duration: 1, delay: .6, ease: "power3.out" });
  gsap.set("#entText > *", { opacity: 0, y: 24 });

  function lightTemple() {
    if (lit) return;
    lit = true;
    setMusic(true);
    gsap.timeline()
      .to("#lightBtn", { opacity: 0, scale: .9, duration: .4, onComplete: () => $("#lightBtn").remove() })
      .to("#templeLit", { opacity: 1, duration: 2, ease: "power2.inOut" }, .1)
      .fromTo("#templeLit", { filter: "brightness(1.6)" }, { filter: "brightness(1)", duration: 2.4 }, .1)
      .to(".clouds", { opacity: 1, duration: 2 }, .8)
      .to("#entText > *", { opacity: 1, y: 0, stagger: .2, duration: 1, ease: "power3.out" }, 1.2)
      .to(".hud", { opacity: 1, duration: .8 }, 1.6)
      .add(() => {
        document.body.classList.remove("locked");
        ScrollTrigger.refresh();
      }, 1.6);
  }
  $("#lightBtn").addEventListener("click", lightTemple);
  // skip link also lights the temple so the page unlocks
  $(".skip").addEventListener("click", () => { if (!lit) lightTemple(); });
  gsap.set(".hud", { opacity: 0 });

  /* ---------------------------------------------------------
     2. SCROLL SCENES (pinned)
     --------------------------------------------------------- */
  // Entrance → zoom into the temple door, fade to warm light
  gsap.timeline({
    scrollTrigger: { trigger: "#entrance", start: "top top", end: "+=140%", pin: true, scrub: 1 }
  })
    .to("#entText", { y: -90, opacity: 0, duration: .3, ease: "none" }, 0)
    .to(".clouds", { opacity: 0, yPercent: -20, duration: .4, ease: "none" }, 0)
    .to("#templeLit, .unlit", { scale: 2.6, transformOrigin: "50% 66%", duration: 1, ease: "power1.in" }, 0)
    .to("#warmOut", { opacity: 1, duration: .25, ease: "none" }, .75);

  // Hall → walk forward down the corridor
  gsap.timeline({
    scrollTrigger: { trigger: "#hall", start: "top top", end: "+=150%", pin: true, scrub: 1 }
  })
    .fromTo("#warmIn", { opacity: 1 }, { opacity: 0, duration: .18, ease: "none" }, 0)
    .fromTo("#hallImg", { scale: 1.05 }, { scale: 1.75, transformOrigin: "50% 78%", duration: 1, ease: "none" }, 0)
    .fromTo("#hallWords", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: .22, ease: "none" }, .1)
    .to("#hallWords", { opacity: 0, y: -40, duration: .2, ease: "none" }, .72);

  // Threshold → the carved doors swing open
  const petalsOn = { v: false };
  gsap.timeline({
    scrollTrigger: {
      trigger: "#threshold", start: "top top", end: "+=180%", pin: true, scrub: 1,
      onUpdate: self => togglePetals(self.progress > .45 || self.direction === 1 && self.progress > .45)
    }
  })
    .fromTo("#doorL", { rotationY: 0 }, { rotationY: -105, duration: .55, ease: "power2.inOut" }, .12)
    .fromTo("#doorR", { rotationY: 0 }, { rotationY: 105, duration: .55, ease: "power2.inOut" }, .12)
    .fromTo("#sanctArt", { scale: .8, opacity: .6 }, { scale: 1, opacity: 1, duration: .6, ease: "none" }, .15)
    .fromTo("#thWords", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .2, ease: "none" }, .62);

  // keep petals on for everything after the threshold
  ScrollTrigger.create({ trigger: "#blessings", start: "top bottom", end: "max", onToggle: s => s.isActive && togglePetals(true) });
  ScrollTrigger.create({ trigger: "#threshold", start: "top top", onLeaveBack: () => togglePetals(false) });

  // Blessings reveal
  gsap.from("#blessings .rv", {
    y: 30, opacity: 0, stagger: .1, duration: .9, ease: "power3.out",
    scrollTrigger: { trigger: "#blessings", start: "top 65%" }
  });

  // Ceremonies → cards one after another
  const cards = $$(".card"), dots = $$("#cerDots i");
  gsap.set(cards.slice(1), { opacity: 0, yPercent: 8, scale: .96 });
  const cerTl = gsap.timeline({
    scrollTrigger: {
      trigger: "#ceremonies", start: "top top", end: `+=${cards.length * 90}%`, pin: true, scrub: 1,
      onUpdate: self => {
        const idx = Math.min(cards.length - 1, Math.round(self.progress * (cards.length - 1)));
        dots.forEach((d, i) => d.classList.toggle("on", i === idx));
      }
    }
  });
  cards.forEach((c, i) => {
    if (!i) return;
    cerTl.to(cards[i - 1], { opacity: 0, scale: 1.06, duration: 1, ease: "none" }, i - 1 + .3)
         .to(c, { opacity: 1, yPercent: 0, scale: 1, duration: 1, ease: "none" }, i - 1 + .3)
         .from(c.querySelectorAll(".card-text > *"), { y: 20, opacity: 0, stagger: .1, duration: .5 }, i - 1 + .8);
  });
  cerTl.to({}, { duration: .4 });
  dots[0].classList.add("on");
  gsap.from(".card:first-child .card-text > *", {
    y: 24, opacity: 0, stagger: .12, duration: .8, ease: "power3.out",
    scrollTrigger: { trigger: "#ceremonies", start: "top 60%" }
  });

  // River → slow drift + words rise
  gsap.timeline({
    scrollTrigger: { trigger: "#river", start: "top top", end: "+=100%", pin: true, scrub: 1 }
  })
    .fromTo("#riverImg", { scale: 1.18, yPercent: 4 }, { scale: 1, yPercent: 0, duration: 1, ease: "none" }, 0)
    .from("#riverText > *", { y: 40, opacity: 0, stagger: .08, duration: .4, ease: "none" }, 0);

  // RSVP reveal
  gsap.from("#rsvp .rv", {
    y: 30, opacity: 0, stagger: .12, duration: .9, ease: "power3.out",
    scrollTrigger: { trigger: "#rsvp", start: "top 65%" }
  });

  /* ---------------------------------------------------------
     PETALS (GSAP falling loop)
     --------------------------------------------------------- */
  const petalBox = $("#petals");
  const petalColors = ["#F2A7B8", "#E8899D", "#F7C6D0", "#D9677E"];
  for (let i = 0; i < 22; i++) {
    const s = rand(8, 15);
    const el = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    el.setAttribute("viewBox", "0 0 20 20");
    el.setAttribute("width", s); el.setAttribute("height", s);
    el.innerHTML = `<path d="M10 1C15 5 15 14 10 19 5 14 5 5 10 1z" fill="${petalColors[i % 4]}" opacity=".9"/>`;
    petalBox.appendChild(el);
    fall(el, true);
  }
  function fall(el, first) {
    const W = innerWidth, H = innerHeight;
    gsap.set(el, { x: rand(0, W), y: first ? rand(-H, H) : -30, rotation: rand(0, 360) });
    gsap.to(el, {
      y: H + 40, x: "+=" + rand(-100, 100), rotation: "+=" + rand(180, 540),
      duration: rand(8, 15), ease: "none", onComplete: () => fall(el, false)
    });
  }
  function togglePetals(on) {
    if (petalsOn.v === on) return;
    petalsOn.v = on;
    gsap.to(petalBox, { opacity: on ? 1 : 0, duration: .8 });
  }

  /* ---------------------------------------------------------
     RSVP → WhatsApp
     --------------------------------------------------------- */
  const reply = $("#fReply");
  reply.addEventListener("change", () => {
    gsap.to("#guestWrap", { height: reply.value === "yes" ? "auto" : 0, opacity: reply.value === "yes" ? 1 : 0, duration: .4, overflow: "hidden" });
  });
  $("#rsvpForm").addEventListener("submit", e => {
    e.preventDefault();
    const name = $("#fName").value.trim();
    if (!name) {
      const f = $("#fName");
      f.classList.remove("shake"); void f.offsetWidth; f.classList.add("shake"); f.focus();
      return;
    }
    const yes = reply.value === "yes";
    const guests = Math.max(1, +$("#fGuests").value || 1);
    const note = $("#fNote").value.trim();
    const lines = lang === "hi"
      ? [`नमस्ते! मैं ${name} हूँ।`, yes ? `मैं प्रिया और अर्जुन के विवाह में ख़ुशी से आ रहा/रही हूँ (कुल ${guests} मेहमान)।` : "क्षमा करें, मैं विवाह में नहीं आ पाऊँगा/पाऊँगी।", note && `संदेश: ${note}`]
      : [`Namaste! This is ${name}.`, yes ? `Joyfully attending Priya & Arjun's wedding (${guests} guest${guests > 1 ? "s" : ""} including me).` : "Regretfully unable to attend the wedding.", note && `Note for the couple: ${note}`];
    const text = encodeURIComponent(lines.filter(Boolean).join("\n"));
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank", "noopener");
  });

  /* ---------------- init ---------------- */
  applyLang();
  window.scrollTo(0, 0);
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
})();
