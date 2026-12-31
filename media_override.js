/* VELDEN — 63 curated minimal-mark editorial plates (auto-wired). */
(function () {
  var BASE = (typeof ASSET_BASE !== 'undefined' ? ASSET_BASE : 'https://www.gstatic.com/aistudio/starter-apps/assets/art-director-curator-portfolio/');
  var M = window.MEDIA;
  if (!M) return;
  var OVERRIDES = {
  "archive-0": {
    "imageUrl": BASE + "archive-0.webp",
    "alt": "Oostpoort Library — domino cascade of blank linen volumes stopped by a solid brass bookend"
  },
  "archive-1": {
    "imageUrl": BASE + "archive-1.webp",
    "alt": "Teatro Minimo — cracked natural walnut cradling a lit gilded crimson-velvet miniature stage"
  },
  "archive-2": {
    "imageUrl": BASE + "archive-2.webp",
    "alt": "Rhein Quarterly — single continuous wave line carved in board-formed concrete along the Rhine"
  },
  "archive-3": {
    "imageUrl": BASE + "archive-3.webp",
    "alt": "Gras Bakery — tomato-red glazed tile corner bakery crowned by an embossed golden wheat sheaf"
  },
  "archive-4": {
    "imageUrl": BASE + "archive-4.webp",
    "alt": "Stencil Mono — suspended brass stencil casting solid dark-charcoal steel forms onto its shadow"
  },
  "archive-5": {
    "imageUrl": BASE + "archive-5.webp",
    "alt": "Kleinbasel Nights — mirror ball sunk into wet concrete beneath a single ultraviolet beam"
  },
  "atlas-elevation": {
    "imageUrl": BASE + "atlas-elevation.webp",
    "alt": "A whitewashed alpine study, one window and a graphite datum line."
  },
  "atlas-hero": {
    "imageUrl": BASE + "atlas-hero.webp",
    "alt": "Clothbound volume with a lit miniature wooden door set flush into the white page block"
  },
  "atlas-index": {
    "imageUrl": BASE + "atlas-index.webp",
    "alt": "Six plaster room models stepping up in scale, each lit from one window."
  },
  "atlas-plans": {
    "imageUrl": BASE + "atlas-plans.webp",
    "alt": "Dove-grey clothbound hardcover sliding from its graphite slipcase with foiled 1:50 room outline"
  },
  "atlas-scale": {
    "imageUrl": BASE + "atlas-scale.webp",
    "alt": "Dove-grey cloth banner with minimalist 1:50 room glyph hung in a snowy Zürich courtyard"
  },
  "atlas-spine": {
    "imageUrl": BASE + "atlas-spine.webp",
    "alt": "Full-scale miniature room sliced clean in half like an architectural section drawing"
  },
  "atlas-spread": {
    "imageUrl": BASE + "atlas-spread.webp",
    "alt": "Wordless floor plans of tiny rooms across a lay-flat spread."
  },
  "basalt-glyphs": {
    "imageUrl": BASE + "basalt-glyphs.webp",
    "alt": "Three basalt hexagonal columns of three proportions standing in still tidewater."
  },
  "basalt-grid": {
    "imageUrl": BASE + "basalt-grid.webp",
    "alt": "Hexagonal skylight oculus projecting a crisp hexagon of daylight onto obsidian stone floor"
  },
  "basalt-hero": {
    "imageUrl": BASE + "basalt-hero.webp",
    "alt": "Hexagonal black basalt column sharpened into a pencil beside steel sharpener and mineral curls"
  },
  "basalt-numerals": {
    "imageUrl": BASE + "basalt-numerals.webp",
    "alt": "A basalt and lava-orange steel bench with one hexagonal aperture, in a foundry courtyard."
  },
  "basalt-scale": {
    "imageUrl": BASE + "basalt-scale.webp",
    "alt": "Six basalt prisms stepping down in scale until they scatter into shards."
  },
  "basalt-specimen": {
    "imageUrl": BASE + "basalt-specimen.webp",
    "alt": "A folded broadside portfolio debossed with a honeycomb of bare hexagons."
  },
  "basalt-widths": {
    "imageUrl": BASE + "basalt-widths.webp",
    "alt": "Zero-curve faceted black obsidian sphere resting inside a sunlit limestone quarry"
  },
  "halde-facade": {
    "imageUrl": BASE + "halde-facade.webp",
    "alt": "Fifteen-metre signal-red H painted across the 1911 salt-warehouse nave wall"
  },
  "halde-grid": {
    "imageUrl": BASE + "halde-grid.webp",
    "alt": "Morning sun bars cross the old salt warehouse nave toward a black steel H."
  },
  "halde-hero": {
    "imageUrl": BASE + "halde-hero.webp",
    "alt": "Two compressed rock-salt piers hoisting a raw steel I-beam into the shifting Halde H"
  },
  "halde-poster": {
    "imageUrl": BASE + "halde-poster.webp",
    "alt": "Exhibition tote and poster tube, carrying only the shifting-crossbar H."
  },
  "halde-season": {
    "imageUrl": BASE + "halde-season.webp",
    "alt": "Signal-red ladder planted in a salt dune with its single rung raised to the top"
  },
  "halde-signage": {
    "imageUrl": BASE + "halde-signage.webp",
    "alt": "Enamel flag sign on the Rhine facade, a cyclist passing below."
  },
  "halde-ticket": {
    "imageUrl": BASE + "halde-ticket.webp",
    "alt": "Nine admission cards; the H crossbar climbs from bottom to top across the fan."
  },
  "kanaal-fog": {
    "imageUrl": BASE + "kanaal-fog.webp",
    "alt": "Vitreous-enamel directional arrow blade rising through dawn river fog"
  },
  "kanaal-grid": {
    "imageUrl": BASE + "kanaal-grid.webp",
    "alt": "Four enamel wayfinding tiles, each with one bare arrow."
  },
  "kanaal-hero": {
    "imageUrl": BASE + "kanaal-hero.webp",
    "alt": "Blue-hour ferry gantry box glowing with a single yellow arrow over the IJ."
  },
  "kanaal-pier": {
    "imageUrl": BASE + "kanaal-pier.webp",
    "alt": "Ferry-yellow vitreous-enamel commuter mug resting on the wet IJ ferry rail"
  },
  "kanaal-route": {
    "imageUrl": BASE + "kanaal-route.webp",
    "alt": "Solid ferry-yellow architectural wayfinding band crossing the foggy IJ at blue hour"
  },
  "kanaal-sign": {
    "imageUrl": BASE + "kanaal-sign.webp",
    "alt": "A blank brass compass whose needle has become a yellow wayfinding arrow."
  },
  "kanaal-specimen": {
    "imageUrl": BASE + "kanaal-specimen.webp",
    "alt": "Slender vitreous-enamel wayfinding pylon with ferry-yellow directional arrow at the IJ pier"
  },
  "lenz-band": {
    "imageUrl": BASE + "lenz-band.webp",
    "alt": "Three wrapped reams, each pressed with one inkless oval lens."
  },
  "lenz-emboss": {
    "imageUrl": BASE + "lenz-emboss.webp",
    "alt": "Brass-riveted paper swatch fan pressed with the inkless 1884 oval lens emboss"
  },
  "lenz-fan": {
    "imageUrl": BASE + "lenz-fan.webp",
    "alt": "Blind-recessed oval wall relief inside the Black Forest mill drying loft"
  },
  "lenz-hero": {
    "imageUrl": BASE + "lenz-hero.webp",
    "alt": "Cast-iron anvil balanced effortlessly atop an unbleached kraft-wrapped paper cube"
  },
  "lenz-ledger": {
    "imageUrl": BASE + "lenz-ledger.webp",
    "alt": "Open swatch ledger with crimson stitching beside a brass oval embossing die."
  },
  "lenz-spec": {
    "imageUrl": BASE + "lenz-spec.webp",
    "alt": "A paper column with an oval lens cut clean through, daylight pouring in."
  },
  "lenz-streams": {
    "imageUrl": BASE + "lenz-streams.webp",
    "alt": "Unmarked moss-green mill van carrying a tonal oval emboss in the foggy Schopfheim yard"
  },
  "mono-glaze": {
    "imageUrl": BASE + "mono-glaze.webp",
    "alt": "A brass stamp, one pressed ring and a single pooled drop of cobalt glaze."
  },
  "mono-grid": {
    "imageUrl": BASE + "mono-grid.webp",
    "alt": "Four seasonal vessels in quiet rhythm along a sunlit plaster bench."
  },
  "mono-hero": {
    "imageUrl": BASE + "mono-hero.webp",
    "alt": "Pooled cobalt stoneware espresso set beside a flipped saucer showing the circular clay ring stamp"
  },
  "mono-pack": {
    "imageUrl": BASE + "mono-pack.webp",
    "alt": "Three-metre stoneware vessel half-dipped in glossy cobalt glaze in an open ochre field"
  },
  "mono-profile": {
    "imageUrl": BASE + "mono-profile.webp",
    "alt": "Cobalt-glazed stoneware circular ring disc hanging from a wrought-iron bracket in Ghent"
  },
  "mono-receipt": {
    "imageUrl": BASE + "mono-receipt.webp",
    "alt": "An open studio box cradling a cobalt vessel, with one blind-embossed ring card."
  },
  "mono-stamp": {
    "imageUrl": BASE + "mono-stamp.webp",
    "alt": "Acid-etched circular glass ring framing a single cobalt vessel and casting its shadow inside"
  },
  "saltwater-hero": {
    "imageUrl": BASE + "saltwater-hero.webp",
    "alt": "Twelve-inch vinyl record pressed into wet North Sea sand as concentric tide ripples"
  },
  "saltwater-label": {
    "imageUrl": BASE + "saltwater-label.webp",
    "alt": "Concentric harbour-teal and coral tide arcs painted across a Rotterdam warehouse door"
  },
  "saltwater-poster": {
    "imageUrl": BASE + "saltwater-poster.webp",
    "alt": "Monumental matte-coral steel tide-ring arcs rising from a North Sea mudflat"
  },
  "saltwater-proof": {
    "imageUrl": BASE + "saltwater-proof.webp",
    "alt": "Five uncoated sleeves, each debossed with broken tide-ring arcs."
  },
  "saltwater-rings": {
    "imageUrl": BASE + "saltwater-rings.webp",
    "alt": "Harbour-teal waterfront listening kiosk with coral tide-ring arcs at foggy dawn"
  },
  "saltwater-series": {
    "imageUrl": BASE + "saltwater-series.webp",
    "alt": "Uncoated linen vinyl box set with debossed coral tide-ring sleeve and harbour-teal pressing"
  },
  "saltwater-spines": {
    "imageUrl": BASE + "saltwater-spines.webp",
    "alt": "A coral record half-submerged, split by the refraction of harbour water."
  },
  "studio-desk": {
    "imageUrl": BASE + "studio-desk.webp",
    "alt": "Waxed canvas studio tool roll, scalpel, bone folder, and cutting mat beside the Amsterdam canal"
  },
  "vrij-angles": {
    "imageUrl": BASE + "vrij-angles.webp",
    "alt": "Tilted fluorescent-orange circular stage balanced on one point by double bass and drum kit"
  },
  "vrij-hero": {
    "imageUrl": BASE + "vrij-hero.webp",
    "alt": "Unbleached cotton canvas tote screenprinted with one oversized rotated fluorescent-orange V"
  },
  "vrij-pass": {
    "imageUrl": BASE + "vrij-pass.webp",
    "alt": "Five stencil-printed festival passes, each V rotated to its own angle."
  },
  "vrij-poster": {
    "imageUrl": BASE + "vrij-poster.webp",
    "alt": "Fluorescent-orange flags with musician-rotated black V marks fluttering over Utrecht canal"
  },
  "vrij-riso": {
    "imageUrl": BASE + "vrij-riso.webp",
    "alt": "An orange chevron balancing impossibly in a saxophone bell."
  },
  "vrij-schedule": {
    "imageUrl": BASE + "vrij-schedule.webp",
    "alt": "Twelve rotated-V posters pasted across a concrete foyer, one passer-by for scale."
  },
  "vrij-stage": {
    "imageUrl": BASE + "vrij-stage.webp",
    "alt": "Monumental rotated fluorescent-orange V projected onto a concrete concert stage behind double bass"
  }
};
  Object.keys(OVERRIDES).forEach(function (k) {
    if (!M[k]) return;
    M[k].imageUrl = OVERRIDES[k].imageUrl;
    if (OVERRIDES[k].alt) M[k].alt = OVERRIDES[k].alt;
  });
})();
