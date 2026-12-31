/* VELDEN — content model. Classic script: exposes window.VELDEN_DATA */
(function () {
  var D = {};

  D.studio = {
    name: 'Mara Velden',
    short: 'Velden',
    email: 'studio@velden-studio.example',
    line: 'Brand, type and art direction for cultural institutions and independent makers.',
    desks: [
      { city: 'Amsterdam', code: 'AMS', tz: 'Europe/Amsterdam', coords: '52.37°N 4.90°E', address: 'Czaar Peterstraat 114, 1018 PR', hours: [9, 18] },
      { city: 'Basel', code: 'BSL', tz: 'Europe/Zurich', coords: '47.56°N 7.59°E', address: 'Klybeckstrasse 61, 4057', hours: [8, 17] }
    ],
    availability: 'Booking from March 2027 — two slots left in Q2.'
  };

  D.disciplines = [
    { id: 'brand', label: 'Brand', abbr: 'BR' },
    { id: 'type', label: 'Type', abbr: 'TY' },
    { id: 'art', label: 'Art direction', abbr: 'AD' }
  ];

  D.projects = [
    {
      slug: 'halde-kunsthalle', title: 'Halde Kunsthalle', client: 'Kunsthalle Halde, Basel', year: 2025,
      disc: ['brand', 'type'], sector: 'Contemporary art', city: 'Basel', depth: 'deep', motif: 'halde', layout: 'A',
      lede: 'An identity whose letter H moves its crossbar for every exhibition.',
      summary: 'A new identity, signage and poster programme for a former salt warehouse turned contemporary art hall on the Rhine.',
      meta: { role: 'Identity, signage, poster system', team: 'M. Velden, J. Arnaud, P. Okafor', duration: '14 months' },
      sections: [
        { label: 'brief', body: ['Halde had three directors in six years and a name nobody outside Kleinbasel could pronounce. The building — a 1911 salt store with a 40-metre nave — was the only thing people remembered. The brief asked for an identity that could carry nine exhibitions a year without hiring an agency for each of them.'] },
        { label: 'approach', body: ['We drew the H from the warehouse itself: two piers and a beam. The beam is the only moving part. Its height is set by the exhibition number, so the first show of the year sits low and the last sits near the capitals — a calendar you can read from the tram.', 'Every poster is set on a 9-column grid taken from the nave windows. Curators fill a template; the system decides where the crossbar, the title and the dates land. In the first year the in-house team produced 140 posters without us.'] },
        { label: 'system', body: ['Halde Grotesk is a narrowed cut of our Kanaal Sans with squared terminals and a taller H. It ships in one weight, because the building only has one voice.'] }
      ],
      quote: { text: 'For the first time, the poster tells you which show this is before it tells you what the show is.', by: 'Livia Suter, Director' },
      specimen: { name: 'Halde Grotesk', glyph: 'Hh', set: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', sample: 'Salzlager am Rhein, 1911 — 9 Ausstellungen pro Jahr' },
      swatches: [{ name: 'Salt', hex: '#ECE9E2' }, { name: 'Nave', hex: '#151515' }, { name: 'Signal', hex: '#E5432D' }, { name: 'Rhine', hex: '#7E8E8A' }],
      outcomes: [{ n: '140', label: 'posters made in-house, year one' }, { n: '9', label: 'crossbar positions per season' }, { n: '1', label: 'weight, one voice' }],
      credits: ['Photography — Studio Rüegg', 'Signage fabrication — Metallbau Iselin', 'Web — Halde in-house'],
      plates: ['halde-hero', 'halde-poster', 'halde-facade', 'halde-grid', 'halde-signage', 'halde-ticket', 'halde-season'],
      editorial: {
        ruled: {
          scope: ['Visual Identity', 'Custom Display Cut', 'Poster Architecture', 'Architectural Signage'],
          featured: ['Northern Design Annual', 'Alpine Poster Archive', 'Type Index Quarterly'],
          yearLabel: 'Twenty 2025',
          label: 'Concept',
          thesis: 'A former salt warehouse on the Rhine given one structural mark that measures the exhibition year without ever changing its voice.',
          cols: [
            { title: 'Architecture as Mark', body: 'Rather than invent a graphic symbol detached from Kleinbasel, we measured the 1911 concrete nave. Two vertical piers and a single horizontal beam became the entire typographic apparatus.' },
            { title: 'Calendar in Motion', body: 'Each season holds nine shows. Moving the crossbar one ninth of the stem height per exhibition turns every poster, ticket and wall plaque into an unmistakable seasonal timestamp.' }
          ]
        },
        trio: {
          headline: 'Giving a small curatorial team the tools to publish nine exhibitions a year at full typographic rigour',
          kicker: ['Kunsthalle Halde', 'Kleinbasel, Rhine', 'Identity System 2025'],
          context: 'Between 2018 and 2024 the institution changed graphic designers four times. Visitors recognized the brick nave from the tram window, yet posters on the street never accumulated into a shared public memory.',
          challenge: 'Curators needed to produce bilingual German and English posters, wall texts and gallery sheets inside a two-week turnaround, with zero external studio dependency and strict print budgets.',
          work: ['Identity Architecture', 'Nine-Column Grid System', 'Custom Halde Grotesk Cut', 'Enamel Wayfinding Plaques', 'In-House Poster Templates', 'Ticketing & Ephemera']
        },
        trifold: {
          title: 'Nine-column discipline',
          body: [
            'The nave facade holds nine arched clerestory windows along the river. We mapped that exact proportion onto the Swiss F4 Weltformat sheet so that printed matter shares the cadence of the building itself.',
            'Inside the template, only three fields are editable: exhibition number, title and date range. Spacing, beam elevation and column alignment remain locked.',
            'By removing decorative choice, the in-house team gained speed while the street presence became immediately legible from thirty metres away.'
          ],
          pull: 'One moving crossbar turns every exhibition poster, ticket stub and facade sign into a living calendar.',
          notes: [
            'F4 Weltformat (895 × 1280 mm) printed in two spot inks on 120 g/m² blueback stock.',
            'Crossbar height interpolates in nine equal increments from 0% baseline to 100% cap height.',
            'Enamel plaques fabricated in 3 mm stove-baked steel by Metallbau Iselin in Basel.',
            'Halde Grotesk ships as a single 400 weight with tabular lining figures for date ranges.',
            'Curators generate press-ready PDFs directly from a locked editorial layout master package.',
            'Night facade H uses warm 2700K linear LEDs aligned to the original crane rail.'
          ]
        },
        spread: {
          range: '01—09',
          title: 'The Moving Crossbar: Architecture as Seasonal Typography',
          abstract: 'This monograph note examines how a single geometric variable — the elevation of a horizontal bar inside the letter H — replaced bespoke campaign art direction for Kunsthalle Halde across nine annual exhibitions.',
          notes: [
            '1  Measured survey of the 1911 Salzlager nave, Kleinbasel municipal archive, sheet 14.',
            '2  Basel Weltformat street-posting trials conducted across twelve Klybeck tram stops, Jan 2025.'
          ],
          epigraph: [
            '“Hold everything still so one part can speak.”¹',
            '“A poster seen from a tram has two seconds.”²'
          ],
          keywords: ['Exhibition Identity', 'Modular Grid', 'Weltformat', 'Wayfinding', 'Custom Grotesk'],
          essay: [
            'When we first walked the salt warehouse on a wet November morning, the nine window bays threw crisp vertical bands across the concrete floor. The building already possessed a Swiss grid; it had simply never been transcribed onto paper.',
            'By fixing the piers and allowing only the crossbar to travel upward from January to December, the identity rewards repeat visitors. Without reading a single subtitle, anyone crossing the Dreirosenbrücke knows whether the season has just opened or is drawing to a close.'
          ],
          folio: 'Monograph p. 04',
          codeTitle: 'Halde, Salzlager',
          code: 'Archive Code 01.009',
          colophon: 'Basel · Vol. 01 (2025)'
        }
      }
    },
    {
      slug: 'kanaal-sans', title: 'Kanaal Sans', client: 'Veerdienst Noord, Amsterdam', year: 2024,
      disc: ['type'], sector: 'Public transport', city: 'Amsterdam', depth: 'deep', motif: 'kanaal', layout: 'B',
      lede: 'A wayfinding typeface for six ferries crossing the IJ, readable at forty metres in fog.',
      summary: 'A custom typeface and signage grammar for a free ferry network carrying 80,000 people a day across the IJ.',
      meta: { role: 'Type design, wayfinding grammar', team: 'M. Velden, T. de Wit', duration: '22 months' },
      sections: [
        { label: 'brief', body: ['The ferries ran on four typefaces and a hand-painted arrow from 1987. Signs were lit from below, wet half the year, and read by cyclists moving at twenty kilometres an hour. Veerdienst Noord wanted one voice from the pier to the timetable app.'] },
        { label: 'approach', body: ['We tested letterforms on a wet perspex panel on the Buiksloterweg pier at 7am for five weeks. Open apertures survived; tight counters closed in rain. The final design has an x-height of 0.56 em, flat-sided rounds and a tabular figure set wide enough to read “4” from “1” at forty metres.', 'Arrows are part of the font. A single keystroke combines direction and minutes — so the arrow and the waiting time can never drift apart on a sign.'] },
        { label: 'system', body: ['Kanaal Sans ships in Regular and Signal, the latter with a 4% wider stance and heavier punctuation for backlit panels.'] }
      ],
      quote: { text: 'The arrow and the minutes are one character. That has quietly stopped a lot of running.', by: 'Henk Verbeek, Operations' },
      specimen: { name: 'Kanaal Sans Signal', glyph: 'Aa', set: '0123456789 → ← ↑ ↗', sample: 'Buiksloterweg 4 min → Centraal Station' },
      swatches: [{ name: 'IJ blue', hex: '#1B3FA0' }, { name: 'Pier white', hex: '#F7F6F1' }, { name: 'Ferry yellow', hex: '#F6D23A' }, { name: 'Night', hex: '#0F1A33' }],
      outcomes: [{ n: '40 m', label: 'legibility in fog test' }, { n: '612', label: 'glyphs incl. arrows' }, { n: '6', label: 'ferry lines, one voice' }],
      credits: ['Signage engineering — Lichtbak & Co.', 'Mastering — Tine de Wit', 'Testing — 34 commuters, 5 weeks'],
      plates: ['kanaal-hero', 'kanaal-sign', 'kanaal-specimen', 'kanaal-pier', 'kanaal-route', 'kanaal-grid', 'kanaal-fog'],
      editorial: {
        ruled: {
          scope: ['Custom Typeface', 'Wayfinding Grammar', 'Backlit Optics', 'Timetable Typography'],
          featured: ['Civic Typography Prize', 'Lowlands Design Annual', 'Type Index Quarterly'],
          yearLabel: 'Twenty 2024',
          label: 'Optics',
          thesis: 'An open-counter wayfinding sans engineered specifically for salt air, backlit perspex halation and cyclists moving at twenty kilometres an hour.',
          cols: [
            { title: 'Counter Architecture', body: 'When light pushes through wet acrylic, narrow strokes bloom and close. Kanaal Sans widens internal bowls by 8% and flattens exterior curves so letters stay sharp in mist.' },
            { title: 'Ligature Arrows', body: 'Directional arrows share the exact stem thickness and cap height of the numerals, bound via OpenType ligatures so waiting times and slipway directions stay optically locked.' }
          ]
        },
        trio: {
          headline: 'Unifying six ferry crossings and eighty thousand daily commuters under one fog-tested voice',
          kicker: ['Veerdienst Noord', 'IJ Waterfront, AMS', 'Type & Signage 2024'],
          context: 'Six municipal ferry routes link Centraal Station to Amsterdam-Noord around the clock. Over thirty-five years, pier signage accumulated four mismatched sans-serifs and uneven LED countdown boards.',
          challenge: 'Letters had to remain instantly distinguishable from forty metres in November drizzle, on glowing overhead gantries as well as on small phone screens.',
          work: ['612-Glyph Custom Font', 'Signal Backlit Optical Cut', 'Directional Arrow Ligatures', 'Pier Monolith Layouts', 'Network Diagram System', 'Field Legibility Trials']
        },
        trifold: {
          title: 'Tested on the 07:00 crossing',
          body: [
            'Screen simulations fail to reproduce the glare of wet perspex at dawn. Every proof of Kanaal Sans was silk-screened onto polycarbonate sheets and mounted beside slipway F3.',
            'Thirty-four regular commuters read random destination strings at ten, twenty-five and forty metres while our studio logged every misread figure.',
            'Figures 1, 4 and 7 were redrawn four times until error rates dropped to zero even through harbour fog.'
          ],
          pull: 'Open apertures survive rain and halation; tight counters disappear ten metres before the pier.',
          notes: [
            'x-height set at 560 units on a 1000 UPM grid for tall lowercase silhouettes.',
            'Signal cut adds 4% horizontal advance width to counteract backlit light bleed.',
            'Tabular lining numerals ensure live countdown boards never jitter horizontally.',
            'Eight directional arrow angles match the physical compass bearings of the IJ.',
            'Hinted manually for low-DPI amber and white LED matrix pier boards.',
            'Full Latin Extended plus Greek extension currently in progress for 2027.'
          ]
        },
        spread: {
          range: '10—40m',
          title: 'Reading in Rain: Optical Compensation on the IJ',
          abstract: 'Field observations from five weeks of dawn legibility trials on the Buiksloterweg slipway, documenting how halation alters stroke weight and how Kanaal Sans Signal compensates.',
          notes: [
            '1  Lichtbak & Co. luminance measurements at 380 cd/m² across 4 mm opal perspex.',
            '2  Commuter recognition log, n = 34 cyclists & pedestrians, Nov–Dec 2023.'
          ],
          epigraph: [
            '“Halation eats the inside of an ‘e’ first.”¹',
            '“Never separate the minute from its arrow.”²'
          ],
          keywords: ['Wayfinding Type', 'Halation', 'Tabular Figures', 'Public Infrastructure', 'Amsterdam'],
          essay: [
            'A commuter approaching Centraal Station by bicycle makes a routing decision in under three seconds. If the numeral 4 collapses into 1 against a backlit panel, twenty people sprint for the wrong gate.',
            'Our solution rejected geometric neutrality in favour of deliberate asymmetry: an open-top 4, a hooked 1 with a pronounced base, and directional arrows that travel inside the font file itself so no sign-painter can stretch them.'
          ],
          folio: 'Monograph p. 18',
          codeTitle: 'Kanaal, IJ Crossing',
          code: 'Archive Code 02.040',
          colophon: 'Amsterdam · Vol. 02 (2024)'
        }
      }
    },
    {
      slug: 'saltwater-editions', title: 'Saltwater Editions', client: 'Saltwater Editions, Rotterdam', year: 2024,
      disc: ['art'], sector: 'Music', city: 'Rotterdam', depth: 'deep', motif: 'saltwater', layout: 'C',
      lede: 'Sleeves for an ambient label, drawn from tide tables, one release per month.',
      summary: 'Art direction for a vinyl label releasing twelve ambient records a year, each sleeve generated from the tide at the moment of mastering.',
      meta: { role: 'Art direction, sleeve system', team: 'M. Velden, R. Haas', duration: 'Ongoing since 2022' },
      sections: [
        { label: 'brief', body: ['Saltwater press 300 copies of each record and sell out in a week. They wanted sleeves that collectors would file as a series, without each one looking like the last.'] },
        { label: 'approach', body: ['Every sleeve is a plot of the tide at Hoek van Holland during the hour the record was mastered. Rings mark high water, the gap marks low water, and the colour is sampled from a photograph of the harbour taken the same morning.', 'The type never moves: catalogue number top left, artist bottom right, set in one size. The image does the changing.'] },
        { label: 'system', body: ['A small script turns a tide table into a sleeve proof. The label prints its own proofs and sends us only the ones it is unsure about.'] }
      ],
      quote: { text: 'People now ask what the tide was doing when we cut their record.', by: 'Ruben Haas, Label founder' },
      specimen: { name: 'Catalogue type', glyph: '12', set: 'SWE 001 — SWE 036', sample: 'SWE 031 · Ilse Moor · Low Water Studies' },
      swatches: [{ name: 'Harbour', hex: '#2E6F73' }, { name: 'Sand', hex: '#E7DCC6' }, { name: 'Coral', hex: '#E0735A' }, { name: 'Slate', hex: '#22282B' }],
      outcomes: [{ n: '36', label: 'sleeves in the series' }, { n: '300', label: 'copies per pressing' }, { n: '0', label: 'two sleeves alike' }],
      credits: ['Pressing — Noord Pressings, Haarlem', 'Tide data — North Sea Tide Almanac', 'Print — Drukkerij Kade'],
      plates: ['saltwater-hero', 'saltwater-series', 'saltwater-label', 'saltwater-poster', 'saltwater-spines', 'saltwater-rings', 'saltwater-proof'],
      editorial: {
        ruled: {
          scope: ['Art Direction', 'Generative Print Script', 'Vinyl Packaging', 'Poster Series'],
          featured: ['Editorial Print Review', 'Annual Sleeve Selection', 'Monograph Index'],
          yearLabel: 'Twenty 2024',
          label: 'Method',
          thesis: 'Twelve ambient records a year where open coastal hydrography draws the artwork while typography remains anchored to two corners.',
          cols: [
            { title: 'Tide as Form', body: 'Public water-level readings from Hoek van Holland determine ring density, stroke weight and the open arc marking low water during the mastering hour.' },
            { title: 'Fixed Corners', body: 'Because the rings and harbour colour shift every month, the catalogue index and artist line never budge by a millimetre — giving thirty-six sleeves instant shelf cohesion.' }
          ]
        },
        trio: {
          headline: 'Turning monthly hydrographic data into a tactile, collectable series of three hundred numbered pressings',
          kicker: ['Saltwater Editions', 'Rotterdam Harbour', 'Sleeve System 2022–26'],
          context: 'Small independent labels often struggle between expensive one-off sleeve commissions and overly rigid templates that strip away each record’s atmosphere.',
          challenge: 'Build an art direction engine that the label founder can operate in-house every month while preserving the physical surprise of offset lithography on uncoated board.',
          work: ['Tide-Plot Proof Script', '315 mm Outer Jacket Grid', 'Circular Centre Label', 'Spine Numbering System', 'Release Tide Posters', 'Offset Colour Calibration']
        },
        trifold: {
          title: 'From tide gauge to offset plate',
          body: [
            'On the morning a lacquer is cut in Haarlem, the label downloads the 24-hour North Sea Tide Almanac gauge table and photographs the North Sea horizon at Hoek van Holland.',
            'Three pigments are pulled from the harbour sky, water and breakwater, then matched to uncoated spot-colour inks at Drukkerij Kade.',
            'By edition 36, collectors line the sleeves up by spine to watch three years of North Sea weather move across their shelves.'
          ],
          pull: 'The typography never moves by a single millimetre; the North Sea does all of the drawing.',
          notes: [
            '350 g/m² uncoated reverse-board jackets printed in two or three Pantone spot inks.',
            'Ring count corresponds directly to peak tidal amplitude in decimetres.',
            'Arc gap angle marks the exact compass hour of lowest water on mastering day.',
            'Spines align across all 36 releases to form a continuous coastal colour index.',
            'Centre labels set the label address around the spindle at 33⅓ RPM legibility.',
            'Zero glossy lamination — sleeves soften and patinate with handling.'
          ]
        },
        spread: {
          range: '001—036',
          title: 'Low Water Studies: Hydrography on Reverse Board',
          abstract: 'An archival summary of the first three years of Saltwater Editions, pairing coastal tidal readings with fixed-corner Swiss sleeve typography.',
          notes: [
            '1  North Sea Tide Almanac station HVK-04, 10-minute interval water-height dataset.',
            '2  Lithographic ink drawdowns archived at Drukkerij Kade, Rotterdam, 2022–2024.'
          ],
          epigraph: [
            '“No two sleeves share a tide.”¹',
            '“Hold the frame still and let weather enter.”²'
          ],
          keywords: ['Vinyl Art Direction', 'Generative Print', 'Spot Colour', 'Series Design', 'Rotterdam'],
          essay: [
            'Most generative graphic systems look cold because they live only on glass. Printing the tide rings onto heavy uncoated board with real spot inks restores the physical weight of the water they represent.',
            'Over thirty-six releases, the system has never required a redesign. When spring tides arrive in March, the sleeves tighten with dense concentric rings; in quiet neap weeks, the paper breathes.'
          ],
          folio: 'Monograph p. 32',
          codeTitle: 'Saltwater, Hoek v. Holland',
          code: 'Archive Code 03.036',
          colophon: 'Rotterdam · Vol. 03 (2024)'
        }
      }
    },
    {
      slug: 'papierfabrik-lenz', title: 'Papierfabrik Lenz', client: 'Papierfabrik Lenz, Schopfheim', year: 2023,
      disc: ['brand', 'art'], sector: 'Manufacturing', city: 'Schopfheim', depth: 'deep', motif: 'lenz', layout: 'D',
      lede: 'A 140-year-old paper mill rebranded with its own watermark and nothing else.',
      summary: 'Brand identity, packaging and a swatch book for a family paper mill in the Black Forest moving from industrial clients to designers.',
      meta: { role: 'Identity, packaging, swatch book', team: 'M. Velden, J. Arnaud', duration: '10 months' },
      sections: [
        { label: 'brief', body: ['Lenz made excellent paper for other people’s brands. Designers knew the sheet but not the mill. The fifth generation wanted a name on the ream without losing the industrial customers who pay the bills.'] },
        { label: 'approach', body: ['We found a 1884 watermark in the archive — a lens, a pun on the family name — and redrew it as a blind emboss. It is the only logo. On packaging it is pressed, never printed.', 'Each paper is named after the stream that feeds the mill on the day it was first made: Wiese, Hasel, Kleine Wiese. The swatch book is bound with the same thread used on the mill’s 1950s order ledgers.'] },
        { label: 'system', body: ['Labels use one size of type and a kraft band. Colour comes only from the paper itself.'] }
      ],
      quote: { text: 'We stopped printing a logo and people started touching the box.', by: 'Katrin Lenz, Managing Director' },
      specimen: { name: 'Mill labels', glyph: 'Lz', set: '80 g/m² · 120 g/m² · 300 g/m²', sample: 'Wiese Naturweiss 120 g/m² — 500 Bogen' },
      swatches: [{ name: 'Kraft', hex: '#C6AC82' }, { name: 'Naturweiss', hex: '#F1EDE3' }, { name: 'Moss', hex: '#5E6B5A' }, { name: 'Stamp', hex: '#B5392B' }],
      outcomes: [{ n: '38%', label: 'design-studio orders, year one' }, { n: '1884', label: 'watermark, redrawn' }, { n: '0', label: 'printed logos' }],
      credits: ['Embossing — Prägewerk Lörrach', 'Bookbinding — Buchbinderei Graf', 'Photography — Studio Rüegg'],
      plates: ['lenz-hero', 'lenz-emboss', 'lenz-fan', 'lenz-spec', 'lenz-ledger', 'lenz-band', 'lenz-streams'],
      editorial: {
        ruled: {
          scope: ['Brand Identity', 'Ream Packaging', 'Swatch Book Architecture', 'Archival Redraw'],
          featured: ['Paper & Print Annual', 'Broadside Selection', 'Craft & Form Review'],
          yearLabel: 'Twenty 2023',
          label: 'Material',
          thesis: 'A fifth-generation Black Forest paper mill whose identity uses zero printed logos — letting blind embossing, unbleached kraft and dyed pulp carry the brand.',
          cols: [
            { title: 'The 1884 Lens', body: 'Pulled from a brass dandy-roll stored in Schopfheim since 1884, the optical lens mark is impressed deeply into every wrapper and sample sheet without a drop of ink.' },
            { title: 'Named for Water', body: 'Paper quality depends on mineral-soft mountain water. Renaming industrial stock numbers after the Wiese and Hasel streams gave architects and bookbinders a human vocabulary.' }
          ]
        },
        trio: {
          headline: 'Helping a quiet industrial paper mill speak directly to bookbinders, publishers and design studios',
          kicker: ['Papierfabrik Lenz', 'Schopfheim, 1884', 'Identity & Swatch 2023'],
          context: 'For 140 years Lenz supplied uncoated sheets to European book printers under four-digit mill codes. Graphic designers praised the paper on press without knowing who milled it.',
          challenge: 'Reposition the mill for studio specifiers without alienating long-standing industrial wholesalers or adding wasteful laminated packaging to a sustainability-led craft.',
          work: ['Archival Watermark Redraw', 'Blind-Emboss Tooling', 'Paper Naming Architecture', 'Thread-Sewn Swatch Book', 'Kraft Ream Banding', 'Mill Spec Sheets']
        },
        trifold: {
          title: 'Inkless packaging',
          body: [
            'Printing a glossy logotype onto handmade uncoated paper contradicts the product itself. Every Lenz ream is wrapped in its own sheet stock and sealed with a single unbleached kraft belly-band.',
            'Technical information — grammage, grain direction and sheet count — sits in one size of black type on the band, readable from warehouse racks.',
            'The sample book fans twelve grades on a single brass rivet, sewn in the same red linen thread found in the mill’s 1954 ledgers.'
          ],
          pull: 'When a paper mill stops printing its logo, the paper itself becomes the entire identity.',
          notes: [
            'Brass embossing dies milled at 1.2 mm depth by Prägewerk Lörrach.',
            'Every ream wrapper uses the exact grade enclosed inside — zero extra stock.',
            'Twelve paper tones span 80 g/m² Wiese through 300 g/m² unbleached Kraft.',
            'Swatch book sewn with waxed crimson linen thread by Buchbinderei Graf.',
            'Grain direction marked unambiguously with a horizontal or vertical hairline.',
            'Design-studio direct sample requests rose 38% within twelve months of launch.'
          ]
        },
        spread: {
          range: '1884—2023',
          title: 'Blind Emboss: Finding a Brand Inside the Brass Dandy-Roll',
          abstract: 'Notes from a week in the Schopfheim basement archive, tracing how a nineteenth-century watermark and 1950s ledger stitching formed a zero-ink identity system.',
          notes: [
            '1  Brass dandy-roll No. 04, Papierfabrik Lenz historical inventory, Schopfheim.',
            '2  Water-hardness analysis, Wiese river intake, Black Forest Forestry Office.'
          ],
          epigraph: [
            '“Touch precedes reading.”¹',
            '“Colour belongs to the pulp, not the press.”²'
          ],
          keywords: ['Paper Mill', 'Blind Emboss', 'Swatch Book', 'Material Identity', 'Schopfheim'],
          essay: [
            'In the damp basement below Machine Two, forty wooden crates held brass cylinders used to press watermarks into wet cotton pulp. Crate four contained a clean geometric lens — a quiet pun on the Lenz family name.',
            'Nothing we could have invented in Amsterdam would have matched the authority of that 1884 geometry. We redrew its curves at optical precision and let pressure, paper fibre and shadow replace ink.'
          ],
          folio: 'Monograph p. 46',
          codeTitle: 'Lenz, Schopfheim',
          code: 'Archive Code 04.1884',
          colophon: 'Schopfheim · Vol. 04 (2023)'
        }
      }
    },
    {
      slug: 'atlas-of-small-rooms', title: 'Atlas of Small Rooms', client: 'Kamm Books, Zürich', year: 2023,
      disc: ['art'], sector: 'Publishing', city: 'Zürich', depth: 'concise', motif: 'atlas', layout: 'A',
      lede: 'A 416-page book of floor plans under twelve square metres.',
      summary: 'Book design and art direction for an architectural survey of 200 rooms smaller than a parking space.',
      meta: { role: 'Book design', team: 'M. Velden', duration: '8 months' },
      sections: [
        { label: 'brief', body: ['Kamm Books commissioned a 416-page architectural survey gathering two hundred inhabited rooms smaller than twelve square metres — from alpine writing huts to Kyoto tea cells.'] },
        { label: 'approach', body: ['Every plan is drawn at 1:50, so rooms can be compared by eye across the book. Text runs in a single narrow column beside each plan, like a caption that grew up.', 'We ordered the entire volume strictly by floor area from 3.8 m² to 11.9 m², turning the page count itself into a spatial ruler.'] },
        { label: 'system', body: ['Printed in dense black and warm grey on 100 g/m² Uncoated Book White, thread-sewn to lie completely flat on an architect’s drafting table.'] }
      ],
      quote: { text: 'Holding every single room at 1:50 lets you feel the exact difference between six square metres and nine.', by: 'Nadia Imhof, Editor' },
      swatches: [{ name: 'Uncoated', hex: '#F7F6F2' }, { name: 'Graphite', hex: '#151515' }, { name: 'Cloth', hex: '#BFC7CC' }, { name: 'Wall', hex: '#77797B' }],
      outcomes: [{ n: '200', label: 'rooms drawn at 1:50' }, { n: '416', label: 'flat-lay sewn pages' }, { n: '12 m²', label: 'strict area ceiling' }],
      credits: ['Editor — Nadia Imhof', 'Print — Druckerei Lindner, Melk', 'Publisher — Kamm Books, Zürich'],
      plates: ['atlas-hero', 'atlas-spread', 'atlas-plans', 'atlas-spine', 'atlas-index', 'atlas-scale', 'atlas-elevation'],
      editorial: {
        ruled: {
          scope: ['Book Architecture', 'Editorial Grid', 'Cartographic Redraw', 'Cloth Binding'],
          featured: ['Alpine Book Selection', 'Spatial Architecture Book Index'],
          yearLabel: 'Twenty 2023',
          label: 'Scale',
          thesis: 'Two hundred rooms smaller than a parking space, held at an unbroken 1:50 scale so the eye measures architecture across 416 pages.',
          cols: [
            { title: 'Constant Scale', body: 'Architectural books routinely enlarge small rooms to fill a spread, erasing proportion. Holding 1:50 without exception gives tiny cabins generous white margins while 11 m² rooms press toward the trim.' },
            { title: 'Caption as Essay', body: 'Each room’s commentary occupies a single 42 mm margin column beside the drawing, echoing the discipline of classical technical notebooks.' }
          ]
        },
        trio: {
          headline: 'Ordering four hundred pages of domestic intimacy strictly by square metre, without a single photograph',
          kicker: ['Kamm Books, Zürich', '416 Pages · 1:50', 'Book Design 2023'],
          context: 'Editor Nadia Imhof spent four years collecting architectural surveys of small rooms across Switzerland, Japan and Belgium, drawn in incompatible CAD styles and line weights.',
          challenge: 'Harmonize two hundred disparate drawings into one quiet printed instrument that opens flat on a studio desk and rewards side-by-side comparison.',
          work: ['1:50 Drawing Standard', 'Editorial Grid & Margins', 'Area-Ordered Index', 'Open-Spine Cloth Binding', 'Sectional Elevation Plates', 'Prepress & Paper Spec']
        },
        trifold: {
          title: 'The margin as room',
          body: [
            'When a 3.8 m² study is printed at true 1:50 scale on a 190 × 260 mm page, the plan occupies less than a fifth of the sheet. The remaining paper becomes silence.',
            'As the reader turns forward toward page 400, the inked walls steadily expand until the largest rooms nearly touch the outer margins.',
            'Every door swing, window mullion and bed outline is standardised to three line weights: 0.18, 0.35 and 0.70 mm.'
          ],
          pull: 'When scale never bends to fit the page, white space becomes an architectural measurement.',
          notes: [
            'Format: 190 × 260 mm, Smyth-sewn exposed cloth spine for 180° lay-flat reading.',
            'Paper: 100 g/m² Uncoated Book White 1.5 bulk, printed at Druckerei Lindner, Melk.',
            'Three calibrated architectural line weights unified across all 200 plans.',
            'Running folios sit in the top corners so plans float unobstructed.',
            'Back index cross-references area, location, year built and ceiling height.',
            'Second printing of 3,500 copies issued six months after Zürich launch.'
          ]
        },
        spread: {
          range: '3.8—11.9m²',
          title: 'The Narrow Column: Reading Architecture at 1:50',
          abstract: 'Editorial specification for Kamm Books detailing the relationship between constant architectural scale, paper bulk and margin prose across 200 surveyed rooms.',
          notes: [
            '1  Standardised redraw specification prepared with ETH Zürich archival assistants, 2023.',
            '2  Binding lay-flat tension tested across 26 signatures of 16 pages each.'
          ],
          epigraph: [
            '“Never enlarge a small room to flatter it.”¹',
            '“The margin is part of the plan.”²'
          ],
          keywords: ['Book Design', 'Architectural Plan', '1:50 Scale', 'Swiss Editorial', 'Zürich'],
          essay: [
            'A book about small rooms should never shout. We chose a restrained raw-linen cover debossed with a single 1:50 plan, reserving the visual drama for the steady physical expansion of black walls across four hundred pages.',
            'Every spread pairs left-page plan with right-page reflection, allowing readers to compare a monk’s cell in Disentis directly against a modern timber atelier in Basel.'
          ],
          folio: 'Monograph p. 60',
          codeTitle: 'Atlas, Kamm Books',
          code: 'Archive Code 05.200',
          colophon: 'Zürich · Vol. 05 (2023)'
        }
      }
    },
    {
      slug: 'mono-ceramics', title: 'Mono Ceramics', client: 'Mono, Ghent', year: 2022,
      disc: ['brand'], sector: 'Craft', city: 'Ghent', depth: 'concise', motif: 'mono', layout: 'B',
      lede: 'An identity for a one-person pottery that only makes one shape a season.',
      summary: 'Wordmark, stamp and packaging for a studio potter who releases a single form each season.',
      meta: { role: 'Identity, packaging', team: 'M. Velden', duration: '3 months' },
      sections: [
        { label: 'brief', body: ['Ghent ceramicist Lotte Mertens throws eighty numbered vessels of a single silhouette each season, then retires the form forever. She needed an identity quiet enough to travel inside a stoneware box.'] },
        { label: 'approach', body: ['The wordmark is a ring stamp pressed into the base of every pot. The season’s form is drawn once, in profile, and becomes the box, the receipt and the website.', 'Every six months only one vector silhouette changes; typography, paper and stamp remain permanent.'] },
        { label: 'system', body: ['Printed in single-colour charcoal on raw cotton board and unbleached tissue, allowing cobalt and iron glazes to supply the only colour.'] }
      ],
      quote: { text: 'One brass stamp in the clay, one line drawing on the box — nothing competes with the glaze.', by: 'Lotte Mertens, Ceramicist' },
      swatches: [{ name: 'Raw clay', hex: '#D9C3A5' }, { name: 'Cobalt', hex: '#2F4B7C' }, { name: 'Ochre', hex: '#B5553A' }, { name: 'Stone', hex: '#2B2520' }],
      outcomes: [{ n: '1', label: 'vessel silhouette per season' }, { n: '80', label: 'numbered pieces per firing' }, { n: '1', label: 'brass clay ring stamp' }],
      credits: ['Ceramics — Lotte Mertens', 'Boxes — Cartonnage Gent', 'Brass die — Graveerwerk Antwerpen'],
      plates: ['mono-hero', 'mono-pack', 'mono-profile', 'mono-stamp', 'mono-glaze', 'mono-receipt', 'mono-grid'],
      editorial: {
        ruled: {
          scope: ['Brand Identity', 'Brass Clay Stamp', 'Seasonal Packaging', 'Stationery System'],
          featured: ['Studio Object Annual', 'Material Craft Review'],
          yearLabel: 'Twenty 2022',
          label: 'Craft',
          thesis: 'A single circular potter’s mark and one measured seasonal elevation that bridge kiln, shipping box and studio receipt.',
          cols: [
            { title: 'The Ring Mark', body: 'Cut into solid 28 mm brass, the circular stamp sits neatly inside the turned foot-ring of every stoneware vessel before its first bisque firing.' },
            { title: 'One Profile', body: 'Each season begins by measuring a finished test vessel. That hairline silhouette becomes the sole illustration across boxes, care cards and edition slips.' }
          ]
        },
        trio: {
          headline: 'Distilling a seasonal stoneware practice into one brass impression and a single elevation line',
          kicker: ['Mono Ceramics', 'Ghent, Belgium', 'Identity 2022'],
          context: 'Studio potter Lotte Mertens works alone on a kick-wheel, producing eighty numbered pieces per firing before moving to a new form the next season.',
          challenge: 'Create packaging and print collateral that can adapt effortlessly every six months without re-tooling boxes or accumulating unused stock.',
          work: ['Circular Foot-Ring Mark', 'Seasonal Elevation Drawings', 'Cartonnage Box System', 'Numbered Edition Receipts', 'Glaze Reference Cards', 'Minimal Web Spec']
        },
        trifold: {
          title: 'Built for eighty pieces',
          body: [
            'Small craft studios cannot print five thousand custom cartons. We designed a single structural box produced locally in Ghent and stamped by hand with the season’s form.',
            'Each box includes a cotton care slip numbered in pencil from 001 to 080, recording clay body, firing temperature and glaze chemistry.',
            'Over four seasons the receipts collect into an archive of silhouettes.'
          ],
          pull: 'One brass die pressed into wet clay carries the brand from the wheel to the collector’s table.',
          notes: [
            '28 mm solid brass foot-ring die cut at 1.5 mm relief for crisp stoneware impressions.',
            'Box board: 600 g/m² uncoated recycled greyboard wrapped in natural oatmeal paper.',
            'Hairline elevation drawn at 1:2 scale directly from the master kiln piece.',
            'Edition receipts printed on 160 g/m² cotton rag with hand-numbered slots.',
            'Zero plastic foam — vessels ship suspended in folded corrugated cradles.',
            'Every seasonal launch sold out its 80-piece run within 48 hours.'
          ]
        },
        spread: {
          range: '001—080',
          title: 'Form 01: Packaging a Single Silhouette per Season',
          abstract: 'Documentation of the Mono Ceramics identity system, tracing how a 1:2 vessel profile replaces conventional seasonal campaigns.',
          notes: [
            '1  Stoneware shrinkage factor 11.4% calculated prior to cutting the brass foot-ring stamp.',
            '2  Box die-lines engineered with Cartonnage Gent for zero-glue assembly.'
          ],
          epigraph: [
            '“One shape is enough for six months.”¹',
            '“Let the kiln provide the colour.”²'
          ],
          keywords: ['Craft Identity', 'Packaging', 'Brass Stamp', 'Ceramic Studio', 'Ghent'],
          essay: [
            'When an object is made by hand eighty times, the packaging should feel like a quiet workshop tool rather than retail theatre. We eliminated varnish, foil and marketing copy in favour of measured elevation lines.',
            'Placing the circular stamp both under the pot and in the lower corner of the receipt links the ceramicist’s wheel directly to the printed paper.'
          ],
          folio: 'Monograph p. 74',
          codeTitle: 'Mono, Ghent',
          code: 'Archive Code 06.080',
          colophon: 'Ghent · Vol. 06 (2022)'
        }
      }
    },
    {
      slug: 'vrij-festival', title: 'Vrij Festival', client: 'Vrij, Utrecht', year: 2022,
      disc: ['art', 'type'], sector: 'Festival', city: 'Utrecht', depth: 'concise', motif: 'vrij', layout: 'C',
      lede: 'Posters for a free-improvisation festival, set live by the musicians.',
      summary: 'A poster series and stage typography for a weekend of improvised music.',
      meta: { role: 'Posters, stage type', team: 'M. Velden, P. Okafor', duration: '4 months' },
      sections: [
        { label: 'brief', body: ['Vrij brings forty improvisers to Utrecht for three nights with no setlists and no rehearsals. The festival wanted a visual identity that refused to look rehearsed either.'] },
        { label: 'approach', body: ['Each musician turned a V on a sheet of paper during soundcheck. We photographed the angles and set the posters from them. No two posters share a rotation.', 'On stage, the exact rotation angle became a live projection cue introducing each improvised ensemble.'] },
        { label: 'system', body: ['Two-drum stencil printing — fluorescent orange and soy black — allowed Kade Press to run short batches overnight between festival sets.'] }
      ],
      quote: { text: 'Seeing my own crooked V projected six metres high behind the drums felt like part of the score.', by: 'Bram Krijger, Percussion' },
      swatches: [{ name: 'Fluo orange', hex: '#FF5A1F' }, { name: 'Soy black', hex: '#141414' }, { name: 'Stencil cream', hex: '#E9E4D8' }, { name: 'Concrete', hex: '#8C8A84' }],
      outcomes: [{ n: '12', label: 'unique musician angles' }, { n: '2', label: 'stencil ink drums only' }, { n: '0', label: 'repeated poster layouts' }],
      credits: ['Stencil print — Kade Press', 'Stage — Oudegracht Hall crew', 'Soundcheck photos — P. Okafor'],
      plates: ['vrij-hero', 'vrij-poster', 'vrij-angles', 'vrij-stage', 'vrij-riso', 'vrij-pass', 'vrij-schedule'],
      editorial: {
        ruled: {
          scope: ['Poster Series', 'Stage Typography', 'Stencil Production', 'Festival Ephemera'],
          featured: ['Poster Biennial Review', 'Civic Poster Archive'],
          yearLabel: 'Twenty 2022',
          label: 'Improvisation',
          thesis: 'A single geometric letter V rotated live by each performing musician, turning every poster and stage projection into an unrepeatable visual score.',
          cols: [
            { title: 'Musician-Set Angles', body: 'Before doors opened, each ensemble placed a heavy cut-out V on a grid mat. We recorded the angle in degrees and locked it into their poster and stage cue.' },
            { title: 'Overnight Editions', body: 'Working with two drums — fluorescent orange and soy black — kept production fast, raw and responsive enough to print fresh editions mid-festival.' }
          ]
        },
        trio: {
          headline: 'Handing control of the festival mark directly to forty improvising musicians during soundcheck',
          kicker: ['Vrij Festival', 'Oudegracht Hall', 'Posters & Stage 2022'],
          context: 'Free improvisation thrives on risk and listening in real time, yet jazz and experimental festivals often default to static, over-polished promotional templates.',
          challenge: 'Keep a tight, legible Swiss typographic frame while allowing genuine performer-driven randomness across posters, wristbands, timetables and 10-metre stage walls.',
          work: ['Rotating V Identity Rule', '12-Poster Stencil Series', 'Live Stage Projections', 'Offcut Festival Passes', 'Angle-Indexed Timetable', 'Halftone Overprint Proofs']
        },
        trifold: {
          title: 'No two rotations alike',
          body: [
            'Across twelve sets, the letter V swung from −63° to +72°. Because the halftone gradient and bottom timetable line never moved, every poster immediately read as Vrij even when turned upside down.',
            'Leftover A3 press offcuts were guillotined into musician and weekend passes, punched and strung on black cotton cord.',
            'On the Upper Hall stage, the rotated V flashed onto dark acoustics panels as each set began.'
          ],
          pull: 'Give performers one heavy letterform to turn, and the poster wall improvises itself.',
          notes: [
            'Printed in A3 and B2 formats by Kade Press, Nijmegen on 120 g/m² Uncoated Lynx.',
            'Two soy-based stencil drums: Fluorescent Orange and Rich Black with 6% overprint trap.',
            'Twelve recorded performer angles logged to the nearest degree on the timetable.',
            'Halftone dot screen fades linearly across the top half of every sheet.',
            'Zero waste: trim offcuts converted directly into numbered artist passes.',
            'Stage projections rendered crisp 60 fps monochrome vector cues.'
          ]
        },
        spread: {
          range: '−63°—+72°',
          title: 'Set 01 to 12: Co-Authoring a Poster Series at Soundcheck',
          abstract: 'Field notes from Oudegracht Hall documenting how a single angular variable bridged analog stencil-duplicator printing and live stage typography.',
          notes: [
            '1  Angle log recorded across twelve soundchecks, Utrecht, 17–19 June 2022.',
            '2  Kade Press two-drum registration tolerances documented at ±0.8 mm.'
          ],
          epigraph: [
            '“Improvisation still needs a downbeat.”¹',
            '“Turn the V once and print it.”²'
          ],
          keywords: ['Poster Design', 'Stencil Print', 'Stage Type', 'Improvised Music', 'Utrecht'],
          essay: [
            'Improvisation is never shapeless; it works because everyone agrees on a narrow set of constraints. Our constraint was one letter, one halftone field and two drums of ink.',
            'By letting each musician decide the rotation just hours before playing, the posters stopped advertising an event from the outside and became artifacts of the weekend itself.'
          ],
          folio: 'Monograph p. 88',
          codeTitle: 'Vrij, Utrecht',
          code: 'Archive Code 07.012',
          colophon: 'Utrecht · Vol. 07 (2022)'
        }
      }
    },
    {
      slug: 'basalt-display', title: 'Basalt Display', client: 'Self-initiated, Velden Type', year: 2021,
      disc: ['type'], sector: 'Retail type', city: 'Amsterdam', depth: 'concise', motif: 'basalt', layout: 'D',
      lede: 'A heavy display face cut from hexagons, like the columns it is named after.',
      summary: 'A retail display typeface built from hexagonal modules, released in three widths.',
      meta: { role: 'Type design', team: 'M. Velden', duration: '2 years, evenings' },
      sections: [
        { label: 'brief', body: ['Basalt Display began as a notebook sketch at Fingal’s Cave on the island of Staffa — where volcanic cooling fractured rock into tightly packed hexagonal columns.'] },
        { label: 'approach', body: ['Every curve is a hexagon facet, so the face holds together at 300 points and falls apart, on purpose, below 24.', 'We released three optical widths — Columnar, Standard and Wide — so posters can lock tightly into vertical or panoramic formats without stretching.'] },
        { label: 'system', body: ['Includes 420 glyphs, tabular stone-cut numerals, discretionary ligatures and a two-colour stencil specimen broadside printed by Kade Press.'] }
      ],
      quote: { text: 'At three hundred points it looks chiseled from cliff rock; at eighteen it shatters into geological noise.', by: 'Tine de Wit, Font Engineer' },
      specimen: { name: 'Basalt Display', glyph: 'Bs', set: 'STAFFA 1772 · 0123456789', sample: 'HEBRIDES — 60° HEXAGONAL FACETS AT 300 PT' },
      swatches: [{ name: 'Obsidian', hex: '#161616' }, { name: 'Limestone', hex: '#EDEBE6' }, { name: 'Shale', hex: '#8A8984' }, { name: 'Lava', hex: '#FF5A1F' }],
      outcomes: [{ n: '3', label: 'widths: Columnar, Std, Wide' }, { n: '60°', label: 'strict facet geometry' }, { n: '420', label: 'glyphs per cut' }],
      credits: ['Mastering — Tine de Wit', 'Specimen print — Kade Press', 'Foundry — Velden Type, Amsterdam'],
      plates: ['basalt-hero', 'basalt-glyphs', 'basalt-widths', 'basalt-grid', 'basalt-scale', 'basalt-specimen', 'basalt-numerals'],
      editorial: {
        ruled: {
          scope: ['Retail Typeface', 'Three Optical Widths', 'Font Engineering', 'Specimen Broadside'],
          featured: ['Foundry Type Review', 'Annual Type Monograph', 'Velden Type 01'],
          yearLabel: 'Twenty 2021',
          label: 'Geometry',
          thesis: 'A monumental display family constructed exclusively from 60-degree hexagonal facets, calibrated for poster headlines and architectural titles.',
          cols: [
            { title: 'Geological Logic', body: 'No Bezier curves exist anywhere in the master drawings. Every bowl, shoulder and terminal resolves into straight polygonal planes derived from columnar basalt.' },
            { title: 'Deliberate Fracture', body: 'Instead of softening the forms for body copy, Basalt celebrates its display boundary — standing solid above 72 pt and deliberately vibrating into texture below 24 pt.' }
          ]
        },
        trio: {
          headline: 'Translating volcanic hexagonal columns into a three-width retail display family for Velden Type',
          kicker: ['Velden Type 01', 'Amsterdam Foundry', 'Retail Release 2021'],
          context: 'Most geometric display faces rely on circles and squares. Sketches made on the island of Staffa suggested a third structural primitive: the interlocking 60-degree hexagon.',
          challenge: 'Keep angular, zero-curve letterforms optically balanced across narrow Columnar and sweeping Wide proportions without losing word-level rhythm.',
          work: ['Zero-Curve Facet System', 'Columnar, Standard & Wide', '420-Glyph Character Set', 'Tabular Display Numerals', 'OpenType Alternates', 'Kade Press Broadside']
        },
        trifold: {
          title: 'Three widths, zero curves',
          body: [
            'Drawing without curves forces every joint to earn its angle. An O becomes a six-sided column; an S folds through four crisp diagonal planes.',
            'Columnar packs tightly onto narrow exhibition banners, Standard balances book jackets, and Wide anchors full-bleed architectural monographs.',
            'All three cuts share identical cap height, stem density and baseline metrics so designers can mix widths mid-line.'
          ],
          pull: 'Every curve is replaced by a sixty-degree facet, built to stand like stone at three hundred points.',
          notes: [
            'Three widths: Columnar (72%), Standard (100%) and Wide (132% horizontal proportion).',
            'Zero cubic Bezier handles — pure straight-segment outlines throughout.',
            'Full Western & Central European Latin support plus tabular lining numerals.',
            'Optical overshoot calibrated to +14 units on pointed apexes and vertices.',
            'Specimen broadside printed in soy black and fluo orange at Knust Press.',
            'First retail release under the independent Velden Type foundry imprint.'
          ]
        },
        spread: {
          range: '300—24pt',
          title: 'Staffa 1772: Columnar Geometry Without Bezier Curves',
          abstract: 'Construction notes for Basalt Display, detailing the 60-degree polygonal grid, width interpolation and optical fracture threshold.',
          notes: [
            '1  Field sketches drawn at Fingal’s Cave, Isle of Staffa, Inner Hebrides, Aug 2019.',
            '2  Kerning matrix of 1,840 pairs mastered with Tine de Wit, Amsterdam, 2021.'
          ],
          epigraph: [
            '“A display face should refuse to be small.”¹',
            '“Six sides are enough to draw an alphabet.”²'
          ],
          keywords: ['Retail Type', 'Hexagonal Grid', 'Display Sans', 'Velden Type', 'Specimen'],
          essay: [
            'Basalt Display was drawn over two years of Amsterdam evenings with a single rule pinned above the desk: no curves allowed. Whenever a letter resisted, we adjusted the facet length rather than reaching for a smooth handle.',
            'The reward is an unmistakable silhouette that reads like carved masonry on a poster wall and dissolves into rhythmic hatching when reduced to a footnote.'
          ],
          folio: 'Monograph p. 102',
          codeTitle: 'Basalt, Velden Type',
          code: 'Archive Code 08.300',
          colophon: 'Amsterdam · Vol. 08 (2021)'
        }
      }
    }
  ];

  D.archive = [
    { title: 'Oostpoort Library', disc: ['brand'], sector: 'Civic', city: 'Amsterdam', year: 2021, motif: 'field', hue: '#3E5C46' },
    { title: 'Teatro Minimo', disc: ['art'], sector: 'Theatre', city: 'Lugano', year: 2020, motif: 'field', hue: '#9A2F2A' },
    { title: 'Rhein Quarterly', disc: ['art', 'type'], sector: 'Publishing', city: 'Basel', year: 2020, motif: 'field', hue: '#22324F' },
    { title: 'Gras Bakery', disc: ['brand'], sector: 'Food', city: 'Haarlem', year: 2019, motif: 'field', hue: '#C79A3B' },
    { title: 'Stencil Mono', disc: ['type'], sector: 'Retail type', city: 'Amsterdam', year: 2018, motif: 'field', hue: '#2B2B2B' },
    { title: 'Kleinbasel Nights', disc: ['art'], sector: 'Club', city: 'Basel', year: 2017, motif: 'field', hue: '#5B3A78' }
  ];

  D.pillars = [
    { n: '01', title: 'Read first', body: 'Every project starts with a week in the archive, the building or the timetable. The answer is usually already there, misfiled.' },
    { n: '02', title: 'Draw letters', body: 'Most identities are typefaces in disguise. We draw them ourselves, so the voice belongs to the client and not to a licence.' },
    { n: '03', title: 'One moving part', body: 'A system should have one thing that changes and everything else held still. That is how in-house teams keep it alive.' },
    { n: '04', title: 'Stay small', body: 'Two desks, three people, six projects a year. You will always talk to the person drawing.' }
  ];

  D.ledger = [
    { year: '2026', event: 'Halde identity shortlisted, Northern Design Annual', place: 'Basel' },
    { year: '2025', event: 'Halde Kunsthalle opens with the moving crossbar', place: 'Basel' },
    { year: '2024', event: 'Kanaal Sans installed on all six IJ ferry lines', place: 'Amsterdam' },
    { year: '2022', event: 'First Saltwater sleeve; series reaches 36 in 2026', place: 'Rotterdam' },
    { year: '2021', event: 'Velden Type launches with Basalt Display', place: 'Amsterdam' },
    { year: '2019', event: 'Second desk opens in Klybeck', place: 'Basel' },
    { year: '2016', event: 'Lecturer, Type & Media, Civic Design Academy (until 2020)', place: 'The Hague' },
    { year: '2014', event: 'Studio founded above a bicycle shop', place: 'Amsterdam' }
  ];

  D.clients = ['Kunsthalle Halde', 'Veerdienst Noord', 'Saltwater Editions', 'Papierfabrik Lenz', 'Kamm Books', 'Mono', 'Vrij', 'Oostpoort Library', 'Teatro Minimo', 'Rhein Quarterly', 'Gras Bakery'];

  D.currently = [
    { k: 'drawing', v: 'A Greek extension for Kanaal Sans' },
    { k: 'reading', v: 'H. Vermeer, Notes on Paper Weight' },
    { k: 'proofing', v: 'Saltwater SWE 037, spring tide' }
  ];

  D.services = [
    { id: 'brand', label: 'Brand', items: ['Identity systems', 'Naming support', 'Signage & wayfinding', 'Guidelines in-house teams use'] },
    { id: 'type', label: 'Type', items: ['Custom typefaces', 'Logotypes', 'Font engineering', 'Licensing & extension'] },
    { id: 'art', label: 'Art direction', items: ['Editorial & books', 'Sleeves & posters', 'Campaign image systems', 'Photography direction'] }
  ];

  D.faq = [
    { q: 'What does a project cost?', a: 'Identity systems usually run between €28k and €70k; custom typefaces from €18k. We quote a fixed fee after a paid two-week discovery (€3.2k), credited against the project.' },
    { q: 'How long does it take?', a: 'Identities take four to nine months; typefaces nine to twenty-four. We take six projects a year so that every one gets the same attention.' },
    { q: 'Do you license fonts you make for us?', a: 'Custom typefaces are yours, with unlimited desktop, web and app use. We keep the right to show them in our portfolio and nothing else.' },
    { q: 'Can you work to a rush deadline?', a: 'Sometimes, for posters and sleeves. Never for identities or type — the second month is where the good idea usually turns up.' }
  ];

  D.letter = {
    needs: ['a brand identity', 'a custom typeface', 'a poster or sleeve series', 'a book', 'signage and wayfinding'],
    starts: ['this spring', 'early summer', 'the autumn', 'next year', 'whenever it is right'],
    budgets: { EUR: ['under €20k', '€20–40k', '€40–70k', 'over €70k'], CHF: ['under CHF 19k', 'CHF 19–38k', 'CHF 38–66k', 'over CHF 66k'], USD: ['under $22k', '$22–44k', '$44–76k', 'over $76k'] }
  };

  window.VELDEN_DATA = D;
})();
