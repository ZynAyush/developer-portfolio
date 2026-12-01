import { projects, profile } from './data.js';

const app = document.querySelector('#app');
const path = location.pathname.replace(/\/+$/, '') || '/';
const themes = ['dark', 'light', 'oled'];
const themeLabels = { dark: 'Dark', light: 'Light', oled: 'OLED' };

const e = value => String(value).replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[character]));

function applyTheme(theme) {
  const selected = themes.includes(theme) ? theme : 'dark';
  document.documentElement.dataset.theme = selected;
  try { localStorage.setItem('portfolio-theme', selected); } catch {}
  const button = document.querySelector('[data-theme-toggle]');
  if (button) {
    button.textContent = selected === 'dark' ? '◐ Dark' : selected === 'light' ? '☼ Light' : '◉ OLED';
    button.setAttribute('aria-label', 'Theme: ' + themeLabels[selected] + '. Click to change theme.');
  }
}

function themeButton() {
  return '<button class="icon-button theme-toggle" data-theme-toggle type="button" aria-label="Change theme">◐ Dark</button>';
}

function sidebar(active = 'home') {
  return `
    <aside class="sidebar" id="site-sidebar">
      <a class="side-brand" href="/">AYUSH<span>.</span></a>
      <div class="side-label">NAVIGATION</div>
      <nav class="side-nav" aria-label="Main navigation">
        <a class="side-link ${active === 'home' ? 'active' : ''}" href="/">⌂ <span>Home</span></a>
        <a class="side-link" href="/#work">▦ <span>Projects</span></a>
        <a class="side-link" href="https://zynayush.github.io/docs/docs/" target="_blank" rel="noreferrer">▤ <span>Documentation</span></a>
        <a class="side-link" href="/#about">◉ <span>About</span></a>
        <a class="side-link ${active === 'community' ? 'active' : ''}" href="/community/">◎ <span>Community</span></a>
        <a class="side-link" href="/#faq">? <span>FAQ</span></a>
      </nav>
      <div class="sidebar-bottom">
        <span class="side-label">ELSEWHERE</span>
        <a class="side-link" href="${profile.github}" target="_blank" rel="noreferrer">↗ <span>GitHub</span></a>
        <a class="side-link" href="${profile.modrinth}" target="_blank" rel="noreferrer">↗ <span>Modrinth</span></a>
      </div>
    </aside>
    <button class="sidebar-scrim" data-sidebar-close aria-label="Close navigation"></button>`;
}

function topbar() {
  return `
    <header class="topbar">
      <button class="icon-button menu-toggle" data-menu-toggle aria-label="Open navigation">☰</button>
      <a class="brand" href="/">AYUSH<span>.</span></a>
      <div class="topbar-actions">
        <label class="search-box"><span>⌕</span><input id="site-search" type="search" placeholder="Search projects… ( / )" autocomplete="off"><kbd>/</kbd></label>
        ${themeButton()}
      </div>
    </header>`;
}

function projectCard(project, index) {
  return `
    <article class="card reveal" data-searchable="${e([project.name, project.category, project.description, project.status].join(' ').toLowerCase())}">
      <div class="card-top"><span class="tag">${e(project.category)}</span><span class="subtle">${e(project.version)}</span></div>
      <h3>${e(project.name)}</h3><p>${e(project.description)}</p>
      <div class="card-foot"><span>${e(project.status)}</span><a class="doc-link" href="${e(project.docsUrl)}" target="_blank" rel="noreferrer">Docs ↗</a><a class="arrow" href="${e(project.url)}" target="_blank" rel="noreferrer" aria-label="Open ${e(project.name)}">↗</a></div>
    </article>`;
}

function faqItems() {
  return [
    ['What do you build?', 'Minecraft plugins, Fabric mods, Discord integrations and practical developer tools.'],
    ['Where can I find your projects?', 'Each project card links to its Modrinth listing or source repository. Use its Documentation link for installation, compatibility and usage guides.'],
    ['Can I contribute or collaborate?', 'Yes. Open an issue or discussion on GitHub with a clear description of what you have in mind.'],
    ['Where is the Discord community invite?', 'The community page is ready. A verified invite link will be added once the server invite is provided.']
  ];
}

function shell(content, active) {
  app.innerHTML = `
    <div class="site-layout">
      ${sidebar(active)}
      <div class="site-main">
        ${topbar()}
        <main>${content}</main>
        <footer class="footer"><div class="footer-inner"><span>© ${new Date().getFullYear()} Ayush Singh · Built with intent.</span><span><a href="${profile.github}">GitHub</a> · <a href="${profile.modrinth}">Modrinth</a> · <a href="/community/">Community</a></span></div></footer>
      </div>
    </div>
    <button class="back-top" data-back-top aria-label="Back to top" title="Back to top">↑</button>`;
  wireShared();
}

function home() {
  const faq = faqItems().map(([question, answer]) => `
    <details class="faq-item reveal"><summary>${e(question)}<span>＋</span></summary><p>${e(answer)}</p></details>`).join('');
  shell(`
    <section class="hero shell">
      <div class="eyebrow"><span class="status-dot"></span> Independent developer · Minecraft ecosystem</div>
      <h1>Build things that<br><span>players remember.</span></h1>
      <p class="hero-copy">${profile.bio}</p>
      <div class="actions"><a class="btn primary" href="#work">Explore projects ↘</a><a class="btn" href="${profile.github}" target="_blank" rel="noreferrer">View GitHub ↗</a></div>
      <div class="hero-meta">
        <div class="metric"><strong>06</strong><small>Selected projects</small></div><div class="metric"><strong>Java</strong><small>Primary language</small></div><div class="metric"><strong>MC 26.x</strong><small>Current ecosystem</small></div><div class="metric"><strong>Open</strong><small>Collaboration</small></div>
      </div>
    </section>
    <section class="section shell" id="focus">
      <div class="section-head"><div><div class="kicker">The work</div><h2>From server-side systems<br>to player experiences.</h2></div><p class="subtle">A few areas I spend time building in.</p></div>
      <div class="feature">
        <div class="feature-main"><div class="eyebrow">01 / Minecraft development</div><div><h3>Tools that make multiplayer worlds better.</h3><p class="subtle">Plugins, mods, integrations and server-side utilities built around real community needs.</p></div><span class="tag">Paper · Fabric · Java</span></div>
        <div class="feature-side"><div class="mini"><div class="kicker">02 / Integrations</div><h3>Connecting communities</h3><p>Bridging Discord, Minecraft and the services that keep communities moving.</p></div><div class="mini"><div class="kicker">03 / Developer tooling</div><h3>Less busywork, better workflows</h3><p>Automation concepts and small tools for shipping, maintaining and growing projects.</p></div></div>
      </div>
    </section>
    <section class="section shell" id="work">
      <div class="section-head"><div><div class="kicker">Selected work</div><h2>Projects & builds</h2></div><a class="btn" href="${profile.github}">All repositories ↗</a></div>
      <div class="grid" id="project-grid">${projects.map(projectCard).join('')}</div><p class="search-empty" id="search-empty" hidden>No projects match that search.</p>
    </section>
    <section class="section shell" id="about">
      <div class="about"><div><div class="kicker">A little about me</div><h2>Curious by default.<br>Builder by choice.</h2></div>
        <div class="about-box"><p>${profile.bio} Most of my work lives around Minecraft server ecosystems, Java development, community tooling and clean interfaces. I like turning rough ideas into practical releases, then improving them through real testing.</p><div class="chips"><span class="chip">Java</span><span class="chip">Paper / Purpur</span><span class="chip">Fabric</span><span class="chip">Gradle</span><span class="chip">GitHub</span><span class="chip">Discord APIs</span><span class="chip">Web UI</span></div></div>
      </div>
    </section>
    <section class="section shell" id="community-teaser"><div class="community-banner"><div><div class="kicker">Build together</div><h2>Made better by the community.</h2><p class="subtle">A home for project updates, feedback and conversations around Minecraft development.</p></div><a class="btn primary" href="/community/">Explore community ↗</a></div></section>
    <section class="section shell" id="faq"><div class="section-head"><div><div class="kicker">Quick answers</div><h2>Frequently asked questions</h2></div></div><div class="faq-list">${faq}</div></section>
    <section class="section shell" id="contact"><div class="contact"><div><div class="kicker">Have something in mind?</div><h2>Let's build something useful.</h2><p class="subtle">Open to ideas, collaboration and interesting technical challenges.</p></div><a class="btn primary" href="${profile.github}">Connect on GitHub ↗</a></div></section>
  `, 'home');
  wireSearch();
  wireReveal();
}

function community() {
  shell(`
    <section class="hero shell community-hero">
      <div class="eyebrow"><span class="status-dot"></span> Community hub</div>
      <h1>Build. Share.<br><span>Level up together.</span></h1>
      <p class="hero-copy">A place for Minecraft developers, server owners and curious builders to follow projects, exchange ideas and help shape what gets built next.</p>
      <div class="actions"><a class="btn primary" href="${profile.github}" target="_blank" rel="noreferrer">Join the conversation on GitHub ↗</a><a class="btn" href="/">Back to portfolio</a></div>
    </section>
    <section class="section shell"><div class="section-head"><div><div class="kicker">What it's about</div><h2>Good projects grow together.</h2></div></div>
      <div class="grid community-grid">
        <article class="card"><span class="tag">01 / Updates</span><h3>Project news</h3><p>Follow releases, development notes and what's coming next across the portfolio.</p></article>
        <article class="card"><span class="tag">02 / Feedback</span><h3>Ideas & feedback</h3><p>Share feature ideas, report issues and help improve tools through real-world testing.</p></article>
        <article class="card"><span class="tag">03 / People</span><h3>Connect with builders</h3><p>Meet other people interested in Minecraft plugins, mods, servers and integrations.</p></article>
      </div>
    </section>
    <section class="section shell"><div class="community-banner"><div><div class="kicker">Discord</div><h2>Discord invite coming soon.</h2><p class="subtle">The community page is live, but I still need the real server invite to connect the join button safely.</p></div><span class="tag">Invite pending</span></div></section>
  `, 'community');
  wireReveal();
}

function admin() {
  app.innerHTML = `
    <div class="admin-shell"><aside class="sidebar"><div class="side-brand">AYUSH<span>.</span> / ADMIN</div><div class="side-label">WORKSPACE</div><nav class="side-nav"><a class="side-link active" href="/admin/">Overview</a><a class="side-link" href="#projects">Projects</a><a class="side-link" href="#content">Site content</a><a class="side-link" href="#settings">Settings</a><a class="side-link" href="/">← View website</a></nav></aside>
      <main class="admin-main"><div class="admin-top"><div><div class="kicker">Control room</div><h1>Dashboard overview</h1><p class="subtle">Portfolio workspace · ${profile.handle}</p></div><span class="pill">Preview mode</span></div>
      <div class="notice"><b>Security:</b> This dashboard is a UI preview, not authenticated and not connected to persistent storage. Before public editing, add Cloudflare Access (or equivalent auth), server-side authorization and a database. Never put passwords or API keys in frontend files.</div>
      <div class="admin-grid" style="margin-top:18px"><div class="stat"><small>Projects listed</small><strong>${projects.length}</strong></div><div class="stat"><small>Categories</small><strong>04</strong></div><div class="stat"><small>Profile status</small><strong style="color:var(--teal)">Live</strong></div><div class="stat"><small>Data source</small><strong>Static</strong></div></div>
      <section class="admin-panel" id="projects"><h2>Project catalogue</h2><div class="table-wrap"><table class="table"><thead><tr><th>Project</th><th>Type</th><th>Version</th><th>Status</th><th>Link</th></tr></thead><tbody>${projects.map(p => `<tr><td>${e(p.name)}</td><td>${e(p.category)}</td><td>${e(p.version)}</td><td class="status">${e(p.status)}</td><td><a href="${e(p.url)}">Open ↗</a></td></tr>`).join('')}</tbody></table></div></section>
      <section class="admin-panel" id="content"><h2>Content management preview</h2><div class="empty">Connect a secure data store to enable persistent editing.<br><br><div class="admin-actions"><button id="export">Export content JSON</button><button id="preview">Preview public site</button></div></div></section>
      <section class="admin-panel" id="settings"><h2>Workspace settings</h2><p class="subtle">Repository: ZynAyush/developer-portfolio · Theme: dark / light / OLED</p><div class="admin-actions"><button id="repository">Open GitHub repository</button><button id="homepage">Open homepage</button></div></section></main></div>`;
  document.querySelector('#export')?.addEventListener('click', () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify({ profile, projects }, null, 2)], { type: 'application/json' }));
    const link = document.createElement('a'); link.href = url; link.download = 'portfolio-content.json'; link.click(); URL.revokeObjectURL(url);
  });
  document.querySelector('#preview')?.addEventListener('click', () => location.assign('/'));
  document.querySelector('#repository')?.addEventListener('click', () => window.open('https://github.com/ZynAyush/developer-portfolio', '_blank', 'noopener'));
  document.querySelector('#homepage')?.addEventListener('click', () => location.assign('/'));
}

function wireShared() {
  let saved = 'dark';
  try { saved = localStorage.getItem('portfolio-theme') || 'dark'; } catch {}
  applyTheme(saved);
  document.querySelector('[data-theme-toggle]')?.addEventListener('click', () => {
    const current = document.documentElement.dataset.theme || 'dark';
    applyTheme(themes[(themes.indexOf(current) + 1) % themes.length]);
  });
  const sidebarEl = document.querySelector('#site-sidebar');
  document.querySelector('[data-menu-toggle]')?.addEventListener('click', () => sidebarEl?.classList.toggle('open'));
  document.querySelector('[data-sidebar-close]')?.addEventListener('click', () => sidebarEl?.classList.remove('open'));
  sidebarEl?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => sidebarEl.classList.remove('open')));
  const backTop = document.querySelector('[data-back-top]');
  const updateTop = () => backTop?.classList.toggle('visible', window.scrollY > 450);
  window.addEventListener('scroll', updateTop, { passive: true }); updateTop();
  backTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  document.addEventListener('keydown', event => {
    if (event.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) {
      event.preventDefault(); document.querySelector('#site-search')?.focus();
    }
    if (event.key === 'Escape') { sidebarEl?.classList.remove('open'); document.querySelector('#site-search')?.blur(); }
  });
}

function wireSearch() {
  const input = document.querySelector('#site-search');
  const cards = [...document.querySelectorAll('[data-searchable]')];
  const empty = document.querySelector('#search-empty');
  input?.addEventListener('input', () => {
    const query = input.value.trim().toLowerCase();
    let visible = 0;
    cards.forEach(card => {
      const match = card.dataset.searchable.includes(query);
      card.hidden = !match; if (match) visible++;
    });
    if (empty) empty.hidden = visible !== 0;
  });
}

function wireReveal() {
  const items = document.querySelectorAll('.reveal, .section-head, .feature, .about, .community-banner');
  if (!('IntersectionObserver' in window)) { items.forEach(item => item.classList.add('in-view')); return; }
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('in-view'); observer.unobserve(entry.target); }
  }), { threshold: 0.12 });
  items.forEach(item => observer.observe(item));
}

if (!app) {
  document.body.innerHTML = '<main style="padding:2rem;color:#edf3f7;background:#080b10;font:16px system-ui">Portfolio app container missing.</main>';
} else {
  try {
    if (path.startsWith('/admin')) admin();
    else if (path.startsWith('/community')) community();
    else home();
  } catch (error) {
    console.error('Portfolio render failed:', error);
    app.innerHTML = '<main style="padding:2rem;color:#edf3f7;background:#080b10;font:16px system-ui"><h1>Portfolio temporarily unavailable</h1><p>Please refresh in a moment.</p></main>';
  }
}
