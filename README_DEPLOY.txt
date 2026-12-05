Pure Harvest deployment — verified 5 December 2026

Live website: https://www.pureharvestfood.com
Repository: https://github.com/AjamuD/pureharvestfood-site
The live www DNS record points to ajamud.github.io (GitHub Pages).
DNS is managed at GoDaddy. Do not change DNS just to publish site updates.

Production publishing:
- The GitHub Actions workflow .github/workflows/publish.yml tests and builds main,
  uploads only dist, and deploys to the github-pages environment.
- GitHub Pages must use the workflow build type, keeping the existing custom
  domain www.pureharvestfood.com and HTTPS enforcement.
- Review feature branches before merging; monitor the production workflow and
  verify the live contact page, shop and incorporation download after release.

Cloudflare mirror:
- Account: Pureharvest2022@gmail.com's Account
- Account ID: 347584dbf59242ddd572876e932253e0
- Pages project: pureharvestfood-site, connected to this repository, main branch.
- Build command: npm run build; output directory: dist.
- No custom domain is attached. The mirror uses pureharvestfood-site.pages.dev.
- Cloudflare _headers and the retired /api/lead function apply only on Cloudflare;
  GitHub Pages is static and does not run functions or use _headers.

Local workflow (Node 20 or later): npm ci, npm test, npm run build.
Start preview with node scripts/preview.cjs at http://127.0.0.1:43917.
Append ?audit=1 for the local accessibility report; audit tooling is not deployed.

Forms prepare WhatsApp messages locally and require visitors to send them.
No Resend or Turnstile credentials are needed. No credentials were changed.
The inventory feed covers five spice products; missing or stale responses fall
back to asking about availability. Business records still need owner verification.

The build excludes project notes, tests, scripts, dependencies and original image
archives. The original incorporation certificate remains public and hash-checked.
Uploaded image originals are in assets/images/originals; optimized display copies
are in assets/images/local. Product photos stay until the owner's replacements.
Do not rerun one-off migration scripts over later editorial changes.
