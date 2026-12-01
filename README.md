# Ayush Singh — Developer Portfolio

A responsive static portfolio inspired by the **publicly inspected FCMC Arena homepage structure**: prominent hero, concise navigation, curated content sections, category-style cards, and a footer, reinterpreted for Minecraft/plugin/mod development.

## Routes
- `/` public portfolio
- `/admin/` admin dashboard UI preview (not authenticated; not connected to persistent storage)

## Deploy to Cloudflare Pages
Import this repo. Choose **None** as framework preset, leave build command empty, and set build output directory to `/` (repository root).

## Edit content
Update `src/data.js` and commit. The dashboard includes an export-current-content JSON action.

## Admin security
The current admin route is a visual/admin workflow prototype only. Do not use it for private content or treat it as protected. To enable real editing:
1. Put the route behind Cloudflare Access or another trusted identity provider.
2. Store data in Cloudflare D1 or an equivalent database.
3. Use server-side endpoints with authorization checks for every mutation.
4. Store credentials only as server-side secrets; never in frontend code.
5. Add CSRF protection and audit logging.

## Links
- GitHub: https://github.com/ZynAyush
- Modrinth: https://modrinth.com/user/ZynAyush
