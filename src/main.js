import { projects, profile } from './data.js';

const app = document.querySelector('#app');
const path = location.pathname.replace(/\/+$/, '') || '/';

const e = value => String(value).replace(/[&<>"']/g, character => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
}[character]));

function card(project) {
  return `
    <article class="card">
      <div class="card-top">
        <span class="tag">${e(project.category)}</span>
        <span class="subtle">${e(project.version)}</span>
      </div>
      <h3>${e(project.name)}</h3>
      <p>${e(project.description)}</p>
      <div class="card-foot">
        <span>${e(project.status)}</span>
        <a class="arrow" href="${e(project.url)}" target="_blank" rel="noreferrer">↗</a>
      </div>
    </article>`;
}

function home() {
  app.innerHTML = `
    <header class="topbar">
      <div class="shell nav">
        <a class="brand" href="/">AYUSH<b>.</b></a>
        <nav class="navlinks">
          <a href="#work">Projects</a><a href="#focus">Focus</a><a href="#about">About</a><a href="#contact">Contact</a>
        </nav>
        <span class="pill">Open to collaboration</span>
      </div>
    </header>
    <main>
      <section class="hero shell">
        <div class="eyebrow">Independent developer · Minecraft ecosystem</div>
        <h1>Build things that<br><span>players remember.</span></h1>
        <p class="hero-copy">${profile.bio}</p>
        <div class="actions">
          <a class="btn primary" href="#work">Explore projects ↘</a>
          <a class="btn" href="${profile.github}" target="_blank" rel="noreferrer">View GitHub ↗</a>
        </div>
        <div class="hero-meta">
          <div class="metric"><strong>06</strong><small>Selected projects</small></div>
          <div class="metric"><strong>Java</strong><small>Primary language</small></div>
          <div class="metric"><strong>MC 26.x</strong><small>Current ecosystem</small></div>
          <div class="metric"><strong>Open</strong><small>Collaboration</small></div>
        </div>
      </section>
      <section class="section shell" id="focus">
        <div class="section-head">
          <div><div class="kicker">The work</div><h2>From server-side systems<br>to player experiences.</h2></div>
          <p class="subtle">A few areas I spend time building in.</p>
        </div>
        <div class="feature">
          <div class="feature-main">
            <div class="eyebrow">01 / Minecraft development</div>
            <div><h3>Tools that make multiplayer worlds better.</h3><p class="subtle">Plugins, mods, integrations and server-side utilities built around real community needs.</p></div>
            <span class="tag">Paper · Fabric · Java</span>
          </div>
          <div class="feature-side">
            <div class="mini"><div class="kicker">02 / Integrations</div><h3>Connecting communities</h3><p>Bridging Discord, Minecraft and the services that keep communities moving.</p></div>
            <div class="mini"><div class="kicker">03 / Developer tooling</div><h3>Less busywork, better workflows</h3><p>Automation concepts and small tools for shipping, maintaining and growing projects.</p></div>
          </div>
        </div>
      </section>
      <section class="section shell" id="work">
        <div class="section-head"><div><div class="kicker">Selected work</div><h2>Projects & builds</h2></div><a class="btn" href="${profile.github}">All repositories ↗</a></div>
        <div class="grid">${projects.map(card).join('')}</div>
      </section>
      <section class="section shell" id="about">
        <div class="about">
          <div><div class="kicker">A little about me</div><h2>Curious by default.<br>Builder by choice.</h2></div>
          <div class="about-box"><p>${profile.bio} Most of my work lives around Minecraft server ecosystems, Java development, community tooling and clean interfaces. I like turning rough ideas into practical releases, then improving them through real testing.</p>
            <div class="chips"><span class="chip">Java</span><span class="chip">Paper / Purpur</span><span class="chip">Fabric</span><span class="chip">Gradle</span><span class="chip">GitHub</span><span class="chip">Discord APIs</span><span class="chip">Web UI</span></div>
          </div>
        </div>
      </section>
      <section class="section shell" id="contact">
        <div class="contact"><div><div class="kicker">Have something in mind?</div><h2>Let's build something useful.</h2><p class="subtle">Open to ideas, collaboration and interesting technical challenges.</p></div><a class="btn primary" href="${profile.github}">Connect on GitHub ↗</a></div>
      </section>
    </main>
    <footer class="footer"><div class="shell footer-inner"><span>© ${new Date().getFullYear()} Ayush Singh · Built with intent.</span><span><a href="${profile.github}">GitHub</a> · <a href="${profile.modrinth}">Modrinth</a> · <a href="/admin/">Admin</a></span></div></footer>`;
}

function admin() {
  app.innerHTML = `
    <div class="admin-shell">
      <aside class="sidebar">
        <div class="side-brand">AYUSH<b>.</b> / ADMIN</div><div class="side-label">WORKSPACE</div>
        <nav class="side-nav">
          <a class="side-link active" href="/admin/">Overview</a><a class="side-link" href="#projects">Projects</a><a class="side-link" href="#content">Site content</a><a class="side-link" href="#settings">Settings</a><a class="side-link" href="/">← View website</a>
        </nav>
      </aside>
      <main class="admin-main">
        <div class="admin-top"><div><div class="kicker">Control room</div><h1>Dashboard overview</h1><p class="subtle">Portfolio workspace · ${profile.handle}</p></div><span class="pill">Preview mode</span></div>
        <div class="notice"><b>Security:</b> This dashboard is a UI preview, not authenticated and not connected to persistent storage. Before public editing, add Cloudflare Access (or equivalent auth), server-side authorization and a database. Never put passwords or API keys in frontend files.</div>
        <div class="admin-grid" style="margin-top:18px">
          <div class="stat"><small>Projects listed</small><strong>${projects.length}</strong></div><div class="stat"><small>Categories</small><strong>04</strong></div><div class="stat"><small>Profile status</small><strong style="color:var(--teal)">Live</strong></div><div class="stat"><small>Data source</small><strong>Static</strong></div>
        </div>
        <section class="admin-panel" id="projects"><h2>Project catalogue</h2><div class="table-wrap"><table class="table"><thead><tr><th>Project</th><th>Type</th><th>Version</th><th>Status</th><th>Link</th></tr></thead><tbody>${projects.map(project => `<tr><td>${e(project.name)}</td><td>${e(project.category)}</td><td>${e(project.version)}</td><td class="status">${e(project.status)}</td><td><a href="${e(project.url)}">Open ↗</a></td></tr>`).join('')}</tbody></table></div></section>
        <section class="admin-panel" id="content"><h2>Content management preview</h2><div class="empty">Connect a secure data store to enable persistent editing.<br><br><div class="admin-actions"><button id="export">Export content JSON</button><button id="preview">Preview public site</button></div></div></section>
        <section class="admin-panel" id="settings"><h2>Workspace settings</h2><p class="subtle">Repository: ZynAyush/developer-portfolio · Target: Cloudflare Pages · Theme: dark / turquoise / gold</p><div class="admin-actions"><button id="repository">Open GitHub repository</button><button id="homepage">Open homepage</button></div></section>
      </main>
    </div>`;
  document.querySelector('#export')?.addEventListener('click', () => {
    const file = new Blob([JSON.stringify({ profile, projects }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(file);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'portfolio-content.json';
    link.click();
    URL.revokeObjectURL(url);
  });
  document.querySelector('#preview')?.addEventListener('click', () => location.assign('/'));
  document.querySelector('#repository')?.addEventListener('click', () => window.open('https://github.com/ZynAyush/developer-portfolio', '_blank', 'noopener'));
  document.querySelector('#homepage')?.addEventListener('click', () => location.assign('/'));
}

if (!app) {
  document.body.innerHTML = '<main style="padding:2rem;color:#edf3f7;background:#080b10;font:16px system-ui">The portfolio could not find its app container. Please refresh or contact the site owner.</main>';
} else {
  try {
    path.startsWith('/admin') ? admin() : home();
  } catch (error) {
    console.error('Portfolio render failed:', error);
    app.innerHTML = '<main style="padding:2rem;color:#edf3f7;background:#080b10;font:16px system-ui"><h1>Portfolio temporarily unavailable</h1><p>Please refresh the page in a moment.</p></main>';
  }
}
