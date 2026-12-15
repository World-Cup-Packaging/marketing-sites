// Old convertingsystems.com addresses → their new page on this site.
//
// Why: when convertingsystems.com is pointed at this site, people (and Google)
// will still arrive on the old addresses from bookmarks, emails, brochures and
// search results. Each line below sends one old address to the closest new page
// with a permanent (301) redirect, so visitors land somewhere useful and Google
// moves the old page's search ranking over to the new page.
//
// These only fire on the OLD paths, which no page on the new site uses, so they
// are harmless before cutover. Keep the list for at least a year after cutover.
//
// Format: [old path, new path]. Old addresses ending in "/" work too.
// Order matters only for the catch-alls at the bottom.

type Legacy = [from: string, to: string];

export const legacy: Legacy[] = [
  // Home, about, contact
  ["/mobile", "/"],
  ["/mobilehome", "/"],
  ["/firefox-redirect", "/"],
  ["/about-us", "/about"],
  ["/mobileaboutus", "/about"],
  ["/careers", "/contact"], // no careers page yet
  ["/mobilecareers", "/contact"],
  ["/mailing-list", "/contact"],
  ["/price-matching-program", "/contact"],
  ["/current-promotions", "/contact"],
  ["/disclaimer--privacy-policy", "/"], // no privacy page yet
  ["/mobileprivacypolicy", "/"],

  // News and press: no news page on the new site, so they go to About
  ["/news", "/about"],
  ["/news-blogs", "/about"],
  ["/mobilenews", "/about"],
  ["/news-2012", "/about"],
  ["/news-2012-2016", "/about"],
  ["/news-2013", "/about"],
  ["/news-2014", "/about"],
  ["/news-2015", "/about"],
  ["/news-2016", "/about"],
  ["/news-2017", "/about"],
  ["/news-2018", "/about"],
  ["/news-2019", "/about"],
  ["/press-releases", "/about"],
  ["/special-notices", "/about"],
  ["/csi-acquires-jc-press-release", "/about"],
  ["/csi-npe2018-happy-hour", "/about"],
  ["/vertical-head-bag-machine-release", "/machines/bag-machines"],

  // Machines: all, winders
  ["/equipment", "/machines"],
  ["/mobileequipment", "/machines"],
  ["/winderunwinder", "/machines/winders"],
  ["/winder-options", "/machines/winders"],
  ["/trim-series-winders", "/machines/winders"],
  ["/stretch-film-winder-2410", "/machines/winders"],
  ["/budget-series-winders", "/machines/budget-winders"],
  ["/small-dia-dt-winder-2401", "/machines/dual-turret-winder-2401"],
  ["/large-dia-dt-winder-3001", "/machines/dual-turret-winder-3001"],
  ["/large-dia-dt-winder-3011d", "/machines/dual-turret-winder-3011d"],
  ["/video-test-large-dia-dt-winder-3011d", "/machines/dual-turret-winder-3011d"],
  ["/large-dia-dt-winder-1008d", "/machines/dual-turret-winders"],
  ["/small-dia-st-winder-1900", "/machines/single-turret-winder-1900"],
  ["/large-dia-st-winder-4001", "/machines/single-turret-winder-4001"],
  ["/medium-dia-st-winder-3001s", "/machines/single-turret-winders"],
  ["/cantilevered-torque-winder", "/machines/cantilevered-torque-winders"],
  ["/coreless-winder", "/machines/coreless-winder-825"],
  ["/coreless-winder-825", "/machines/coreless-winder-825"],
  ["/coreless-winder-options", "/machines/coreless-winder-825"],
  ["/center-driven-unwinder", "/machines/unwinders"],
  ["/surface-driven-unwinder-3000", "/machines/unwinders"],

  // Machines: bag machines and separators
  ["/bag-machine", "/machines/bag-machines"],
  ["/bag-machine-options", "/machines/bag-machines"],
  ["/servo-shuttle-bag-1801", "/machines/bag-machine-1801"],
  ["/economy-bag-1801e", "/machines/bag-machine-1801e"],
  ["/vertical-head-bag-1801v", "/machines/bag-machines"],
  ["/dual-head-bag-1820", "/machines/bag-machines"],
  ["/hi-spd-bottom-bag-1830", "/machines/bag-machines"],
  ["/hi-spd-garment-bag-1850", "/machines/bag-machines"],
  ["/separator", "/machines/bag-separator"],
  ["/csi-separator", "/machines/bag-separator"],
  ["/separator-options", "/machines/bag-separator"],

  // Add-ons and controls
  ["/auxiliary-equipment", "/add-ons"],
  ["/roll-lifter", "/add-ons"],
  ["/upgrades--controls", "/rebuilds/controls"],

  // Rebuilds
  ["/rebuilding-services", "/rebuilds"],
  ["/machine-rebuilding", "/rebuilds"],
  ["/winder-rebuilding", "/rebuilds/winders"],
  ["/coreless-rebuilding", "/rebuilds/winders"],
  ["/bag-machine-rebuilding", "/rebuilds/bag-machines"],
  ["/separator-rebuilding", "/rebuilds/separators"],

  // Parts and service
  ["/about-csi--csi-parts", "/parts"],
  ["/about-csi--csi-parts-old", "/parts"],
  ["/in-house-part-fabrication", "/parts"],
  ["/bag-machine-part-rebuilds--kits", "/parts"],
  ["/support", "/service/post-sales-support"],
  ["/error-code-look-up", "/service/post-sales-support"],

  // Videos: each goes to the page about that machine
  ["/videos", "/machines"],
  ["/videos_1001dwinderrebuilddemo", "/rebuilds/winders"],
  ["/videos_1001dwinderrebuilddemosheeting", "/rebuilds/winders"],
  ["/videos_cmd-4013-winder-rebuild", "/rebuilds/winders"],
  ["/videos_825corelesswinderrebuildfeatures", "/rebuilds/winders"],
  ["/videos_825corelesswinderfeatures", "/machines/coreless-winder-825"],
  ["/videos_124winderautotransfervideo1", "/machines/winders"],
  ["/videos_124winderautotransfervideo2", "/machines/winders"],
  ["/videos_sanostwwinder", "/machines/winders"],
  ["/videos_sanostwwindercutover", "/machines/winders"],
  ["/videos_3001winderautotransfer", "/machines/dual-turret-winder-3001"],
  ["/videos_3001winderfeatures", "/machines/dual-turret-winder-3001"],
  ["/videos_1900sowinder", "/machines/single-turret-winder-1900"],
  ["/videos_budgetwinderfeatures", "/machines/budget-winders"],
  ["/videos_1801bagmachine", "/machines/bag-machine-1801"],
  ["/videos_bag_machine_start_up_and_operation", "/service/start-ups"],
  ["/videos_gec3800wicketer", "/rebuilds/bag-machines"],
  ["/videos_separator_running", "/machines/bag-separator"],
  ["/videos_separator_running2", "/machines/bag-separator"],
  ["/videos_aquickwaytoorderparts", "/parts"],
  ["/videos_partstutorial", "/parts"],
  ["/videos_quicktips_csi_account_setup", "/parts"],
  ["/videos_quicktips_csiparts_account", "/parts"],
  ["/videos_quicktips_discounts", "/parts"],
  ["/videos_quicktips_po_number", "/parts"],
  ["/videos_template", "/"],

  // Blog posts (/p/...)
  ["/p/new-competitor-price-matching-program", "/contact"],
  ["/p/new-loaner-program-for-bag-machines-winders", "/rebuilds/loaner-program"],
  ["/p/year-end-10-off-parts-promotion", "/parts"],
  ["/p/looking-for-jc-bag-machine-parts", "/parts"],
  ["/p/for-sale-1-year-old-high-speed-bag-machine", "/machines/bag-machines"],
  ["/p/new-tool-free-adjustments-for-bag-machines", "/machines/bag-machines"],
  ["/p/launching-at-npe2018-new-vertical-head-bag-machine", "/machines/bag-machines"],
  ["/p/new-upgraded-hmi-on-csi-1801e-bag-machine", "/machines/bag-machine-1801e"],
  ["/p/new-csi-model-4001-40-single-turret-winder", "/machines/single-turret-winder-4001"],
  ["/p/new-csi-model-3001s-32-diameter-single-turret-winder", "/machines/single-turret-winders"],
  ["/p/new-gec-1008d-premier-rebuilding-services", "/rebuilds/winders"],
  ["/p/foster-roll-lifters-added-to-our-product-line", "/add-ons"],
  ["/p/new-changes-coming-to-our-website", "/"],

  // Catch-alls for anything in these old families not listed above
  ["/p/:slug", "/about"],
  ["/videos_:slug", "/machines"],
];
