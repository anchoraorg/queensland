# Header Mega-Menu CSS & Icons Fix Plan

## Analysis Summary

Looking at the live site markup and CSS, I can confirm:

1. **The extracted CSS DOES contain the relevant classes** used in the markup. Key matches:
   - `.lhGjHd` — The mega-menu dialog inner container (3-column flex layout with `.col` children)
   - `.jZZuLG` — Column section headings (teal, 1.125rem, 700 weight, uppercase)
   - `.DvGND` — Link items (0.875rem, 500 weight, uppercase)
   - `.kWrMmS` — Icon images inside links (`width: 1.85rem`, `vertical-align: middle`)
   - `.epRfcl` — Third column (image grid/hotspots section)
   - `.gMuJOR` — Card title text (0.75rem, bold, uppercase)
   - `.keCNrx` — Card description text (0.75rem)
   - `.lfXVqS` — Nav buttons (Trade Gothic, 1.25rem, 700 weight, uppercase)
   - `.lkXThr` — Dialog element (fixed position, full-width below header)

2. **The icons are served from the Queensland.com DAM** (`/content/dam/teq/consumer/global/icons/nav-icons/grey-icons/...`) — these are publicly accessible via `https://www.queensland.com/content/dam/...`

3. **The icon images in ALL mega-menu panels** (not just "Places to Go") have icons for their second columns — Event Types, Traveller Type, Other Deals all have charcoal SVG icons from `/content/dam/teq/consumer/global/navigation-icons-and-images/icons/charcoal/`

## Checklist

- [ ] Download all navigation icons from queensland.com DAM and upload to our AEM DAM
- [ ] Update header.js to use AEM DAM paths for destination type icons (Places to Go panel)
- [ ] Add icons to "Plan Your Holiday" panel → Traveller Type column (partner.svg, partner-and-kids.svg, lone-traveler.svg, group.svg, in-laws.svg, accessible.svg)
- [ ] Add icons to "What's on" panel → Event Types column (arts-and-culture.svg, food-and-drink.svg, markets-shopping.svg, music.svg, endurance.svg, sports.svg)
- [ ] Add icons to "Deals" panel → Other Deals column (all.svg, beaches.svg, beach-deals.svg, great-barrier-reef.svg)
- [ ] Update CSS to match live site's `.kWrMmS` styling: `width: 1.85rem; height: auto; vertical-align: middle; padding-right: 4px;`
- [ ] Update CSS to match `.has-icon` link styling: `padding: 0.25rem 0 0.25rem 3rem; position: relative;` with icon positioned absolute left
- [ ] Verify all icon images load correctly on EDS preview
- [ ] Commit and push changes

## Key CSS Properties from Live Site (for icons in mega-menu)

```css
/* Icon images in nav links */
.kWrMmS {
  height: auto;
  width: 1.85rem;
  vertical-align: middle;
  padding-right: 4px;
}

/* Links with icons have special padding */
.lhGjHd ul li a.has-icon {
  padding: 0.25rem 0 0.25rem 3rem;
}
.lhGjHd ul li a.has-icon::after {
  left: 3rem;
  width: calc(100% - 3rem);
}
.lhGjHd ul li a.has-icon img {
  width: 2.125rem;
  height: auto;
  position: absolute;
  top: 50%;
  left: 0;
  transform: translateY(-50%);
}
```

## Icon URLs to Download/Use

All icons from `https://www.queensland.com/content/dam/teq/consumer/global/`:

**Destination Type (grey-icons):**
- `icons/nav-icons/grey-icons/Icon Files_Beaches_Grey.png`
- `icons/nav-icons/grey-icons/Icon Files_City_Grey.png`
- `icons/nav-icons/grey-icons/Icon Files_OutbackCountry_Charcoal.png`
- `icons/nav-icons/grey-icons/Icon Files_GreatBarrierReef_Grey.png`
- `icons/nav-icons/grey-icons/Icon Files_Islands_Grey.png`
- `navigation-icons-and-images/icons/charcoal/nationsl-parks.svg`

**Traveller Type (charcoal SVGs):**
- `navigation-icons-and-images/icons/charcoal/partner.svg`
- `navigation-icons-and-images/icons/charcoal/partner-and-kids.svg`
- `navigation-icons-and-images/icons/charcoal/lone-traveler.svg`
- `navigation-icons-and-images/icons/charcoal/group.svg`
- `navigation-icons-and-images/icons/charcoal/in-laws.svg`
- `navigation-icons-and-images/icons/charcoal/accessible.svg`

**Event Types (charcoal SVGs):**
- `navigation-icons-and-images/icons/charcoal/arts-and-culture.svg`
- `navigation-icons-and-images/icons/charcoal/food-and-drink.svg`
- `navigation-icons-and-images/icons/charcoal/markets-shopping.svg`
- `navigation-icons-and-images/icons/charcoal/music.svg`
- `navigation-icons-and-images/icons/charcoal/endurance.svg`
- `navigation-icons-and-images/icons/charcoal/sports.svg`

**Other Deals (charcoal SVGs):**
- `navigation-icons-and-images/icons/charcoal/all.svg`
- `navigation-icons-and-images/icons/charcoal/beaches.svg`
- `navigation-icons-and-images/icons/charcoal/beach-deals.svg`
- `navigation-icons-and-images/icons/charcoal/great-barrier-reef.svg`

## Notes

- The icons are already in the `references/homepage_files/` folder locally — but those paths don't work at runtime because EDS doesn't serve from `/references/`
- The fix is to use the full `https://www.queensland.com/content/dam/...` URLs directly (publicly accessible, no auth needed)
- Alternatively, upload the SVGs to our AEM DAM at `/content/dam/queensland/nav-icons/` and reference them from there
- The current JS already has the icon injection logic — just needs correct URLs

---

*This plan requires Execute mode to implement. Switch to Execute mode to proceed with the changes.*
