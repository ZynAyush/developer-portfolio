# Ayush Singh — Developer Portfolio

A responsive static portfolio with a dark / light / OLED theme switcher, searchable project cards, collapsible sidebar, FAQ, community page, motion effects and back-to-top control.

## Routes
- `/` public portfolio
- `/community/` community hub (Discord invite awaits a real invite URL)
- `/admin/` admin dashboard UI preview (not authenticated; not connected to persistent storage)

## Deploy
Static site. Serve the repository root as the asset directory. No build command is required. Ensure the deployment publishes `index.html`, `assets/`, `src/`, and `community/index.html`.

## Edit content
Update `src/data.js` and commit. The dashboard includes an export-current-content JSON action.

## Admin security
The current admin route is a UI prototype only. Do not use it for private content or treat it as protected. To enable real editing:
1. Put the route behind Cloudflare Access or another trusted identity provider.
2. Store data in Cloudflare D1 or an equivalent database.
3. Use server-side endpoints with authorization checks for every mutation.
4. Store credentials only as server-side secrets; never in frontend code.
5. Add CSRF protection and audit logging.

## Links
- GitHub: https://github.com/ZynAyush
- Modrinth: https://modrinth.com/user/ZynAyush
