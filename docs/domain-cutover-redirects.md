# Domain cutover: 301 redirect plan

Status: **planned, not live.** Nothing here changes the live sites until (1) Steve approves and the
PR is merged and (2) each old domain is pointed at its new Vercel project.

## What a 301 redirect is, in plain terms

When `convertingsystems.com` starts showing the new site, the old page addresses will still be out
there: in Google, in bookmarks, in old emails and brochures. Without redirects, every one of those
links would hit a "page not found". A **301 redirect** is a forwarding notice on the old address:
"this page has moved for good, it's over here now." Visitors are sent along instantly, and Google
moves the old page's search ranking to the new page instead of starting from zero.

## How it is set up

- Each site has a plain list of `[old address, new page]` pairs:
  `apps/csi/legacy-redirects.ts`, `apps/worldcup/legacy-redirects.ts`, `apps/wcp/legacy-redirects.ts`.
- Each site's `next.config.ts` turns that list into 301 redirects.
- The old addresses don't exist on the new sites, so the redirects can't interfere with any real page.
  They only do something once the old domain points here.
- Old addresses with a trailing slash (WordPress style, e.g. `/contact-us/`) work too: Next.js drops
  the slash, then the 301 fires. Two quick hops; Google follows up to 10.
- Tested locally: every old address (with and without a trailing slash) lands on its new page, and every
  new page answers normally. CSI 117 rules, World Cup 14, World Contract 9.

## Cutover checklist (per site, CSI first)

1. **Before:** Carrie approves the new site. Merge this PR (Steve).
2. **Email first, don't break it.** The domain's email (MX and related records) must be copied exactly
   as-is. Only the website records (`A` for the bare domain, `CNAME` for `www`) change. For CSI, the
   current records are listed in `world-cup-packaging/csi-email-dns-records.md` in the project files.
3. In Vercel, add both `convertingsystems.com` and `www.convertingsystems.com` to the `csi-site`
   project, with the bare domain redirecting to `www` (the address the new site treats as its main one).
4. Change the two website DNS records where the domain is registered. Wait for Vercel to show "Valid".
5. Redeploy the site once, so it switches from "hidden from Google" to "visible to Google"
   (the site does this on its own when it sees its real domain).
6. **Test** a handful of old links from the tables below in a browser: each should land on the new page.
7. In Google Search Console, verify the domain and submit `https://www.convertingsystems.com/sitemap.xml`.
8. Keep these redirects for **at least a year**. Watch Search Console's "Not found" report for a month
   and add any old address that shows up there.

Repeat for World Cup (`worldcuppack.com`) and World Contract (`worldcontractpack.com`) when they're ready.

## Decisions worth a look

- **No news, careers or privacy page on the new CSI site yet.** Old news/press posts go to About,
  careers to Contact, privacy policy to the home page. If we add those pages, point these lines there.
- Old machine pages for models the new site doesn't have yet (1008D, 1801V, 1820, 1830, 1850,
  2410, 3001S, 3000 unwinder) go to the closest category page.
- Old video pages go to the page about the machine in the video.
- World Contract's old certificate PDFs (the SQF one expired in 2014) go to the new quality section.
- Old World Cup image files (`/wp-content/uploads/...`) are not redirected; they'll simply stop
  existing, which is normal.

## CSI: convertingsystems.com (source: the old site's sitemap, 2026-12-15)

| Old address | New page | Note |
|---|---|---|
| `convertingsystems.com/mobile` | `/` |  |
| `convertingsystems.com/mobilehome` | `/` |  |
| `convertingsystems.com/firefox-redirect` | `/` |  |
| `convertingsystems.com/about-us` | `/about` |  |
| `convertingsystems.com/mobileaboutus` | `/about` |  |
| `convertingsystems.com/careers` | `/contact` | no careers page yet |
| `convertingsystems.com/mobilecareers` | `/contact` |  |
| `convertingsystems.com/mailing-list` | `/contact` |  |
| `convertingsystems.com/price-matching-program` | `/contact` |  |
| `convertingsystems.com/current-promotions` | `/contact` |  |
| `convertingsystems.com/disclaimer--privacy-policy` | `/` | no privacy page yet |
| `convertingsystems.com/mobileprivacypolicy` | `/` | News and press: no news page on the new site, so they go to About |
| `convertingsystems.com/news` | `/about` |  |
| `convertingsystems.com/news-blogs` | `/about` |  |
| `convertingsystems.com/mobilenews` | `/about` |  |
| `convertingsystems.com/news-2012` | `/about` |  |
| `convertingsystems.com/news-2012-2016` | `/about` |  |
| `convertingsystems.com/news-2013` | `/about` |  |
| `convertingsystems.com/news-2014` | `/about` |  |
| `convertingsystems.com/news-2015` | `/about` |  |
| `convertingsystems.com/news-2016` | `/about` |  |
| `convertingsystems.com/news-2017` | `/about` |  |
| `convertingsystems.com/news-2018` | `/about` |  |
| `convertingsystems.com/news-2019` | `/about` |  |
| `convertingsystems.com/press-releases` | `/about` |  |
| `convertingsystems.com/special-notices` | `/about` |  |
| `convertingsystems.com/csi-acquires-jc-press-release` | `/about` |  |
| `convertingsystems.com/csi-npe2018-happy-hour` | `/about` |  |
| `convertingsystems.com/vertical-head-bag-machine-release` | `/machines/bag-machines` | Machines: all, winders |
| `convertingsystems.com/equipment` | `/machines` |  |
| `convertingsystems.com/mobileequipment` | `/machines` |  |
| `convertingsystems.com/winderunwinder` | `/machines/winders` |  |
| `convertingsystems.com/winder-options` | `/machines/winders` |  |
| `convertingsystems.com/trim-series-winders` | `/machines/winders` |  |
| `convertingsystems.com/stretch-film-winder-2410` | `/machines/winders` |  |
| `convertingsystems.com/budget-series-winders` | `/machines/budget-winders` |  |
| `convertingsystems.com/small-dia-dt-winder-2401` | `/machines/dual-turret-winder-2401` |  |
| `convertingsystems.com/large-dia-dt-winder-3001` | `/machines/dual-turret-winder-3001` |  |
| `convertingsystems.com/large-dia-dt-winder-3011d` | `/machines/dual-turret-winder-3011d` |  |
| `convertingsystems.com/video-test-large-dia-dt-winder-3011d` | `/machines/dual-turret-winder-3011d` |  |
| `convertingsystems.com/large-dia-dt-winder-1008d` | `/machines/dual-turret-winders` |  |
| `convertingsystems.com/small-dia-st-winder-1900` | `/machines/single-turret-winder-1900` |  |
| `convertingsystems.com/large-dia-st-winder-4001` | `/machines/single-turret-winder-4001` |  |
| `convertingsystems.com/medium-dia-st-winder-3001s` | `/machines/single-turret-winders` |  |
| `convertingsystems.com/cantilevered-torque-winder` | `/machines/cantilevered-torque-winders` |  |
| `convertingsystems.com/coreless-winder` | `/machines/coreless-winder-825` |  |
| `convertingsystems.com/coreless-winder-825` | `/machines/coreless-winder-825` |  |
| `convertingsystems.com/coreless-winder-options` | `/machines/coreless-winder-825` |  |
| `convertingsystems.com/center-driven-unwinder` | `/machines/unwinders` |  |
| `convertingsystems.com/surface-driven-unwinder-3000` | `/machines/unwinders` | Machines: bag machines and separators |
| `convertingsystems.com/bag-machine` | `/machines/bag-machines` |  |
| `convertingsystems.com/bag-machine-options` | `/machines/bag-machines` |  |
| `convertingsystems.com/servo-shuttle-bag-1801` | `/machines/bag-machine-1801` |  |
| `convertingsystems.com/economy-bag-1801e` | `/machines/bag-machine-1801e` |  |
| `convertingsystems.com/vertical-head-bag-1801v` | `/machines/bag-machines` |  |
| `convertingsystems.com/dual-head-bag-1820` | `/machines/bag-machines` |  |
| `convertingsystems.com/hi-spd-bottom-bag-1830` | `/machines/bag-machines` |  |
| `convertingsystems.com/hi-spd-garment-bag-1850` | `/machines/bag-machines` |  |
| `convertingsystems.com/separator` | `/machines/bag-separator` |  |
| `convertingsystems.com/csi-separator` | `/machines/bag-separator` |  |
| `convertingsystems.com/separator-options` | `/machines/bag-separator` | Add-ons and controls |
| `convertingsystems.com/auxiliary-equipment` | `/add-ons` |  |
| `convertingsystems.com/roll-lifter` | `/add-ons` |  |
| `convertingsystems.com/upgrades--controls` | `/rebuilds/controls` | Rebuilds |
| `convertingsystems.com/rebuilding-services` | `/rebuilds` |  |
| `convertingsystems.com/machine-rebuilding` | `/rebuilds` |  |
| `convertingsystems.com/winder-rebuilding` | `/rebuilds/winders` |  |
| `convertingsystems.com/coreless-rebuilding` | `/rebuilds/winders` |  |
| `convertingsystems.com/bag-machine-rebuilding` | `/rebuilds/bag-machines` |  |
| `convertingsystems.com/separator-rebuilding` | `/rebuilds/separators` | Parts and service |
| `convertingsystems.com/about-csi--csi-parts` | `/parts` |  |
| `convertingsystems.com/about-csi--csi-parts-old` | `/parts` |  |
| `convertingsystems.com/in-house-part-fabrication` | `/parts` |  |
| `convertingsystems.com/bag-machine-part-rebuilds--kits` | `/parts` |  |
| `convertingsystems.com/support` | `/service/post-sales-support` |  |
| `convertingsystems.com/error-code-look-up` | `/service/post-sales-support` | Videos: each goes to the page about that machine |
| `convertingsystems.com/videos` | `/machines` |  |
| `convertingsystems.com/videos_1001dwinderrebuilddemo` | `/rebuilds/winders` |  |
| `convertingsystems.com/videos_1001dwinderrebuilddemosheeting` | `/rebuilds/winders` |  |
| `convertingsystems.com/videos_cmd-4013-winder-rebuild` | `/rebuilds/winders` |  |
| `convertingsystems.com/videos_825corelesswinderrebuildfeatures` | `/rebuilds/winders` |  |
| `convertingsystems.com/videos_825corelesswinderfeatures` | `/machines/coreless-winder-825` |  |
| `convertingsystems.com/videos_124winderautotransfervideo1` | `/machines/winders` |  |
| `convertingsystems.com/videos_124winderautotransfervideo2` | `/machines/winders` |  |
| `convertingsystems.com/videos_sanostwwinder` | `/machines/winders` |  |
| `convertingsystems.com/videos_sanostwwindercutover` | `/machines/winders` |  |
| `convertingsystems.com/videos_3001winderautotransfer` | `/machines/dual-turret-winder-3001` |  |
| `convertingsystems.com/videos_3001winderfeatures` | `/machines/dual-turret-winder-3001` |  |
| `convertingsystems.com/videos_1900sowinder` | `/machines/single-turret-winder-1900` |  |
| `convertingsystems.com/videos_budgetwinderfeatures` | `/machines/budget-winders` |  |
| `convertingsystems.com/videos_1801bagmachine` | `/machines/bag-machine-1801` |  |
| `convertingsystems.com/videos_bag_machine_start_up_and_operation` | `/service/start-ups` |  |
| `convertingsystems.com/videos_gec3800wicketer` | `/rebuilds/bag-machines` |  |
| `convertingsystems.com/videos_separator_running` | `/machines/bag-separator` |  |
| `convertingsystems.com/videos_separator_running2` | `/machines/bag-separator` |  |
| `convertingsystems.com/videos_aquickwaytoorderparts` | `/parts` |  |
| `convertingsystems.com/videos_partstutorial` | `/parts` |  |
| `convertingsystems.com/videos_quicktips_csi_account_setup` | `/parts` |  |
| `convertingsystems.com/videos_quicktips_csiparts_account` | `/parts` |  |
| `convertingsystems.com/videos_quicktips_discounts` | `/parts` |  |
| `convertingsystems.com/videos_quicktips_po_number` | `/parts` |  |
| `convertingsystems.com/videos_template` | `/` | Blog posts (/p/...) |
| `convertingsystems.com/p/new-competitor-price-matching-program` | `/contact` |  |
| `convertingsystems.com/p/new-loaner-program-for-bag-machines-winders` | `/rebuilds/loaner-program` |  |
| `convertingsystems.com/p/year-end-10-off-parts-promotion` | `/parts` |  |
| `convertingsystems.com/p/looking-for-jc-bag-machine-parts` | `/parts` |  |
| `convertingsystems.com/p/for-sale-1-year-old-high-speed-bag-machine` | `/machines/bag-machines` |  |
| `convertingsystems.com/p/new-tool-free-adjustments-for-bag-machines` | `/machines/bag-machines` |  |
| `convertingsystems.com/p/launching-at-npe2018-new-vertical-head-bag-machine` | `/machines/bag-machines` |  |
| `convertingsystems.com/p/new-upgraded-hmi-on-csi-1801e-bag-machine` | `/machines/bag-machine-1801e` |  |
| `convertingsystems.com/p/new-csi-model-4001-40-single-turret-winder` | `/machines/single-turret-winder-4001` |  |
| `convertingsystems.com/p/new-csi-model-3001s-32-diameter-single-turret-winder` | `/machines/single-turret-winders` |  |
| `convertingsystems.com/p/new-gec-1008d-premier-rebuilding-services` | `/rebuilds/winders` |  |
| `convertingsystems.com/p/foster-roll-lifters-added-to-our-product-line` | `/add-ons` |  |
| `convertingsystems.com/p/new-changes-coming-to-our-website` | `/` | Catch-alls for anything in these old families not listed above |
| `convertingsystems.com/p/:slug` | `/about` |  |
| `convertingsystems.com/videos_:slug` | `/machines` |  |

## World Cup: worldcuppack.com (source: the old WordPress sitemaps)

| Old address | New page | Note |
|---|---|---|
| `worldcuppack.com/home` | `/` |  |
| `worldcuppack.com/product-line` | `/machines` |  |
| `worldcuppack.com/product-entries/rotary` | `/machines` |  |
| `worldcuppack.com/product-entries/inline` | `/machines` |  |
| `worldcuppack.com/product-item/rotary-8-12` | `/machines/rotary-8-12` |  |
| `worldcuppack.com/product-item/rotary-8-80` | `/machines/rotary-8-80` |  |
| `worldcuppack.com/product-item/rotary-12-32` | `/machines/rotary-12-32` |  |
| `worldcuppack.com/product-item/rotary-16-32` | `/machines/rotary-16-32-dual` |  |
| `worldcuppack.com/product-item/in-line-machine` | `/machines` |  |
| `worldcuppack.com/contact-us` | `/contact` |  |
| `worldcuppack.com/contact-world-cup-package-for-parts-or-services` | `/contact` |  |
| `worldcuppack.com/privacy-policy` | `/` | no privacy page yet |
| `worldcuppack.com/product-item/:slug` | `/machines` |  |
| `worldcuppack.com/product-entries/:slug` | `/machines` |  |

## World Contract: worldcontractpack.com (no sitemap; pages found via search)

| Old address | New page | Note |
|---|---|---|
| `worldcontractpack.com/index.php` | `/` |  |
| `worldcontractpack.com/services.php` | `/services` |  |
| `worldcontractpack.com/materials.php` | `/services` |  |
| `worldcontractpack.com/pictures.php` | `/services` |  |
| `worldcontractpack.com/certifications.php` | `/#quality` | Old certificate PDFs (the SQF one is from 2014 and expired): send people |
| `worldcontractpack.com/Certifications/:file*` | `/#quality` | Pages that may have existed but are not in Google today |
| `worldcontractpack.com/about.php` | `/` |  |
| `worldcontractpack.com/contact.php` | `/contact` |  |
| `worldcontractpack.com/:page.php` | `/` |  |
