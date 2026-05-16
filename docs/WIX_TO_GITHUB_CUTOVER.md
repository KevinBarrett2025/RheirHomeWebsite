# Wix to GitHub Pages cutover runbook

This site can be pushed to GitHub safely before launch. Pushing code does **not** move `rheirhome.com`; the domain only moves when DNS records are changed at the DNS provider and GitHub Pages is configured for the custom domain.

Keep Wix active until the GitHub-hosted site has been visually reviewed, forms are working, and DNS/HTTPS are confirmed.

## Current repo state

- Source repo: `git@github.com:KevinBarrett2025/RheirHomeWebsite.git`
- Static framework: Astro
- Deployment target: GitHub Pages from GitHub Actions
- Custom domain target: `www.rheirhome.com`
- Custom-domain marker file: `public/CNAME`
- Contact form provider planned: Formspree
- Mailing list provider planned: MailerLite

## Before cutover

Do these before pointing the real domain away from Wix.

1. **Content and visual QA**
   - Review the homepage, Interiors, Kitchen, Family, Health + Wellness, DIY, Fashion + Finds, recipes, blog posts, project pages, before/after pages, Contact, footer, and search.
   - Compare desktop and mobile widths against the live Wix site.
   - Fix remaining copy, image ordering, image crops, alt text, spacing, and typography issues.

2. **Provider setup**
   - Create/confirm the Formspree form endpoint for contact submissions.
   - Create/confirm the MailerLite embed/form action URL for mailing-list signup.
   - In GitHub, add repository-level **Actions variables**:
     - `PUBLIC_FORMSPREE_ENDPOINT`
     - `PUBLIC_MAILERLITE_ACTION`
   - Re-run the Pages workflow and test both forms.

3. **GitHub Pages setup**
   - In the GitHub repo, go to **Settings → Pages**.
   - Set build/deploy source to **GitHub Actions**.
   - Confirm the workflow named **Deploy to GitHub Pages** succeeds.
   - Add the custom domain in GitHub Pages settings: `www.rheirhome.com`.
   - Do not rely only on the `public/CNAME` file when using GitHub Actions; configure the domain in repository settings too.

4. **Pre-launch checks**
   - Run locally:

     ```bash
     cd /Users/kevinbarrett/Dev/RheirHomeWebsite
     npm install
     npm run build
     npm run preview
     ```

   - Review the preview at `http://localhost:4321`.
   - Check generated pages, sitemap, robots, 404, footer search, social links, YouTube embeds, contact form placeholder behavior, and mailing-list signup behavior.

## DNS cutover

Only do this when the GitHub Pages build is approved.

1. Find where DNS is managed for `rheirhome.com`.
   - This may be Wix, the domain registrar, or a separate DNS host.
   - DNS changes must be made wherever the authoritative nameservers currently point.

2. Configure the `www` subdomain.
   - Add/update a `CNAME` record:

     ```text
     Host/Name: www
     Type: CNAME
     Value: kevinbarrett2025.github.io
     ```

3. Optional: configure the apex/root domain.
   - If we want `rheirhome.com` without `www` to work directly, add GitHub Pages apex records at the DNS provider.
   - Keep GitHub’s current documented A/AAAA record values handy and verify them before changing DNS.
   - If the canonical site remains `www.rheirhome.com`, configure the apex to redirect to `www` if the DNS/domain provider supports it.

4. Wait for DNS propagation.
   - DNS may update quickly, but allow time for propagation.
   - Do not cancel Wix until both `www.rheirhome.com` and any intended apex behavior resolve correctly.

5. Enable/verify HTTPS.
   - In **Settings → Pages**, wait for GitHub to issue the certificate.
   - Turn on **Enforce HTTPS** once available.
   - Test the production site in a private/incognito browser window.

## Launch validation checklist

After DNS changes:

- `https://www.rheirhome.com/` loads the GitHub Pages site.
- HTTPS certificate is valid.
- Homepage hero, footer, and navigation render correctly.
- Main routes work:
  - `/interiors/`
  - `/kitchen/`
  - `/family/`
  - `/health-wellness/`
  - `/contact/`
  - `/blog/`
- Legacy routes still work:
  - `/copy-of-interiors/`
  - `/contact-1/`
  - `/prcproject/`
  - `/highviewhouse/`
  - `/irishcottagebefore/`
  - `/post/pasta-bolognese/`
- Contact form sends to the correct inbox.
- Mailing-list signup reaches MailerLite.
- Search returns expected results.
- Social links open the correct Instagram and YouTube pages.
- Sitemap and robots are available:
  - `/sitemap-index.xml`
  - `/robots.txt`

## Rollback plan

If anything is wrong after DNS cutover:

1. Keep the GitHub repo unchanged unless the issue is code-related.
2. Revert the DNS records at the DNS provider back to Wix’s required values.
3. Wait for DNS propagation.
4. Confirm the Wix site is serving again.
5. Fix the GitHub site, deploy again, and repeat cutover when ready.

## Useful references

- GitHub Pages custom domains: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site
- Managing a custom domain for GitHub Pages: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site
- Verifying a custom domain for GitHub Pages: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages
- Astro GitHub Pages deployment: https://docs.astro.build/en/guides/deploy/github/
