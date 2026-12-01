# Ayush Singh — Developer Portfolio

A responsive static portfolio with dark, light and OLED themes, searchable project cards, a collapsible sidebar, FAQ, community page, motion effects and project documentation links.

## Projects

The portfolio lists only these six projects:

- [Carpet Fake Player](https://modrinth.com/plugin/carpetfakeplayer) — [documentation](https://zynayush.github.io/docs/carpet-fake-players/)
- [No Fog](https://modrinth.com/resourcepack/zeroxfog) — [documentation](https://zynayush.github.io/docs/zeroxfog/)
- [Netherite Stones & Ores](https://modrinth.com/mod/netherite-stones-ores) — [documentation](https://zynayush.github.io/docs/netherite-stones-ores/)
- [Smooth Fonts 32x](https://modrinth.com/resourcepack/smooth-fonts-32x) — [documentation](https://zynayush.github.io/docs/smooth-fonts-32x/)
- [Zyn's Better Teams](https://github.com/ZynAyush/zyns-better-teams) — [documentation](https://zynayush.github.io/docs/zyns-better-teams/)
- [Birb SMP](https://modrinth.com/server/birb-smp) — [documentation](https://zynayush.github.io/docs/birb-smp/)

## Routes

- `/` public portfolio
- `/community/` community hub
- `/admin/` admin dashboard UI preview (not authenticated; not connected to persistent storage)

## Deploy

Static site. Serve the repository root as the asset directory. No build command is required. Ensure the deployment publishes `index.html`, `assets/`, `src/`, and `community/index.html`.

## Edit content

Update `src/data.js` and commit. Each project record includes its public project/source URL and documentation URL.

## Admin security

The current admin route is a UI prototype only. Do not use it for private content or treat it as protected. To enable real editing, add Cloudflare Access or another trusted identity provider, a server-side database and authorization checks, server-side secrets, CSRF protection and audit logging.

## Links

- GitHub: https://github.com/ZynAyush
- Modrinth: https://modrinth.com/user/zynayush
- Documentation: https://zynayush.github.io/docs/docs/
