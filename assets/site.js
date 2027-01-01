/*
  Builds every page from the JSON files in content/ (one per section).
  To change text, projects, timeline, articles or awards, use the admin at /admin (or edit those files).
  You should rarely need to touch this file.
*/

// ---------- helpers ----------
const esc = (s = "") =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const icon = (name, cls = "text-[18px]") => `<span class="material-symbols-outlined ${cls}" aria-hidden="true">${name}</span>`;
const ext = (url) => (/^https?:/.test(url) ? ` target="_blank" rel="noopener noreferrer"` : "");
const roleLine = (roles) => roles.join(" & ");

const SVG = {
  linkedin: `<svg class="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>`,
  github: `<svg class="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>`,
};

const PAGES = [
  { id: "home", label: "Home", href: "index.html" },
  { id: "about", label: "About", href: "about.html" },
  { id: "experience", label: "Experience", href: "experience.html" },
  { id: "projects", label: "Projects", href: "projects.html" },
  { id: "articles", label: "Articles", href: "articles.html" },
];

// ---------- dark mode ----------
function setTheme(mode) {
  document.documentElement.classList.toggle("dark", mode === "dark");
  localStorage.setItem("theme", mode);
  document.querySelectorAll("[data-theme-icon]").forEach((el) => (el.textContent = mode === "dark" ? "light_mode" : "dark_mode"));
}
const currentTheme = () => (document.documentElement.classList.contains("dark") ? "dark" : "light");

// ---------- shared pieces ----------
function header(p, page) {
  const links = PAGES.map(
    (x) => `<a href="${x.href}" class="${x.id === page ? "text-ink font-semibold" : "text-body hover:text-accent"} transition-colors"${x.id === page ? ' aria-current="page"' : ""}>${x.label}</a>`
  ).join(`<span class="text-line-strong">/</span>`);
  const mobile = PAGES.map(
    (x) => `<a href="${x.href}" class="block px-6 py-3 text-base ${x.id === page ? "text-accent font-bold" : "text-ink"}">${x.label}</a>`
  ).join("");
  return `
  <header class="w-full bg-card/90 backdrop-blur-md sticky top-0 z-50 border-b border-line">
    <div class="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
      <a class="font-black text-2xl tracking-tight text-accent flex items-center gap-1.5" href="index.html">
        <span>${esc(p.name.split(" ")[0].toUpperCase())}</span><span class="w-2 h-2 rounded-full bg-accent inline-block"></span>
      </a>
      <div class="flex items-center gap-6 text-sm font-medium">
        <nav class="hidden md:flex items-center gap-5" aria-label="Main">${links}</nav>
        <div class="flex items-center gap-2">
          <a class="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-[#0a66c2] dark:text-[#70b5f9] bg-[#0a66c2]/10 hover:bg-[#0a66c2]/20 transition-colors" href="${esc(p.socials.linkedin)}"${ext(p.socials.linkedin)} aria-label="LinkedIn profile">${SVG.linkedin}<span class="hidden lg:inline">LinkedIn</span></a>
          <a class="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-ink bg-soft hover:bg-line transition-colors" href="${esc(p.socials.github)}"${ext(p.socials.github)} aria-label="GitHub profile">${SVG.github}<span class="hidden lg:inline">GitHub</span></a>
          <button type="button" data-theme-toggle class="w-9 h-9 rounded-full border border-line bg-card text-ink hover:text-accent hover:border-accent flex items-center justify-center transition-colors" aria-label="Toggle dark mode">
            <span class="material-symbols-outlined text-[18px]" data-theme-icon aria-hidden="true">${currentTheme() === "dark" ? "light_mode" : "dark_mode"}</span>
          </button>
          <button type="button" data-menu-toggle class="md:hidden w-9 h-9 rounded-full border border-line bg-card text-ink flex items-center justify-center" aria-label="Open menu" aria-expanded="false">
            ${icon("menu")}
          </button>
        </div>
      </div>
    </div>
    <nav data-menu class="md:hidden hidden border-t border-line bg-card pb-2" aria-label="Mobile">${mobile}</nav>
  </header>`;
}

function footer(p) {
  return `
  <footer class="w-full bg-card border-t border-line pt-20 pb-12 relative overflow-hidden">
    <div class="max-w-6xl mx-auto px-6">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-12 border-b border-line">
        <div class="text-xs font-bold uppercase tracking-widest text-muted">Get in touch</div>
        <div class="flex flex-wrap items-center gap-6 text-sm font-semibold text-ink">
          <a class="flex items-center gap-2 hover:text-accent transition-colors" href="${esc(p.socials.linkedin)}"${ext(p.socials.linkedin)}>${SVG.linkedin}<span>LinkedIn</span></a>
          <a class="flex items-center gap-2 hover:text-accent transition-colors" href="${esc(p.socials.github)}"${ext(p.socials.github)}>${SVG.github}<span>GitHub</span></a>
          ${p.socials.instagram ? `<a class="flex items-center gap-2 hover:text-accent transition-colors" href="${esc(p.socials.instagram)}"${ext(p.socials.instagram)}>${icon("photo_camera")}<span>Instagram</span></a>` : ""}
          ${p.socials.x ? `<a class="flex items-center gap-2 hover:text-accent transition-colors" href="${esc(p.socials.x)}"${ext(p.socials.x)}><span class="font-black text-[15px] leading-none">𝕏</span><span>X</span></a>` : ""}
          ${p.socials.devto ? `<a class="flex items-center gap-2 hover:text-accent transition-colors" href="${esc(p.socials.devto)}"${ext(p.socials.devto)}><span class="font-black text-[11px] leading-none border-2 border-current rounded px-0.5">DEV</span><span>dev.to</span></a>` : ""}
          <a class="flex items-center gap-2 hover:text-accent transition-colors" href="mailto:${esc(p.email)}">${icon("mail")}<span>Email</span></a>
          <a class="flex items-center gap-2 hover:text-accent transition-colors" href="${esc(p.cv)}" target="_blank" rel="noopener">${icon("description")}<span>Resume</span></a>
        </div>
      </div>
      <div class="py-16 sm:py-20">
        <h2 class="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-ink leading-tight">Let's build something<br><span class="text-accent">together.</span></h2>
        <a href="mailto:${esc(p.email)}" class="inline-flex items-center gap-2 mt-8 px-6 py-3 rounded-full bg-primary text-white text-sm font-bold hover:bg-accent transition-colors shadow-md">${icon("mail", "text-[16px]")}<span>${esc(p.email)}</span></a>
      </div>
      <div class="pt-8 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">
        <p>© ${new Date().getFullYear()} ${esc(p.fullName)} • ${esc(p.location)}</p>
        <p class="text-body font-medium">Crafted with HTML, Tailwind CSS &amp; passion</p>
      </div>
    </div>
  </footer>`;
}

function sectionHead(kicker, title, sub = "") {
  return `
  <div class="mb-12 pb-4 border-b border-line">
    <p class="text-xs font-bold uppercase tracking-widest text-accent mb-1">${esc(kicker)}</p>
    <h1 class="text-3xl sm:text-5xl font-black text-ink tracking-tight">${esc(title)}</h1>
    ${sub ? `<p class="text-sm sm:text-base text-body max-w-xl leading-relaxed mt-3">${esc(sub)}</p>` : ""}
  </div>`;
}
const h2Head = (kicker, title, link) => `
  <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-10 pb-4 border-b border-line">
    <div>
      <p class="text-xs font-bold uppercase tracking-widest text-accent mb-1">${esc(kicker)}</p>
      <h2 class="text-3xl sm:text-4xl font-black text-ink tracking-tight">${esc(title)}</h2>
    </div>
    ${link ? `<a href="${link.href}" class="inline-flex items-center gap-1 text-sm font-bold text-accent hover:underline">${esc(link.label)} ${icon("arrow_forward", "text-[16px]")}</a>` : ""}
  </div>`;

// ---------- building blocks ----------
function marquee(items) {
  const row = items.map((t) => `<span class="flex items-center gap-3"><span class="text-[#ff4081]">✦</span><span>${esc(t)}</span></span>`).join("");
  return `
  <div class="w-full bg-ribbon py-3.5 overflow-hidden whitespace-nowrap select-none border-y border-white/10" aria-hidden="true">
    <div class="inline-flex items-center gap-8 pr-8 text-xs sm:text-sm font-bold uppercase tracking-widest text-white/90 animate-marquee">${row}${row}</div>
  </div>`;
}

function stackRow(stack) {
  return `
  <div class="mt-10 pt-7 border-t border-line flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
    <span class="text-[11px] font-extrabold uppercase tracking-wider text-muted">My stack</span>
    <div class="flex flex-wrap justify-center items-center gap-3">
      ${stack.map((s) => `<div class="w-11 h-11 rounded-full bg-card border border-line flex items-center justify-center text-accent font-black text-[11px] hover:scale-110 hover:border-accent transition-all" title="${esc(s.name)}">${esc(s.label)}</div>`).join("")}
    </div>
  </div>`;
}

function projectCard(pr) {
  const slug = pr.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  const visual = pr.image
    ? `<img src="${esc(pr.image)}" alt="Screenshot of ${esc(pr.title)}" loading="lazy" class="w-full h-full object-cover rounded-xl border border-line group-hover:scale-[1.02] transition-transform duration-300">`
    : `<div class="w-full h-full rounded-xl border border-line bg-card flex flex-col items-center justify-center gap-2">
         <span class="text-5xl font-black text-accent">${esc(pr.title.charAt(0))}</span>
         <span class="text-xs font-semibold text-muted">${esc(pr.title)}</span>
       </div>`;
  const main = pr.live || pr.repo;
  return `
  <article class="bg-card rounded-2xl border border-line shadow-sm overflow-hidden group hover:border-accent/50 transition-all flex flex-col">
    <div class="bg-chrome px-4 py-3 border-b border-line flex items-center justify-between gap-3">
      <div class="flex items-center gap-2 shrink-0"><span class="w-3 h-3 rounded-full bg-[#ff5f56]"></span><span class="w-3 h-3 rounded-full bg-[#ffbd2e]"></span><span class="w-3 h-3 rounded-full bg-[#27c93f]"></span></div>
      <div class="bg-card/80 px-3 py-1 rounded-md text-[11px] font-mono text-body border border-line truncate">projects/${slug}</div>
      <span class="text-[11px] font-semibold text-muted shrink-0">${pr.repo ? "Public" : "Live"}</span>
    </div>
    <div class="relative bg-soft p-6 sm:p-8 aspect-[16/10] overflow-hidden">
      ${visual}
      ${main ? `<a href="${esc(main)}"${ext(main)} class="absolute inset-0 bg-ink/20 backdrop-blur-[1px] opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity flex items-center justify-center" aria-label="Open ${esc(pr.title)}">
        <span class="bg-ribbon text-white text-xs font-bold px-4 py-2.5 rounded-full shadow-2xl flex items-center gap-2">${pr.live ? "View Live Demo" : "View Code"} ${icon("arrow_forward", "text-[14px]")}</span></a>` : ""}
    </div>
    <div class="p-6 flex flex-col justify-between flex-1">
      <div>
        <div class="flex items-start justify-between gap-3 mb-2">
          <h3 class="text-lg font-bold text-ink">${esc(pr.title)}</h3>
          <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-soft text-accent whitespace-nowrap">${esc(pr.tag)}</span>
        </div>
        <p class="text-sm text-body leading-relaxed mb-4">${esc(pr.description)}</p>
      </div>
      <div class="flex flex-wrap items-center gap-4 text-xs font-semibold text-muted pt-3 border-t border-line">
        ${pr.live ? `<a class="hover:text-accent inline-flex items-center gap-1" href="${esc(pr.live)}"${ext(pr.live)}>Live site ${icon("open_in_new", "text-[14px]")}</a>` : ""}
        ${pr.repo ? `<a class="hover:text-accent inline-flex items-center gap-1" href="${esc(pr.repo)}"${ext(pr.repo)}>GitHub ${icon("open_in_new", "text-[14px]")}</a>` : ""}
      </div>
    </div>
  </article>`;
}

function timelineItem(e, color) {
  const bullets = (e.bullets || []).filter(Boolean);
  return `
  <div class="relative">
    <div class="absolute -left-[30px] sm:-left-[43px] top-1.5 w-5 h-5 rounded-full bg-card border-4 ${color} shadow-sm"></div>
    <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-3">
      <div>
        <div class="flex flex-wrap items-center gap-2 mb-1">
          <span class="font-black text-lg sm:text-xl text-ink tracking-tight uppercase">${esc(e.title)}</span>
          ${e.current ? `<span class="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950 dark:text-emerald-300 dark:border-emerald-800">Current</span>` : ""}
        </div>
        <h3 class="text-base sm:text-lg font-bold text-accent">${esc(e.subtitle)} <span class="text-muted font-normal text-sm">• ${esc(e.kind)}</span></h3>
      </div>
      <div class="text-xs sm:text-sm font-semibold text-muted sm:text-right shrink-0"><p>${esc(e.when)}</p><p>${esc(e.location)}</p></div>
    </div>
    <p class="text-sm text-body leading-relaxed max-w-3xl ${bullets.length ? "mb-3" : ""}">${esc(e.summary)}</p>
    ${bullets.length ? `<ul class="list-disc list-inside text-sm text-body space-y-1.5 ml-1">${bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>` : ""}
  </div>`;
}
function timeline(items) {
  return `
  <div class="relative pl-6 sm:pl-10 space-y-12">
    <div class="absolute top-3 bottom-6 left-2 sm:left-3.5 border-l-2 border-dashed border-line-strong"></div>
    ${items.map((x, i) => timelineItem(x, i === 0 ? "border-accent" : "border-primary dark:border-line-strong")).join("")}
  </div>`;
}
const expItems = (list) => list.map((e) => ({ title: e.company, subtitle: e.role, kind: e.type, when: [e.start, e.end].filter(Boolean).join(" – "), current: e.current, location: e.location, summary: e.summary, bullets: e.bullets }));
const eduItems = (list) => list.map((e) => ({ title: e.school, subtitle: e.degree, kind: e.schoolFull, when: e.period, location: e.location, summary: e.summary, bullets: e.bullets }));

function awardCard(a) {
  return `
  <div class="bg-card p-6 rounded-2xl border border-line shadow-sm flex items-start gap-5 hover:border-accent/50 transition-all">
    <div class="w-12 h-12 rounded-full bg-soft flex items-center justify-center text-accent shrink-0">${icon("emoji_events", "text-[24px]")}</div>
    <div>
      <h3 class="text-lg font-bold text-ink">${esc(a.title)}</h3>
      <p class="text-sm font-semibold text-accent mb-1">${esc([a.issuer, a.year].filter(Boolean).join(" • "))}</p>
      ${a.description ? `<p class="text-sm text-body leading-relaxed">${esc(a.description)}</p>` : ""}
    </div>
  </div>`;
}

function articleCard(a) {
  return `
  <a href="${esc(a.url)}"${ext(a.url)} class="block bg-card rounded-2xl border border-line shadow-sm overflow-hidden hover:border-accent/50 transition-all group">
    ${a.cover ? `<img src="${esc(a.cover)}" alt="" loading="lazy" class="w-full aspect-[16/9] object-cover border-b border-line">` : ""}
    <div class="p-6">
      <p class="text-xs font-semibold text-muted mb-2">${esc([a.date, a.platform].filter(Boolean).join(" • "))}</p>
      <h3 class="text-lg font-bold text-ink group-hover:text-accent transition-colors mb-2">${esc(a.title)}</h3>
      <p class="text-sm text-body leading-relaxed">${esc(a.summary || "")}</p>
      <span class="inline-flex items-center gap-1 mt-4 text-sm font-bold text-accent">Read article ${icon("arrow_forward", "text-[16px]")}</span>
    </div>
  </a>`;
}

const wrap = (inner, cls = "") => `<section class="w-full py-16 sm:py-20 ${cls}"><div class="max-w-6xl mx-auto px-6">${inner}</div></section>`;

// ---------- pages ----------
const render = {
  home(d) {
    const p = d.profile;
    const award = (d.awards || []).find((a) => a.featured);
    const featured = d.projects.filter((x) => x.featured).slice(0, 4);
    const latest = expItems(d.experience).slice(0, 2);
    return `
    <section class="relative w-full overflow-hidden hero-grid-pattern pt-12 pb-20 border-b border-line">
      <div class="absolute inset-0 pointer-events-none select-none max-w-6xl mx-auto text-line-strong hidden sm:block" aria-hidden="true">
        <span class="material-symbols-outlined text-3xl absolute top-16 left-12">coffee</span>
        <span class="material-symbols-outlined text-3xl absolute top-36 left-48">fitness_center</span>
        <span class="material-symbols-outlined text-3xl absolute top-20 right-16">laptop_mac</span>
        <span class="material-symbols-outlined text-2xl absolute top-64 right-36">star</span>
        <span class="material-symbols-outlined text-3xl absolute bottom-40 left-24">code</span>
        <span class="material-symbols-outlined text-3xl absolute bottom-44 right-20">movie</span>
      </div>
      <div class="max-w-4xl mx-auto px-6 flex flex-col items-center text-center relative z-10">
        ${award ? `<div class="inline-flex flex-wrap justify-center items-center gap-2 px-4 py-1.5 rounded-full bg-card border border-line shadow-sm mb-6 text-xs sm:text-sm font-semibold slide-up-fade delay-1"><span>🏆</span><span class="text-accent font-bold">${esc(award.title)}</span>${award.issuer ? `<span class="text-line-strong">•</span><span class="text-body font-medium">${esc(award.issuer)}</span>` : ""}</div>` : ""}
        <p class="text-2xl sm:text-3xl text-ink font-medium mb-1 slide-up-fade delay-2">${esc(p.greeting)}</p>
        <h1 class="text-5xl sm:text-7xl lg:text-[84px] font-black tracking-tight text-accent leading-none mb-4 slide-up-fade delay-3">${esc(p.name)}<span class="text-ink">.</span></h1>
        <p class="text-sm sm:text-base font-bold uppercase tracking-widest text-ink mb-3 slide-up-fade delay-3">${esc(roleLine(p.roles))}</p>
        ${p.availability ? `<p class="flex items-center gap-2 text-sm text-body mb-8 slide-up-fade delay-3"><span class="relative flex w-2 h-2"><span class="absolute inline-flex w-full h-full rounded-full bg-emerald-500 opacity-60 animate-ping"></span><span class="relative inline-flex w-2 h-2 rounded-full bg-emerald-500"></span></span>${esc(p.availability)}</p>` : `<div class="mb-8"></div>`}
        <div class="relative my-4 slide-up-fade delay-4">
          <div class="bg-card p-4 pb-6 rounded-md polaroid-shadow border border-line -rotate-2 hover:rotate-0 transition-transform duration-300 w-[280px] sm:w-[340px] md:w-[360px] mx-auto">
            <div class="aspect-[3/4] w-full rounded-sm overflow-hidden bg-soft">
              <img alt="${esc(p.photoAlt)}" class="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500" src="${esc(p.photo)}">
            </div>
            <p class="pt-4 font-script text-2xl sm:text-3xl text-ink font-bold">${esc(p.photoCaption)}</p>
          </div>
          <div class="absolute -top-3 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary border-2 border-card shadow-sm"></div>
        </div>
        <p class="text-base sm:text-lg text-body max-w-xl mt-6 leading-relaxed slide-up-fade delay-5">${esc(p.tagline)}</p>
        <div class="flex flex-wrap items-center justify-center gap-3 mt-8 slide-up-fade delay-6">
          <a class="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-white text-sm font-bold hover:bg-accent transition-colors shadow-md" href="experience.html">${icon("description", "text-[16px]")}<span>View Journey &amp; CV</span></a>
          <a class="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-card text-ink border border-line hover:border-accent text-sm font-bold transition-colors shadow-sm" href="projects.html">${icon("grid_view", "text-[16px]")}<span>See my projects</span></a>
        </div>
        ${stackRow(d.stack)}
      </div>
    </section>
    ${marquee(d.highlights)}
    ${wrap(`${h2Head("Selected work", "Featured projects", { href: "projects.html", label: "All projects" })}<div class="grid grid-cols-1 lg:grid-cols-2 gap-8">${featured.map(projectCard).join("")}</div>`)}
    ${wrap(`${h2Head("Experience", "Latest journey", { href: "experience.html", label: "Full timeline & CV" })}${timeline(latest)}`, "bg-card border-y border-line")}`;
  },

  about(d) {
    const a = d.about;
    return `
    ${wrap(`${sectionHead("About me", a.heading)}
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div class="lg:col-span-7 bg-card p-8 sm:p-10 rounded-2xl border border-line shadow-sm">
          ${a.paragraphs.map((t) => `<p class="text-base sm:text-lg text-body leading-relaxed mb-6 last:mb-0">${esc(t)}</p>`).join("")}
        </div>
        <div class="lg:col-span-5 flex flex-col gap-5">
          ${a.facts.map((f) => `<div class="bg-card p-6 rounded-2xl border border-line shadow-sm flex items-center gap-5 hover:border-accent/50 transition-all group flex-1">
            <div class="w-14 h-14 rounded-full bg-soft flex items-center justify-center text-accent shrink-0 group-hover:scale-110 transition-transform">${icon(f.icon, "text-[28px]")}</div>
            <div><h3 class="text-lg font-bold text-ink mb-1">${esc(f.title)}</h3><p class="text-body text-sm sm:text-base">${esc(f.text)}</p></div></div>`).join("")}
        </div>
      </div>`, "hero-grid-pattern")}
    ${a.ladiesInTech && a.ladiesInTech.text ? wrap(`
      <div class="bg-ribbon rounded-3xl p-8 sm:p-12 text-white">
        <p class="text-xs font-bold uppercase tracking-widest text-[#ff8ab5] mb-2">The vision</p>
        <h2 class="text-3xl sm:text-4xl font-black tracking-tight mb-5">${esc(a.ladiesInTech.heading)}</h2>
        <p class="text-base sm:text-lg leading-relaxed text-white/85 max-w-3xl">${esc(a.ladiesInTech.text)}</p>
      </div>`) : ""}
    ${wrap(`${h2Head("Skills", "What I work with")}
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
        ${d.skills.map((s) => `<div class="bg-card p-6 rounded-2xl border border-line"><h3 class="text-sm font-bold uppercase tracking-wider text-muted mb-3">${esc(s.group)}</h3>
          <div class="flex flex-wrap gap-2">${s.items.map((i) => `<span class="px-3 py-1 rounded-full text-sm font-semibold bg-soft text-ink">${esc(i)}</span>`).join("")}</div></div>`).join("")}
      </div>`, "bg-card border-y border-line")}
    ${d.awards.length ? wrap(`${h2Head("Recognition", "Awards & recognition")}<div class="grid grid-cols-1 md:grid-cols-2 gap-5">${d.awards.map(awardCard).join("")}</div>`) : ""}`;
  },

  experience(d) {
    const p = d.profile;
    return `
    ${wrap(`${sectionHead("Experience", "Journey so far", "From hands-on frontend internships to community leadership and building production-ready web tools.")}
      <div class="flex flex-wrap gap-3 -mt-4 mb-12">
        <a href="${esc(p.cv)}" target="_blank" rel="noopener" class="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-white text-sm font-bold hover:bg-accent transition-colors shadow-md">${icon("visibility", "text-[16px]")}<span>View CV</span></a>
        <a href="${esc(p.cv)}" download class="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-card text-ink border border-line hover:border-accent text-sm font-bold transition-colors">${icon("download", "text-[16px]")}<span>Download PDF</span></a>
      </div>
      ${timeline(expItems(d.experience))}`, "hero-grid-pattern")}
    ${wrap(`${h2Head("Education", "Where I learn")}${timeline(eduItems(d.education))}`, "bg-card border-t border-line")}`;
  },

  projects(d) {
    return wrap(`${sectionHead("Selected work", "Projects", "Interactive web apps, hackathon builds, landing pages and experiments.")}
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">${d.projects.map(projectCard).join("")}</div>`, "hero-grid-pattern min-h-[60vh]");
  },

  articles(d) {
    const list = d.articles || [];
    const body = list.length
      ? `<div class="grid grid-cols-1 md:grid-cols-2 gap-6">${list.map(articleCard).join("")}</div>`
      : `<div class="bg-card rounded-2xl border border-dashed border-line-strong p-10 sm:p-14 text-center max-w-2xl mx-auto">
           <div class="w-14 h-14 rounded-full bg-soft text-accent flex items-center justify-center mx-auto mb-4">${icon("edit_note", "text-[28px]")}</div>
           <h2 class="text-xl font-bold text-ink mb-2">Articles are on the way</h2>
           <p class="text-body mb-6">I share notes on my tech journey, React and community building. Until they land here, you can read my posts on LinkedIn.</p>
           <a href="${esc(d.profile.socials.devto || d.profile.socials.linkedin)}"${ext(d.profile.socials.devto || d.profile.socials.linkedin)} class="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-white text-sm font-bold hover:bg-accent transition-colors"><span>${d.profile.socials.devto ? "Read on dev.to" : "Read on LinkedIn"}</span></a>
         </div>`;
    return wrap(`${sectionHead("Writing", "Articles", "Thoughts on frontend development, learning in public, and tech communities.")}${body}`, "hero-grid-pattern min-h-[60vh]");
  },
};

// ---------- boot ----------
async function boot() {
  const page = document.body.dataset.page || "home";
  let data;
  try {
    const files = ["profile", "about", "experience", "projects", "articles", "awards"];
    const parts = await Promise.all(files.map((f) => fetch(`content/${f}.json`, { cache: "no-cache" }).then((r) => r.json())));
    data = Object.assign({}, ...parts);
  } catch (err) {
    document.getElementById("app").innerHTML = `<p class="p-10 text-center text-body">Couldn't load content. If you opened this file directly, run it through a local server (e.g. VS Code Live Server).</p>`;
    console.error(err);
    return;
  }
  document.getElementById("site-header").innerHTML = header(data.profile, page);
  document.getElementById("app").innerHTML = render[page](data);
  document.getElementById("site-footer").innerHTML = footer(data.profile);

  document.querySelector("[data-theme-toggle]").addEventListener("click", () => setTheme(currentTheme() === "dark" ? "light" : "dark"));
  const menuBtn = document.querySelector("[data-menu-toggle]");
  const menu = document.querySelector("[data-menu]");
  menuBtn.addEventListener("click", () => {
    const open = menu.classList.toggle("hidden") === false;
    menuBtn.setAttribute("aria-expanded", String(open));
  });
}
boot();
