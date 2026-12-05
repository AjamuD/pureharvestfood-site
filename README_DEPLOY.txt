Pure Harvest website — Git-based deployment

Production domain: https://www.pureharvestfood.com
Repository: https://github.com/AjamuD/pureharvestfood-site
Recorded Cloudflare Pages project: pureharvestfood-site

Local workflow (Node 20 or later):
  npm ci
  npm test
  npm run build
  node scripts/preview.cjs
Preview: http://127.0.0.1:43917
Append ?audit=1 for a local axe accessibility report (not in production).

Deployment:
1. Review the Git diff and WEBSITE_AUDIT.md; commit to a feature branch.
2. Confirm the connected repository and production branch in Cloudflare Pages.
3. Set build command npm run build and output directory dist.
4. Review a preview deployment before merging to the production branch.
5. Check HTTPS, www redirects, sitemap, navigation, enquiries, keyboard/mobile
   behavior and certificate download after deployment.
Do not delete or replace repository contents through ZIP upload.

The build stages only public files. Project notes, tests, source scripts, preserved
image originals and dependencies are excluded. The incorporation image remains
public and is hash-checked by npm test.

Forms prepare WhatsApp messages locally; they do not send email. The retired
/api/lead endpoint returns 410 Gone. Resend and Turnstile secrets are not needed
by this workflow. Existing account secrets have not been changed.

The public Google Apps Script inventory feed covers five mapped spice products.
Missing, invalid or stale data falls back to asking about availability. A recent
response does not establish that business stock records themselves are current.

Uploaded image originals are in assets/images/originals, optimized display copies
in assets/images/local; manifest.json records sources and hashes. Product photos
await the owner's replacements. Remaining external product/lifestyle photos need
separate review. Never generate replacement product packaging.

Metadata uses www.pureharvestfood.com. Update sitemap.xml when routes change.
Only add prices, offers, reviews or certifications to schema after verification.
The one-off migration scripts record this change; do not rerun them over later
editorial changes. npm run build does not run those migration scripts.
