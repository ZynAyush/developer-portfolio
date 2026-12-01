import { projects, profile } from './data.js';

const app = document.querySelector('#app');
const path = location.pathname.replace(/\/+$/, '') || '/';
const themes = ['dark', 'light', 'oled'];
const themeLabels = { dark: 'Dark', light: 'Light', oled: 'OLED' };
const skinHead = 'https://mc-heads.net/avatar/ZynAyush/128';
const e = value => String(value ?? '').replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[character]));

function applyTheme(theme) {
  const selected = themes.includes(theme) ? theme : 'dark';
  document.documentElement.dataset.theme = selected;
  try { localStorage.setItem('portfolio-theme', selected); } catch {}
  const button = document.querySelector('[data-theme-toggle]');
  if (button) {
    button.textContent = selected === 'dark' ? '◐' : selected === 'light' ? '☼' : '◉';
    button.setAttribute('aria-label', 'Theme: ' + themeLabels[selected] + '. Click to change theme.');
    button.title = 'Theme: ' + themeLabels[selected];
  }
}

function sidebar(active = 'home') {
  const items = [
    ['🏠', 'Home', '/', 'home'],
    ['🧩', 'Projects', '/#work', 'projects'],
    ['📚', 'Documentation', 'https://zynayush.github.io/docs/docs/', 'docs'],
    ['👤', 'About', '/#about', 'about'],
    ['🌐', 'Community', '/community/', 'community'],
    ['?', 'FAQ', '/#faq', 'faq']
  ];
  return `
    <aside class="sidebar" id="site-sidebar" aria-label="Site navigation">
      <div class="sidebar-profile">
        <a class="sidebar-avatar" href="/" aria-label="ZynAyush home"><img src="${skinHead}" alt="ZynAyush Minecraft skin head" width="42" height="42"></a>
        <div class="profile-copy"><strong>ZynAyush</strong><span>Developer · Creator</span></div>
      </div>
      <div class="side-label">NAVIGATION</div>
      <nav class="side-nav" aria-label="Main navigation">
        ${items.map(([icon, label, href, key]) => `<a class="side-link ${active === key ? 'active' : ''}" href="${href}" title="${label}" aria-label="${label}"><span class="side-icon">${icon}</span><span class="side-text">${label}</span></a>`).join('')}
      </nav>
      <div class="sidebar-bottom">
        <div class="side-label">ELSEWHERE</div>
        <a class="side-link" href="${e(profile.github)}" target="_blank" rel="noreferrer" title="GitHub" aria-label="GitHub"><span class="side-icon">🐙</span><span class="side-text">GitHub</span></a>
        <a class="side-link" href="${e(profile.modrinth)}" target="_blank" rel="noreferrer" title="Modrinth" aria-label="Modrinth"><span class="side-icon">🟩</span><span class="side-text">Modrinth</span></a>
        <a class="side-link" href="/admin/" title="Admin preview" aria-label="Admin preview"><span class="side-icon">⚙️</span><span class="side-text">Admin preview</span></a>
      </div>
      <div class="sidebar-foot"><span class="side-text">BUILT BY ZYNAYUSH</span><span class="rail-dot"></span></div>
    </aside>
    <button class="sidebar-scrim" data-sidebar-close aria-label="Close navigation"></button>`;
}

function topbar() {
  return `
    <header class="topbar">
      <button class="icon-button menu-toggle" data-menu-toggle type="button" aria-label="Open navigation">☰</button>
      <a class="brand" href="/">ZynAyush<span>.</span></a>
      <nav class="top-links" aria-label="Quick links">
        <a href="/#work">Projects</a><a href="/#about">About</a><a href="/community/">Community</a>
      </nav>
      <div class="topbar-actions">
        <label class="search-box"><span>⌕</span><input id="site-search" type="search" placeholder="Search projects… ( / )" autocomplete="off"><kbd>/</kbd></label>
        <button class="icon-button theme-toggle" data-theme-toggle type="button" aria-label="Change theme" title="Change theme">◐</button>
      </div>
    </header>`;
}

function projectCard(project, index) {
  const docs = project.docsUrl ? `<a class="doc-link" href="${e(project.docsUrl)}" target="_blank" rel="noreferrer">GUIDE ↗</a>` : '';
  return `
    <article class="project-card reveal" data-searchable="${e([project.name, project.category, project.description, project.status, project.version].join(' ').toLowerCase())}" data-category="${e(project.category)}">
      <div class="project-card-top"><span class="project-index">${String(index + 1).padStart(2, '0')}</span><span class="tag">${e(project.category)}</span></div>
      <div class="project-card-body"><p class="project-type">${e(project.version)}</p><h3>${e(project.name)}</h3><p class="project-description">${e(project.description)}</p></div>
      <div class="project-card-foot"><span class="project-status"><i></i>${e(project.status)}</span><div class="project-actions">${docs}<a class="project-open" href="${e(project.url)}" target="_blank" rel="noreferrer" aria-label="Open ${e(project.name)}">↗</a></div></div>
    </article>`;
}

function faqItems() {
  return [
    ['What do you build?', 'Minecraft plugins, Fabric mods, resource packs and practical developer tools.'],
    ['Where can I find your projects?', 'Every project card links to its public Modrinth listing or source repository. Use the Guide link for documentation where available.'],
    ['Which Minecraft platforms do you work with?', 'Most projects are built around Java Edition, including Paper/Purpur plugins, Fabric mods and resource packs. Check each project page for its supported versions.'],
    ['Can I suggest a feature or report a bug?', 'Yes. Open an issue or discussion on the relevant GitHub repository and include the project version and clear reproduction steps.'],
    ['Where can I follow updates?', 'Follow the Modrinth profile for releases and GitHub for source changes, issues and development activity.']
  ];
}

function shell(content, active = 'home') {
  app.innerHTML = `
    <div class="site-layout">
      ${sidebar(active)}
      <div class="site-main">
        ${topbar()}
        <main>${content}</main>
        <footer class="footer">
          <div class="footer-main">
            <div class="footer-brand"><img src="${skinHead}" alt="" width="40" height="40"><div><strong>ZynAyush</strong><span>Building in the Minecraft ecosystem.</span></div></div>
            <div class="footer-column"><b>EXPLORE</b><a href="/#work">Projects</a><a href="/#about">About</a><a href="/#faq">FAQ</a></div>
            <div class="footer-column"><b>RESOURCES</b><a href="https://zynayush.github.io/docs/docs/" target="_blank" rel="noreferrer">Documentation ↗</a><a href="${e(profile.modrinth)}" target="_blank" rel="noreferrer">Modrinth ↗</a><a href="${e(profile.github)}" target="_blank" rel="noreferrer">GitHub ↗</a></div>
          </div>
          <div class="footer-bottom"><span>© ${new Date().getFullYear()} ZynAyush</span><span>Designed for builders, not noise.</span></div>
        </footer>
      </div>
    </div>
    <button class="back-top" data-back-top aria-label="Back to top" title="Back to top">↑</button>`;
  wireShared();
}

function home() {
  const featured = projects.slice(0, 3);
  const categories = [...new Set(projects.map(project => project.category))];
  const faq = faqItems().map(([question, answer]) => `
    <details class="faq-item reveal"><summary>${e(question)}<span>＋</span></summary><p>${e(answer)}</p></details>`).join('');
  shell(`
    <section class="hero arena-shell">
      <div class="hero-copy-block">
        <div class="eyebrow"><span class="status-dot"></span> MINECRAFT DEVELOPMENT · PROJECT HUB</div>
        <h1>Build beyond<br><span>the ordinary.</span></h1>
        <p class="hero-copy">${e(profile.bio)} A focused hub for my Minecraft plugins, mods, resource packs and releases.</p>
        <div class="hero-actions"><a class="btn primary" href="#work">Explore projects <span>↗</span></a><a class="btn secondary" href="${e(profile.github)}" target="_blank" rel="noreferrer">GitHub profile ↗</a></div>
        <div class="hero-stats">
          <div><strong>${String(projects.length).padStart(2, '0')}</strong><span>PROJECTS</span></div>
          <div><strong>JAVA</strong><span>CORE ECOSYSTEM</span></div>
          <div><strong>BUILD</strong><span>TEST · IMPROVE · SHIP</span></div>
        </div>
      </div>
      <aside class="hero-profile-card">
        <div class="profile-card-top"><span class="live-pill"><i></i> CREATOR PROFILE</span><span class="profile-card-code">ZYN / 001</span></div>
        <div class="avatar-stage"><div class="avatar-glow"></div><img src="${skinHead}" alt="ZynAyush's current Minecraft skin head" width="128" height="128" fetchpriority="high"></div>
        <div class="profile-card-info"><span class="profile-kicker">PLAYER · DEVELOPER</span><h2>ZynAyush</h2><p>Minecraft plugins · Fabric mods · Resource packs</p></div>
        <div class="profile-card-bottom"><span>ONLINE IN THE CODEBASE</span><span class="profile-spark">✦</span></div>
      </aside>
    </section>

    <section class="section arena-shell spotlight-section" id="spotlight">
      <div class="section-heading"><div><span class="kicker">THE SHOWCASE</span><h2>Featured builds</h2><p>Selected work from across the Minecraft ecosystem.</p></div><a class="text-link" href="#work">VIEW ALL PROJECTS ↗</a></div>
      <div class="spotlight-grid">
        <a class="spotlight-main" href="${e(featured[0]?.url || profile.github)}" target="_blank" rel="noreferrer">
          <div class="spotlight-orbit orbit-one"></div><div class="spotlight-orbit orbit-two"></div>
          <div class="spotlight-label"><span>FEATURED PROJECT</span><span>01 / ${String(projects.length).padStart(2, '0')}</span></div>
          <div class="spotlight-content"><span class="spotlight-type">${e(featured[0]?.category || 'MINECRAFT')}</span><h3>${e(featured[0]?.name || 'Minecraft Project')}</h3><p>${e(featured[0]?.description || 'Minecraft development and tools.')}</p><span class="spotlight-cta">OPEN PROJECT ↗</span></div>
        </a>
        <div class="spotlight-side">
          ${featured.slice(1).map((project, i) => `<a class="spotlight-mini" href="${e(project.url)}" target="_blank" rel="noreferrer"><span class="mini-number">0${i + 2}</span><div><span class="project-type">${e(project.category)}</span><h3>${e(project.name)}</h3><p>${e(project.description)}</p></div><span class="mini-arrow">↗</span></a>`).join('')}
          <div class="spotlight-note"><span class="note-icon">✦</span><div><b>Built around real use.</b><span>Features are shaped by testing, feedback and practical server needs.</span></div></div>
        </div>
      </div>
    </section>

    <section class="section arena-shell" id="work">
      <div class="section-heading"><div><span class="kicker">PROJECT LINEUP</span><h2>Explore the builds</h2><p>Browse the complete project catalogue and open the original release pages.</p></div><span class="section-count">${String(projects.length).padStart(2, '0')} PROJECTS</span></div>
      <div class="project-toolbar"><div class="filter-row"><button class="filter-chip active" data-filter="all">ALL BUILDS</button>${categories.map(category => `<button class="filter-chip" data-filter="${e(category)}">${e(category.toUpperCase())}</button>`).join('')}</div><label class="catalog-search"><span>⌕</span><input id="site-search" type="search" placeholder="Search the lineup…" autocomplete="off"></label></div>
      <div class="project-grid" id="project-grid">${projects.map(projectCard).join('')}</div>
      <p class="search-empty" id="search-empty" hidden>No projects match that search.</p>
    </section>

    <section class="section arena-shell category-section" id="categories">
      <div class="section-heading"><div><span class="kicker">THE ECOSYSTEM</span><h2>Different lanes. One focus.</h2><p>From server-side systems to the visuals players see every day.</p></div></div>
      <div class="category-grid">
        <article class="category-tile"><span class="category-emoji">🧱</span><span class="category-count">PAPER / PURPUR</span><h3>Server plugins</h3><p>Server-side features, player tools and multiplayer systems.</p></article>
        <article class="category-tile"><span class="category-emoji">⚙️</span><span class="category-count">FABRIC</span><h3>Game mods</h3><p>Gameplay extensions and quality-of-life systems.</p></article>
        <article class="category-tile"><span class="category-emoji">🎨</span><span class="category-count">RESOURCE PACKS</span><h3>Visual upgrades</h3><p>Cleaner interfaces, textures and visual experiences.</p></article>
        <article class="category-tile"><span class="category-emoji">🌍</span><span class="category-count">JAVA SERVERS</span><h3>Community worlds</h3><p>Survival communities, multiplayer projects and shared worlds.</p></article>
      </div>
    </section>

    <section class="section arena-shell" id="about">
      <div class="about-panel"><div class="about-avatar"><img src="${skinHead}" alt="ZynAyush Minecraft skin head" width="96" height="96" loading="lazy"></div><div class="about-copy"><span class="kicker">BEHIND THE BUILDS</span><h2>Hey, I'm ZynAyush.</h2><p>${e(profile.bio)} I enjoy taking an idea from a rough concept to a tested release, then refining it with feedback from the people who use it.</p><div class="skill-chips"><span>JAVA</span><span>PAPER / PURPUR</span><span>FABRIC</span><span>GRADLE</span><span>GITHUB</span><span>WEB UI</span></div></div><a class="about-link" href="${e(profile.github)}" target="_blank" rel="noreferrer">FOLLOW THE WORK ↗</a></div>
    </section>

    <section class="section arena-shell" id="community">
      <div class="section-heading"><div><span class="kicker">COMMUNITY & LINKS</span><h2>Stay in the loop</h2><p>Follow the releases, browse the source or read the guides.</p></div></div>
      <div class="community-grid">
        <a class="community-card" href="${e(profile.modrinth)}" target="_blank" rel="noreferrer"><span>🟩</span><div><b>Modrinth</b><small>PROJECTS & RELEASES</small></div><i>↗</i></a>
        <a class="community-card" href="${e(profile.github)}" target="_blank" rel="noreferrer"><span>🐙</span><div><b>GitHub</b><small>SOURCE & DEVELOPMENT</small></div><i>↗</i></a>
        <a class="community-card" href="https://zynayush.github.io/docs/docs/" target="_blank" rel="noreferrer"><span>📚</span><div><b>Documentation</b><small>GUIDES & PROJECT NOTES</small></div><i>↗</i></a>
        <a class="community-card" href="/community/"><span>🌐</span><div><b>Community hub</b><small>UPDATES & DISCUSSION</small></div><i>↗</i></a>
      </div>
    </section>

    <section class="section arena-shell" id="faq"><div class="section-heading"><div><span class="kicker">NEED TO KNOW</span><h2>Quick answers</h2><p>Useful details about projects and releases.</p></div></div><div class="faq-list">${faq}</div></section>

    <section class="section arena-shell"><div class="final-cta"><div><span class="kicker">GOT AN IDEA?</span><h2>Let's make something useful.</h2><p>Explore the projects or reach out through GitHub.</p></div><a class="btn primary" href="${e(profile.github)}" target="_blank" rel="noreferrer">CONNECT WITH ZYNAYUSH ↗</a></div></section>
  `, 'home');
  wireSearch();
  wireFilters();
  wireReveal();
}

function community() {
  shell(`
    <section class="hero arena-shell compact-hero"><div class="eyebrow"><span class="status-dot"></span> COMMUNITY HUB</div><h1>Build. Share.<br><span>Level up together.</span></h1><p class="hero-copy">A place to follow project releases, share feedback and connect around Minecraft development.</p><div class="hero-actions"><a class="btn primary" href="${e(profile.github)}" target="_blank" rel="noreferrer">GitHub ↗</a><a class="btn secondary" href="${e(profile.modrinth)}" target="_blank" rel="noreferrer">Modrinth ↗</a></div></section>
    <section class="section arena-shell"><div class="section-heading"><div><span class="kicker">COMMUNITY CHANNELS</span><h2>Pick your platform</h2><p>Official project and source links.</p></div></div><div class="community-grid"><a class="community-card" href="${e(profile.modrinth)}" target="_blank" rel="noreferrer"><span>🟩</span><div><b>Modrinth</b><small>PROJECT RELEASES</small></div><i>↗</i></a><a class="community-card" href="${e(profile.github)}" target="_blank" rel="noreferrer"><span>🐙</span><div><b>GitHub</b><small>ISSUES & SOURCE</small></div><i>↗</i></a><a class="community-card" href="https://zynayush.github.io/docs/docs/" target="_blank" rel="noreferrer"><span>📚</span><div><b>Documentation</b><small>GUIDES & NOTES</small></div><i>↗</i></a></div></section>
  `, 'community');
  wireReveal();
}

function admin() {
  shell(`
    <section class="hero arena-shell compact-hero"><div class="eyebrow">CONTROL ROOM · PREVIEW</div><h1>Admin <span>overview.</span></h1><p class="hero-copy">Portfolio workspace · ZynAyush</p></section>
    <section class="section arena-shell"><div class="notice"><b>Security:</b> This dashboard is a UI preview, not authenticated and not connected to persistent storage. Before public editing, add trusted authentication, server-side authorization and a database. Never put passwords or API keys in frontend files.</div>
      <div class="admin-grid"><div class="stat"><small>Projects listed</small><strong>${projects.length}</strong></div><div class="stat"><small>Platforms</small><strong>03</strong></div><div class="stat"><small>Profile</small><strong>LIVE</strong></div><div class="stat"><small>Data source</small><strong>STATIC</strong></div></div>
      <div class="admin-panel"><h2>Project catalogue</h2><div class="table-wrap"><table class="table"><thead><tr><th>Project</th><th>Type</th><th>Version</th><th>Status</th><th>Link</th></tr></thead><tbody>${projects.map(project => `<tr><td>${e(project.name)}</td><td>${e(project.category)}</td><td>${e(project.version)}</td><td>${e(project.status)}</td><td><a href="${e(project.url)}" target="_blank" rel="noreferrer">Open ↗</a></td></tr>`).join('')}</tbody></table></div></div>
      <div class="admin-panel"><h2>Content export</h2><p class="subtle">Download the current public profile and project catalogue as JSON.</p><button class="btn secondary" id="export-content" type="button">EXPORT JSON ↓</button></div>
    </section>
  `, 'home');
  document.querySelector('#export-content')?.addEventListener('click', () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify({ profile, projects }, null, 2)], { type: 'application/json' }));
    const link = document.createElement('a'); link.href = url; link.download = 'zynayush-portfolio.json'; link.click(); URL.revokeObjectURL(url);
  });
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
  document.querySelector('[data-menu-toggle]')?.addEventListener('click', () => sidebarEl?.classList.toggle('mobile-open'));
  document.querySelector('[data-sidebar-close]')?.addEventListener('click', () => sidebarEl?.classList.remove('mobile-open'));
  sidebarEl?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => sidebarEl.classList.remove('mobile-open')));
  const backTop = document.querySelector('[data-back-top]');
  const updateTop = () => backTop?.classList.toggle('visible', window.scrollY > 450);
  window.addEventListener('scroll', updateTop, { passive: true }); updateTop();
  backTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  document.addEventListener('keydown', event => {
    if (event.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) {
      event.preventDefault(); document.querySelector('#site-search')?.focus();
    }
    if (event.key === 'Escape') { sidebarEl?.classList.remove('mobile-open'); document.querySelector('#site-search')?.blur(); }
  });
}

function wireSearch() {
  const input = document.querySelector('#site-search');
  const cards = [...document.querySelectorAll('[data-searchable]')];
  const empty = document.querySelector('#search-empty');
  input?.addEventListener('input', () => {
    const query = input.value.trim().toLowerCase();
    const category = document.querySelector('.filter-chip.active')?.dataset.filter || 'all';
    let visible = 0;
    cards.forEach(card => {
      const textMatch = card.dataset.searchable.includes(query);
      const categoryMatch = category === 'all' || card.dataset.category === category;
      const show = textMatch && categoryMatch;
      card.hidden = !show;
      if (show) visible++;
    });
    if (empty) empty.hidden = visible !== 0;
  });
}

function wireFilters() {
  const filters = [...document.querySelectorAll('[data-filter]')];
  const cards = [...document.querySelectorAll('[data-searchable]')];
  const empty = document.querySelector('#search-empty');
  const search = document.querySelector('#site-search');
  filters.forEach(button => button.addEventListener('click', () => {
    filters.forEach(item => item.classList.toggle('active', item === button));
    const category = button.dataset.filter;
    let visible = 0;
    cards.forEach(card => {
      const categoryMatch = category === 'all' || card.dataset.category === category;
      const searchMatch = card.dataset.searchable.includes((search?.value || '').trim().toLowerCase());
      const show = categoryMatch && searchMatch;
      card.hidden = !show;
      if (show) visible++;
    });
    if (empty) empty.hidden = visible !== 0;
  }));
}

function wireReveal() {
  const items = document.querySelectorAll('.reveal, .section-heading, .spotlight-grid, .category-grid, .about-panel, .community-grid, .final-cta');
  if (!('IntersectionObserver' in window)) { items.forEach(item => item.classList.add('in-view')); return; }
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('in-view'); observer.unobserve(entry.target); }
  }), { threshold: 0.1 });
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
