{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const still = matchMedia("(prefers-reduced-motion:reduce)").matches;
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
/* Celular: los proyectos son módulos que se abren en una ficha, en vez de anillo y lista larga. */
const phone = matchMedia("(max-width:679px)");
/* Diseño de una columna: teléfonos, tabletas y iPad grande en vertical (igual que en style.css). */
const narrow = matchMedia("(max-width:900px),(max-width:1300px) and (orientation:portrait)");
let store = {}; try { store = localStorage; } catch {}
/* Idioma inicial: 1) ?lang=es o ?lang=en en el enlace, 2) el que la persona eligió antes, 3) el país según la
   zona horaria (Latinoamérica y España: español; países de habla inglesa: inglés), 4) el idioma del navegador. */
const ZONES_ES = /^(America\/(Argentina\/.+|Buenos_Aires|Catamarca|Cordoba|Jujuy|Mendoza|Rosario|Araguaina|Asuncion|Bahia|Bahia_Banderas|Belem|Boa_Vista|Bogota|Campo_Grande|Cancun|Caracas|Chihuahua|Ciudad_Juarez|Costa_Rica|Coyhaique|Cuiaba|Eirunepe|El_Salvador|Ensenada|Fortaleza|Guatemala|Guayaquil|Havana|Hermosillo|La_Paz|Lima|Maceio|Managua|Manaus|Matamoros|Mazatlan|Merida|Mexico_City|Monterrey|Montevideo|Noronha|Ojinaga|Panama|Porto_Acre|Porto_Velho|Puerto_Rico|Punta_Arenas|Recife|Rio_Branco|Santa_Isabel|Santarem|Santiago|Santo_Domingo|Sao_Paulo|Tegucigalpa|Tijuana)|Africa\/Ceuta|Africa\/Malabo|Atlantic\/Canary|Europe\/Madrid|Pacific\/Easter|Pacific\/Galapagos)$/;
const ZONES_EN = /^(America|US|Canada|Australia)\/|^(Europe\/(London|Dublin|Belfast|Jersey|Guernsey|Isle_of_Man|Gibraltar)|Pacific\/(Auckland|Honolulu|Chatham|Guam)|Atlantic\/Bermuda)$/;
function firstLang() {
  const asked = new URLSearchParams(location.search).get("lang") || store.lang;
  if (asked === "en" || asked === "es") return asked === "en" ? 1 : 0;
  let zone = ""; try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch {}
  if (ZONES_ES.test(zone)) return 0;
  if (ZONES_EN.test(zone)) return 1;
  return navigator.language.startsWith("es") ? 0 : 1;
}
let L = firstLang();
const t = v => Array.isArray(v) ? v[L] : v;
const N = PROJECTS.length, STEP = 2 * Math.PI / N;
let area = 0, front = -1, angle = 0, target = 0, cards = [];

const videoTag = (base, ratio) => `<video src="${base}.mp4" data-poster="${base}.jpg" style="aspect-ratio:${ratio}" muted loop playsinline preload="none"></video><button class="toggle" type="button" aria-label="${t(T.play)}">▶</button>`;

function media(p) {
  if (p.chat) return `<div class="shot phone">${videoTag("assets/video/hunter-demo", "540/1092")}</div>`;
  if (p.flow) return `<ol class="flow">${FLOW.map(x => `<li>${esc(t(x))}</li>`).join("")}</ol>`;
  if (p.pipe) return `<ol class="pipe">${PIPE.map(([a, b, c]) => `<li><b>${esc(t(a))}</b><p>${esc(t(c))}</p><span>${esc(b)}</span></li>`).join("")}</ol>`;
  const inner = p.media.video ? videoTag(p.media.video, p.ratio) : `<img src="${p.media.img}" style="aspect-ratio:${p.ratio}" loading="lazy" alt="${esc(p.name)}: ${esc(t(p.title))}">`;
  return `<div class="shot">${inner}</div>`;
}

const chip = p => `<span class="chip is-${p.state}">${esc(t(STATES[p.state][0]))}</span>`;
/* El botón ámbar existe solo si hay algo que probar o ver. */
function demoBtn(p) {
  const label = STATES[p.state][1];
  if (!label) return "";
  if (p.state === "video") return `<button class="btn demo" type="button" data-play="assets/video/hunter-demo">▶ ${esc(t(label))}</button>`;
  return `<a class="btn demo" href="${p.demo}" target="_blank" rel="noopener" aria-label="${esc(t(label))}: ${esc(t(p.name))} (${esc(t(T.newTab))})">${esc(t(label))} <span class="arr">↗</span></a>`;
}

function card(p, i) {
  const cover = p.demo ? `<a class="cover" href="${p.demo}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true"></a>` : "";
  const pic = `<div class="pic">${media(p)}${cover}</div>`;
  return `<article class="item ${i === 0 || p.wide ? "wide" : ""}" id="${p.id}" style="--b:${p.bg}"><div class="pad">${pic}</div>
    <div class="txt">${chip(p)}<h3>${esc(t(p.name))}</h3><p class="solves">${esc(t(p.solves))}</p>
    ${p.tries.length ? `<b class="tl">${esc(t(p.chat ? T.willSee : p.demo ? T.canTry : T.does))}</b><ul class="tries">${p.tries.map(x => `<li>${esc(t(x))}</li>`).join("")}</ul>` : ""}
    <div class="go">${demoBtn(p)}${p.links.map(([a, u]) => `<a class="link" href="${u}" target="_blank" rel="noopener">${esc(t(a))}</a>`).join("")}</div>
    <p class="note">${esc(t(p.note))}</p>
    <details><summary>${esc(t(T.how))}</summary><p class="tag">${esc(t(p.tag))}</p><p>${esc(t(p.problem))}</p><p>${esc(t(p.solved))}</p>
    ${p.chat ? `<ul class="log">${TOOLS.map(([n, c]) => `<li><code>${n}</code> ${esc(t(c))}</li>`).join("")}</ul>` : ""}
    <ul class="tech">${p.tech.map(x => `<li>${esc(x)}</li>`).join("")}</ul></details></div></article>`;
}

/* Un ícono por área, en el mismo orden de SKILLS. */
const AREA = [
  "M20 12a7 7 0 0 1-7 7H4l2-3a7 7 0 0 1-1-4 7 7 0 0 1 7-7M18 2l.9 2.6L21.500 5.500l-2.600.900L18 9l-.900-2.600L14.500 5.500l2.600-.900zM9.500 12h.01M13.500 12h.01",
  "M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01M12 7h5M12 17h5",
  "M3 4h18v16H3zM3 9h18M9 9v11",
  "M4 6c0-4 16-4 16 0s-16 4-16 0v12c0 4 16 4 16 0V6M4 12c0 4 16 4 16 0",
  "M7 18a4.500 4.500 0 0 1-.500-9 6 6 0 0 1 11.500 1.500A3.800 3.800 0 0 1 17.500 18M12 21v-8M9 15.500l3-3 3 3",
  "M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0zM5 11a7 7 0 0 0 14 0M12 18v3"
];
/* Habilidades: cada área enlaza a los proyectos donde se ve. */
function drawSkills() {
  $("#tabs").innerHTML = SKILLS.map(([a], i) => `<button type="button" role="tab" id="tab${i}" aria-controls="panel" aria-selected="${i === area}" tabindex="${i === area ? 0 : -1}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${AREA[i]}"/></svg><span>${esc(t(a))}</span></button>`).join("");
  const [, what, tools, ids] = SKILLS[area];
  $("#panel").setAttribute("aria-labelledby", "tab" + area);
  $("#panel").innerHTML = `<p>${esc(t(what))}</p><ul class="tools">${tools.map(x => `<li>${esc(x)}</li>`).join("")}</ul><div class="seen"><span>${esc(t(T.seen))}</span>${ids.map(id => `<a href="#${id}">${esc(t(PROJECTS.find(p => p.id === id).name))}</a>`).join("")}</div>`;
}
$("#tabs").onclick = e => { const i = $$("#tabs button").indexOf(e.target.closest("button")); if (i >= 0) { area = i; drawSkills(); $("#tab" + i).focus(); } };
$("#tabs").onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { area = (area + d + SKILLS.length) % SKILLS.length; drawSkills(); $("#tab" + area).focus(); } };

/* El cargo se escribe solo, como en la primera versión del sitio. */
let timer;
function typeRoles() {
  clearTimeout(timer);
  const el = $("#typed"); let i = 0, n = t(ROLES[0]).length, dir = -1;
  el.textContent = t(ROLES[0]);
  if (still) return;
  const tick = () => {
    const w = t(ROLES[i]); n += dir; el.textContent = w.slice(0, n);
    let wait = dir > 0 ? 70 : 35;
    if (dir > 0 && n >= w.length) { dir = -1; wait = 2200; }
    else if (dir < 0 && n <= 0) { dir = 1; i = (i + 1) % ROLES.length; wait = 250; }
    timer = setTimeout(tick, wait);
  };
  timer = setTimeout(tick, 2500);
}

/* Escena inicial: la figura completa se acerca hasta el retrato mientras se baja. */
const full = $("#full"), face = $("#face"), hello = $("#hello"), about = $("#about"), campus = $("#campus"), seal = $("#seal"), scene = $(".scene");
const lerp = (a, b, k) => a + (b - a) * k, span = (p, a, b) => Math.max(0, Math.min(1, (p - a) / (b - a)));
function layer(e, o) { e.style.opacity = o; e.style.visibility = o < .02 ? "hidden" : "visible"; }
function drawScene() {
  const p = span(-scene.getBoundingClientRect().top, 0, scene.offsetHeight - innerHeight);
  if (p >= 1 && drawScene.done) return; drawScene.done = p >= 1;
  let k = span(p, .12, .66); k = still ? +(k > .5) : k * k * (3 - 2 * k);
  const fw = full.offsetWidth, fh = full.offsetHeight, gw = face.offsetWidth, gh = face.offsetHeight;
  const ax = full.offsetLeft - fw / 2 + fw * .575, ay = full.offsetTop + fh * .08;
  const bx = face.offsetLeft + gw * .55, by = face.offsetTop + gh * .27, S = gh * .545 / (fh * .16);
  const s = lerp(1, S, k), x = lerp(ax, bx, k), y = lerp(ay, by, k), mix = span(k, .62, .84);
  full.style.transform = `translate(${x - ax}px,${y - ay}px) scale(${s})`;
  face.style.transform = `translate(${x - bx}px,${y - by}px) scale(${s / S})`;
  face.style.maskImage = face.style.webkitMaskImage = k < .99 ? 'linear-gradient(#000 60%,transparent 97%)' : 'none';
  layer(full, 1 - span(k, .78, .92)); layer(face, mix);
  const out = span(k, .05, .35), inn = span(k, .6, .95);
  layer(hello, 1 - out); hello.style.transform = `translateY(${-50 * out}px)`;
  layer(about, inn); about.style.transform = `translateY(${50 * (1 - inn)}px)`;
  /* El campus queda suave detrás del texto; el sello sale de la foto y termina a un costado, cortado por el borde: centrado en la cabeza parecía una aureola. */
  const small = narrow.matches, go = span(k, .15, .95);
  layer(campus, lerp(1, small ? .12 : .5, span(k, .25, .85))); campus.style.transform = `scale(${1 + k * .12})`;
  campus.style.setProperty("--m", 1 - span(k, .2, .6));
  const W = campus.offsetWidth, H = campus.offsetHeight, c = Math.max(W / 1920, H / 1080), d = seal.offsetWidth;
  const px = campus.offsetLeft + (W - 1920 * c) * (small ? .83 : .5) + 1503 * c, py = campus.offsetTop + (H - 1080 * c) / 2 + 187 * c;
  const size = lerp(362 * c, small ? Math.min(innerWidth * .74, 420) : innerHeight * .78, go);
  const ex = innerWidth * (small ? .95 : .985), ey = small ? 150 : innerHeight * .36;
  layer(seal, span(k, .12, .4) * (small ? .34 : .7));
  seal.style.transform = `translate(${lerp(px, ex, go) - d / 2}px,${lerp(py, ey, go) - d / 2}px) scale(${size / d})`;
}
const marks = ["inicio", "sobre", "proyectos", "habilidades", "video", "contacto"].map(id => document.getElementById(id));
let lit = -1;
function drawNav() {
  let on = 0; marks.forEach((m, i) => { if (m.getBoundingClientRect().top < innerHeight * .4) on = i; });
  if (on === lit) return; lit = on;
  $$("#side a").forEach((a, i) => { a.classList.toggle("on", i === on); i === on ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"); });
}
let queued = false;
addEventListener("scroll", () => { if (queued) return; queued = true; requestAnimationFrame(() => { queued = false; drawScene(); drawNav(); }); }, { passive: true });
addEventListener("resize", () => { drawScene.done = false; drawScene(); });
addEventListener("load", () => { drawScene.done = false; drawScene(); });

/* Reproductor: abre el video con controles, se cierra con Esc, con la X o tocando fuera. */
const player = $("#player"), pv = player.querySelector("video");
addEventListener("click", e => {
  const b = e.target.closest?.("[data-play]");
  if (b) { pv.src = b.dataset.play + ".mp4"; player.showModal(); pv.play().catch(() => {}); }
  else if (e.target === player || e.target.id === "closeP") player.close();
});
player.addEventListener("close", () => { pv.pause(); pv.removeAttribute("src"); pv.load(); });

/* Ficha del proyecto: mueve la tarjeta real a la ventana y la devuelve a su lugar al cerrar. */
const sheet = $("#sheet"), slot = document.createComment("");
let shown = -1;
function putBack() { if (slot.parentNode) slot.replaceWith($("#sheetBody").firstElementChild); }
function openSheet(i) {
  putBack();
  shown = (i + N) % N;
  const el = document.getElementById(PROJECTS[shown].id);
  el.before(slot); $("#sheetBody").append(el);
  $("#sheetNo").textContent = `${shown + 1} ${t(T.of)} ${N}`;
  if (!sheet.open) sheet.showModal();
  track("ficha-" + PROJECTS[shown].id, "Ficha en celular: " + [PROJECTS[shown].name].flat()[0]);
  $("#sheetBody").scrollTop = 0;
}
$("#sPrev").onclick = () => openSheet(shown - 1);
$("#sNext").onclick = () => openSheet(shown + 1);
$("#sClose").onclick = () => sheet.close();
sheet.addEventListener("click", e => { if (e.target === sheet) sheet.close(); });
sheet.addEventListener("close", putBack);
addEventListener("click", e => {
  const a = phone.matches && e.target.closest?.('a[href^="#"]');
  if (!a) return;
  const id = a.hash.slice(1), i = PROJECTS.findIndex(p => p.id === id);
  if (i >= 0) { e.preventDefault(); openSheet(i); }
  else if (id === "demos") { e.preventDefault(); $("#proyectos").scrollIntoView(); }
});
phone.addEventListener("change", () => { sheet.close(); putBack(); render(); if (inView && !still) requestAnimationFrame(loop); });

/* Al acercarse a un enlace externo se abre la conexión, para que el demo cargue antes. */
const warm = new Set();
for (const ev of ["pointerover", "touchstart", "focusin"]) addEventListener(ev, e => {
  const a = e.target.closest?.('a[href^="http"]');
  if (!a || warm.has(a.origin)) return;
  warm.add(a.origin);
  document.head.append(Object.assign(document.createElement("link"), { rel: "preconnect", href: a.origin }));
}, { passive: true });

/* Conteo de clics en GoatCounter: sin cookies ni datos personales. Si está bloqueado, la página sigue igual. */
const track = (path, title) => { try { window.goatcounter?.count?.({ path, title, event: true }); } catch {} };
addEventListener("click", e => {
  const a = e.target.closest?.("a[href],[data-play]");
  if (!a) return;
  if (a.id === "cv") return track("cv-" + (L ? "en" : "es"), "Descarga del CV en " + (L ? "inglés" : "español"));
  if (a.dataset.play) return track("video-hunter", "Video de Hunter Bot");
  const p = PROJECTS.find(p => p.demo && a.href === new URL(p.demo).href);
  if (p) return track("demo-" + p.id, "Demo: " + [p.name].flat()[0]);
  if (a.protocol === "mailto:") return track("contacto-correo", "Clic en el correo");
  if (a.hostname === "wa.me") return track("contacto-whatsapp-icono", "Clic en el ícono de WhatsApp");
  if (/^https?:$/.test(a.protocol) && a.hostname !== location.hostname) track("enlace-" + a.hostname.replace("www.", ""), "Enlace a " + a.hostname);
}, true);
/* Una vez por visita: en qué idioma se abrió y desde qué zona (ej. idioma-es/America/Guayaquil). Espera a que cargue el contador. */
let tries = 0;
const langTimer = setInterval(() => {
  if (++tries > 20) return clearInterval(langTimer);
  if (!window.goatcounter?.count) return;
  clearInterval(langTimer);
  try { if (sessionStorage.seen) return; sessionStorage.seen = 1; } catch {}
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || "sin-zona";
  track(`idioma-${L ? "en" : "es"}/${zone}`, `Abrió en ${L ? "inglés" : "español"} desde ${zone.split("/").pop().replace(/_/g, " ")}`);
}, 700);
addEventListener("toggle", e => { const c = e.target.open && e.target.closest?.(".item"); if (c) track("detalle-" + c.id, "Abrió «Cómo lo resolví»: " + c.id); }, true);

/* Contacto: el tema escribe el mensaje; si la persona ya escribió algo propio, no se borra. */
const msg = $("#fmsg");
let topic = -1;
const own = () => msg.value.trim() && !TOPICS.some(([, b]) => b.includes(msg.value.trim()));
function drawTopics() {
  if (topic >= 0 && !own()) msg.value = t(TOPICS[topic][1]);
  $("#topics").innerHTML = TOPICS.map(([a], i) => `<button type="button" data-i="${i}" aria-pressed="${i === topic}">${esc(t(a))}</button>`).join("");
}
$("#topics").onclick = e => {
  const b = e.target.closest("button"); if (!b) return;
  const i = +b.dataset.i, text = t(TOPICS[i][1]);
  if (own()) msg.value = msg.value.trim() + "\n" + text; else msg.value = text;
  topic = i;
  $$("#topics button").forEach((x, k) => x.setAttribute("aria-pressed", k === i));
};
$("#form").onsubmit = e => {
  e.preventDefault();
  const n = $("#fname").value.trim(), m = msg.value.trim() || (L ? "I saw your portfolio and would like to talk." : "Vi tu portafolio y me gustaría conversar.");
  track("contacto-whatsapp-formulario", "Envió el formulario por WhatsApp");
  open("https://wa.me/593962206252?text=" + encodeURIComponent(L ? `Hi Kerly${n ? `, I'm ${n}` : ""}. ${m}` : `Hola Kerly${n ? `, soy ${n}` : ""}. ${m}`), "_blank", "noopener");
};

/* Las portadas de los videos se piden poco antes de verse. */
const near = new IntersectionObserver(es => es.forEach(({ target: v, isIntersecting }) => { if (isIntersecting) { v.poster = v.dataset.poster; near.unobserve(v); } }), { rootMargin: "900px" });

/* La frase de la pared se enciende cuando se ve. */
new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("is-on"); o.disconnect(); } }), { threshold: .6 }).observe($(".verse"));
/* Videos: se reproducen solos al verse, salvo si la persona los pausó o pidió menos movimiento. */
const seeVideo = new IntersectionObserver(es => es.forEach(({ target: v, isIntersecting }) => {
  if (!isIntersecting) v.pause(); else if (!still && !v.dataset.stop) v.play().catch(() => {});
}), { threshold: .35 });

/* Videos editados: un solo reproductor; al terminar uno, sigue el próximo. */
const reel = $("#reel"), reelBtn = $("#reelBtn");
let clip = 0;
const reelText = () => reelBtn.textContent = reel.paused ? "▶ " + t(T.play) : "❚❚ " + t(T.pause);
function drawClips() {
  $("#clips").innerHTML = CLIPS.map(([f, a, b], i) => `<li><button type="button" data-i="${i}" aria-current="${i === clip}"><img src="assets/video/${f}.jpg" alt="" loading="lazy"><span><b>${esc(t(a))}</b>${esc(t(b))}</span><i></i></button></li>`).join("");
  reel.setAttribute("aria-label", t(CLIPS[clip][1]));
  reelText();
}
function setClip(i, play) {
  clip = i;
  const f = "assets/video/" + CLIPS[i][0];
  reel.poster = f + ".jpg"; reel.src = f + ".mp4";
  $("#screen").style.setProperty("--p", `url("${new URL(f + ".jpg", document.baseURI)}")`);
  $$("#clips button").forEach((b, k) => { b.setAttribute("aria-current", k === i); b.lastElementChild.style.transform = ""; });
  reel.setAttribute("aria-label", t(CLIPS[i][1]));
  if (play) { reel.dataset.stop = ""; reel.play().catch(() => {}); }
}
$("#clips").onclick = e => { const b = e.target.closest("button"); if (!b) return; setClip(+b.dataset.i, true); if ($("#screen").getBoundingClientRect().top < 0) $("#screen").scrollIntoView({ block: "start" }); };
reelBtn.onclick = () => { if (reel.paused) { reel.dataset.stop = ""; reel.play(); } else { reel.dataset.stop = "1"; reel.pause(); } };
reel.onplay = reel.onpause = reelText;
reel.onended = () => setClip((clip + 1) % CLIPS.length, true);
reel.ontimeupdate = () => { const i = $(`#clips [data-i="${clip}"] i`); if (i && reel.duration) i.style.transform = `scaleX(${reel.currentTime / reel.duration})`; };
setClip(0, false); seeVideo.observe(reel);

function render() {
  document.documentElement.lang = L ? "en" : "es";
  $$("[data-t]").forEach(e => e.textContent = t(T[e.dataset.t]));
  $$("[data-alt]").forEach(e => e.alt = t(T[e.dataset.alt]));
  $$("[data-aria]").forEach(e => e.setAttribute("aria-label", t(T[e.dataset.aria])));
  $$(".lang button").forEach(b => { b.classList.toggle("on", +b.dataset.l === L); b.setAttribute("aria-pressed", +b.dataset.l === L); });
  $("#facts").innerHTML = FACTS.map(([a, b]) => `<div><dt>${esc(t(a))}</dt><dd>${esc(t(b))}</dd></div>`).join("");
  $("#proList").innerHTML = PRO.map(([a, b]) => `<li><b>${esc(t(a))}</b>${esc(t(b))}</li>`).join("");
  $("#studyList").innerHTML = STUDY.map(([a, b, url, see]) => `<li><b>${esc(t(a))}</b>${esc(t(b))}${url ? `<a class="cert" href="${url}" target="_blank" rel="noopener" aria-label="${esc(t(see))}: ${esc(t(a))}">${esc(t(see))} <span aria-hidden="true">↗</span></a>` : ""}</li>`).join("");
  $$("[data-ph]").forEach(e => e.placeholder = t(T[e.dataset.ph]));
  drawSkills(); drawTopics(); typeRoles();
  const cv = `CV_Kerly_Cervantes_${L ? "EN" : "ES"}.pdf`;
  $("#cv").href = "assets/cv/" + cv; $("#cv").download = cv; $("#cv").hreflang = L ? "en" : "es"; $("#cv").setAttribute("aria-label", t(T.cv) + " (PDF)"); $("#cv").title = t(T.cv) + " (PDF)";

  $("#live").innerHTML = PROJECTS.filter(p => p.state === "live").map(card).join("");
  $("#also").innerHTML = PROJECTS.filter(p => p.state !== "live").map(card).join("");

  drawClips();
  $("#moreList").innerHTML = MORE.map(([a, b, u]) => {
    const body = `<p>${esc(t(b))}</p>${u ? `<a href="${u}" target="_blank" rel="noopener">GitHub</a>` : ""}`;
    return phone.matches ? `<li><details name="mas"><summary><h3>${esc(t(a))}</h3></summary>${body}</details></li>` : `<li><h3>${esc(t(a))}</h3>${body}</li>`;
  }).join("");
  $("#mods").innerHTML = PROJECTS.map(p => `<li><a class="mod" href="#${p.id}" role="button" aria-haspopup="dialog"><span class="mod-pic" style="background:${p.bg};color:${p.accent}">${p.thumb ? `<img src="${p.thumb}" alt="" loading="lazy">` : `<b aria-hidden="true">${p.mini}</b>`}</span><span class="mod-txt"><b>${esc(t(p.name))}</b><small class="is-${p.state}">${esc(t(STATES[p.state][0]))}</small></span></a></li>`).join("");

  $("#ring").innerHTML = phone.matches ? "" : PROJECTS.map(p => `<a class="card" href="#${p.id}" draggable="false" tabindex="-1" style="background:${p.bg};color:${p.ink}">${p.thumb ? `<img src="${p.thumb}" alt="${esc(t(p.name))}" draggable="false" loading="lazy" decoding="async">` : `<b>${esc(t(p.name))}</b>`}<i></i></a>`).join("");
  cards = $$(".card"); front = -1;

  $$(".shot video").forEach(v => {
    const b = v.nextElementSibling;
    b.onclick = () => { if (v.paused) { delete v.dataset.stop; v.play(); } else { v.dataset.stop = 1; v.pause(); } };
    v.onplay = () => { b.textContent = "❚❚"; b.setAttribute("aria-label", t(T.pause)); };
    v.onpause = () => { b.textContent = "▶"; b.setAttribute("aria-label", t(T.play)); };
    seeVideo.observe(v); near.observe(v);
  });
  place(); drawScene.done = false; drawScene(); drawNav();
}

/* Anillo 3D: las tarjetas pasan por detrás y por delante de la figura. */
function place() {
  const big = matchMedia("(min-width:3200px) and (min-height:1200px)").matches ? 1.8 : matchMedia("(min-width:2200px) and (min-height:900px)").matches ? 1.3 : 1;
  const w = innerWidth, R = narrow.matches ? Math.min(w * .36, 300) : Math.min(w * .19, 390 * big);
  cards.forEach((c, i) => {
    const a = i * STEP + angle, z = Math.cos(a), x = Math.sin(a) * R, s = .62 + (z + 1) * .23;
    c.style.transform = `translate(-50%,-50%) translate(${x}px,${z * 78 * big}px) perspective(900px) rotateY(${Math.sin(a) * 38}deg) scale(${s})`;
    c.style.zIndex = z > 0 ? 31 + Math.round(z * 8) : 10 + Math.round(z * 8);
    c.lastElementChild.style.opacity = z > 0 ? 0 : -z * .55;
  });
  const k = ((Math.round(-angle / STEP) % N) + N) % N;
  if (k === front) return;
  front = k;
  cards.forEach((c, i) => c.classList.toggle("is-front", i === k));
  const p = PROJECTS[k], n = $("#ringName");
  n.textContent = t(p.name); n.href = "#" + p.id;
  $("#ringGo").innerHTML = `${chip(p)}<p>${esc(t(p.solves))}</p>${demoBtn(p) || `<a class="btn ghost" href="#${p.id}">${esc(t(T.how))}</a>`}`;
}

addEventListener("resize", () => { place(); });

const stage = $("#stage"), fig = $("#figure");
let drag = null, moved = 0, hold = 0, inView = false, last = 0;
const snap = () => { target = Math.round(target / STEP) * STEP; hold = performance.now() + 5000; };
const go = d => { target = (Math.round(target / STEP) + d) * STEP; hold = performance.now() + 7000; if (still) { angle = target; place(); } };
$("#prev").onclick = () => go(1);
$("#next").onclick = () => go(-1);
stage.addEventListener("pointerdown", e => { drag = e.clientX; moved = 0; });
addEventListener("pointermove", e => {
  if (drag !== null) { const d = e.clientX - drag; drag = e.clientX; moved += Math.abs(d); target += d * .006; hold = performance.now() + 5000; if (still) { angle = target; place(); } }
  else if (!still && inView && e.pointerType === "mouse") fig.style.transform = `translateX(${(e.clientX / innerWidth - .5) * -16}px)`;
});
for (const ev of ["pointerup", "pointercancel"]) addEventListener(ev, () => { if (drag !== null) { drag = null; snap(); if (still) { angle = target; place(); } } });
stage.addEventListener("click", e => { if (moved > 8) { e.preventDefault(); e.stopPropagation(); } }, true);

const seeHero = new IntersectionObserver(([e]) => { const was = inView; inView = e.isIntersecting; if (inView && !was && !still) requestAnimationFrame(loop); });
seeHero.observe($(".orbit"));
function loop(now) {
  if (!inView || phone.matches) { last = 0; return; }
  const dt = Math.min(50, last ? now - last : 16); last = now;
  if (drag === null && now > hold) target -= dt * .00016;
  angle += (target - angle) * (1 - Math.exp(-dt / 140));
  place(); requestAnimationFrame(loop);
}

$(".lang").onclick = e => { const v = e.target.dataset.l; if (v === undefined) return; if (+v !== L) track("idioma-cambio-" + (+v ? "en" : "es"), "Cambió a " + (+v ? "inglés" : "español")); L = +v; try { localStorage.lang = L ? "en" : "es"; } catch {} render(); };
render();
const start = PROJECTS.findIndex(p => "#" + p.id === location.hash);
if (phone.matches && start >= 0) { $("#proyectos").scrollIntoView(); openSheet(start); }
else if (phone.matches && location.hash === "#demos") $("#proyectos").scrollIntoView();
else if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
