/* ==========================================================================
   JUNGLE PALACE · KARANA ESTATE — STRUCTURED PROJECT DATA
   Sourced directly from Karana HQ & Jungle Palace Vault Documentation
   ========================================================================== */

window.KARANA_DATA = {
  heroVantages: [
    {
      id: "aerial",
      code: "01",
      label: "Aerial Estate",
      src: "assets/images/hero-aerial.webp",
      alt: "Aerial drone view of the five-storey Jungle Palace rising from the Tampaksiring jungle canopy"
    },
    {
      id: "facade",
      code: "02",
      label: "Palace Terraces",
      src: "assets/images/hero-facade.webp",
      alt: "Terraced Balinese architecture and infinity pool overlooking coconut palms"
    },
    {
      id: "horizon",
      code: "03",
      label: "Volcano Horizon",
      src: "assets/images/hero-horizon.webp",
      alt: "Panoramic aerial view of Jungle Palace surrounded by rice terraces and distant Balinese mountains"
    },
    {
      id: "trishula",
      code: "04",
      label: "Trishula Twilight",
      src: "assets/images/trishula-twilight.webp",
      alt: "Trishula Bio Dome architectural render illuminated at twilight in the Bali jungle"
    }
  ],

  /* 9 Clickable Hotspots calibrated to map-topdown.webp (nyx_DJI_0756.jpg) */
  hotspots: [
    {
      id: "palace",
      index: "01",
      name: "The Five-Storey Palace",
      shortLabel: "Main Palace",
      zone: "Zone 01 · The Palace",
      x: 80,
      y: 56,
      specs: [
        { label: "Structure", value: "5-Storey Sanctuary" },
        { label: "Suites", value: "11 Palace Rooms + Lounge" },
        { label: "Finishes", value: "Limewash & Chocolate Gold" },
        { label: "Launch", value: "March 15, 2027" }
      ],
      desc: "The architectural heart of Karana Estate. Elevated above the palm canopy, the main Palace pairs breathable tropical overhangs and open-air terraces with custom limewash plaster, chocolate-gold crown moldings, deep-work offices, and sweeping valley views.",
      highlights: [
        "Presidential Suite, Penthouse, Sun, Moon, River & Cave suites",
        "Dedicated deep-work meeting rooms & Starlink high-speed Wi-Fi",
        "Commercial farm-to-table kitchen & elevated dining terrace"
      ],
      images: [
        { src: "assets/images/hero-facade.webp", caption: "Main 5-storey terraced Palace exterior" },
        { src: "assets/images/suite-presidential.webp", caption: "Presidential Suite overlooking rice terraces" },
        { src: "assets/images/hero-aerial.webp", caption: "Elevated canopy perspective" }
      ]
    },
    {
      id: "pool",
      index: "02",
      name: "Infinity Pool & Sun Terrace",
      shortLabel: "Infinity Pool",
      zone: "Zone 01 · The Palace",
      x: 72,
      y: 74,
      specs: [
        { label: "Setting", value: "Palm Valley Overlook" },
        { label: "Deck", value: "Natural Basalt & Stone" },
        { label: "Use", value: "Decompression & Sunset" },
        { label: "Water", value: "Daily Tested Filtration" }
      ],
      desc: "Positioned at the edge of the Palace overlooking a wall of mature coconut palms, the infinity pool deck serves as the natural transition between intense morning deep-work blocks and unhurried afternoon recovery.",
      highlights: [
        "Direct sightlines into the 70-are designed jungle canopy",
        "Connected via stone stairs to lower wellness terraces",
        "Fresh young coconuts & cold-pressed elixirs served poolside"
      ],
      images: [
        { src: "assets/images/pool-drone.webp", caption: "Pool terrace anchored beneath the Palace" },
        { src: "assets/images/pool-editorial.webp", caption: "Looking straight out into the Tampaksiring canopy" }
      ]
    },
    {
      id: "dojo",
      index: "03",
      name: "Open-Air Dojo & Meditation Pavilion",
      shortLabel: "Dojo & Pavilion",
      zone: "Zone 01 · Practice & Movement",
      x: 74,
      y: 18,
      specs: [
        { label: "Format", value: "Open-Air Roofed Bale" },
        { label: "Capacity", value: "Up to 24 Guests" },
        { label: "Morning", value: "7:00 AM Breath & Movement" },
        { label: "Rain Proof", value: "Full Wet-Season Cover" }
      ],
      desc: "An elevated Balinese pavilion designed for embodiment, morning stillness, breathwork, and high-trust team connection circles. Open on all sides to the valley breeze yet protected for year-round sessions.",
      highlights: [
        "Hosts morning Qigong, mobility, and guided breathwork",
        "Acoustic stillness framed by jungle birdsong and river sound",
        "Seamless indoor/covered venue for wet-season workshops"
      ],
      images: [
        { src: "assets/images/meditation-deck.webp", caption: "Morning practice surrounded by palms" },
        { src: "assets/images/gathering-art.webp", caption: "Facilitated group creative & strategy sessions" }
      ]
    },
    {
      id: "studio",
      index: "04",
      name: "Acoustically-Treated Music Studio",
      shortLabel: "Music Studio",
      zone: "Zone 02 · Creative Campus",
      x: 86,
      y: 41,
      specs: [
        { label: "Treatment", value: "Full Acoustic Conditioning" },
        { label: "Use Cases", value: "Music · Podcasts · Sound" },
        { label: "Gear", value: "Monitors, Synths & Desk" },
        { label: "Rare Factor", value: "Private In-Estate Studio" }
      ],
      desc: "A rare differentiator in Bali: a dedicated, acoustically-treated recording and production studio inside the estate. Teams record founder podcasts, produce soundscapes, or unwind through evening jam sessions.",
      highlights: [
        "Studio-grade monitors, custom wood console & vocal setup",
        "Ideal for executive podcasts, founder interviews & sound design",
        "All-weather evening sanctuary when rain rolls over the valley"
      ],
      images: [
        { src: "assets/images/music-studio.webp", caption: "Acoustically-treated studio production desk" },
        { src: "assets/images/music-session.webp", caption: "Late-afternoon creative session inside the studio" }
      ]
    },
    {
      id: "wellness",
      index: "05",
      name: "Sauna & Cold Plunge Ritual Deck",
      shortLabel: "Sauna & Plunge",
      zone: "Zone 02 · Contrast Therapy",
      x: 52,
      y: 74,
      specs: [
        { label: "Heat", value: "Panoramic Cedar Sauna" },
        { label: "Cold", value: "Chilled Stone Plunge" },
        { label: "Protocol", value: "Guided Contrast Cycles" },
        { label: "Extras", value: "Therapy & Massage Suite" }
      ],
      desc: "Built for shared physiological reset. Alternating between dry cedar heat and a chilled volcanic-stone plunge resets nervous systems after deep strategic sprints and builds unmistakable team camaraderie.",
      highlights: [
        "Paired with guided breathwork and optional sensory flow sessions",
        "Dedicated in-house Therapy Room for 2 included massages per guest",
        "Daily temperature and water-clarity logging protocol"
      ],
      images: [
        { src: "assets/images/sauna-plunge.webp", caption: "Panoramic cedar sauna and volcanic-stone cold plunge" },
        { src: "assets/images/culinary-nourish.webp", caption: "Post-ritual cold-pressed elixirs and nourishment" }
      ]
    },
    {
      id: "jungle",
      index: "06",
      name: "70-Are Designed Jungle & Two Rivers",
      shortLabel: "Designed Jungle",
      zone: "Zone 02 · Living Landscape",
      x: 36,
      y: 52,
      specs: [
        { label: "Footprint", value: "70 Are + 42 Are Valley" },
        { label: "Features", value: "Slate Paths & Fire Circle" },
        { label: "Ecology", value: "Food Forest & Nursery" },
        { label: "Gathering", value: "Shaded Stone Amphitheater" }
      ],
      desc: "Not untouched wilderness, but an intentionally sculpted tropical paradise. Hand-laid slate pathways wind past two converging rivers, a woven bamboo Coconest, a shaded stone mastermind clearing, and a burgeoning food forest.",
      highlights: [
        "Shaded stone mastermind clearing below the jungle terraces",
        "Evening fire circle for arrival intentions & closing debriefs",
        "Regenerative farm & nursery targeting 40–60% food self-sufficiency"
      ],
      images: [
        { src: "assets/images/jungle-paths.webp", caption: "Aerial look down into the 70-are designed jungle paths" },
        { src: "assets/images/coconest.webp", caption: "Handwoven bamboo Coconest suspended in the canopy" }
      ]
    },
    {
      id: "lofts",
      index: "07",
      name: "Wooden Lofts & Villa D",
      shortLabel: "Lofts & Villa D",
      zone: "Zone 01 · Private Quarters",
      x: 24,
      y: 25,
      specs: [
        { label: "Units", value: "2 Lofts + Villa D" },
        { label: "Privacy", value: "Separate Plunge & Kitchens" },
        { label: "Total Keys", value: "14 Private Estate Keys" },
        { label: "Capacity", value: "18 Beds · 20 Max Guests" }
      ],
      desc: "Tucked a quiet two-minute stroll along the edge of the estate, the twin Wooden Lofts and timber-beamed Villa D give founders, speakers, or quiet thinkers extra seclusion with their own plunge pool and private kitchens.",
      highlights: [
        "Twin 1-bedroom timber lofts with dedicated pool & kitchenette",
        "Villa D offers high vaulted timber ceilings and quiet sanctuary",
        "Expands full-estate buyout capacity cleanly to 14 private keys"
      ],
      images: [
        { src: "assets/images/wooden-lofts.webp", caption: "Twin Wooden Lofts with private plunge pool" },
        { src: "assets/images/wooden-lofts-interior.webp", caption: "Private timber kitchenette and loft interior" },
        { src: "assets/images/villa-d.webp", caption: "Villa D vaulted timber-beam suite" }
      ]
    },
    {
      id: "trishula",
      index: "08",
      name: "Trishula Bio Dome (Bio Arc MBS)",
      shortLabel: "Trishula Dome",
      zone: "Zone 03 · Future Showroom",
      x: 16,
      y: 55,
      specs: [
        { label: "Area", value: "50 m² Livable Space" },
        { label: "Material", value: "Carbon-Negative Bamboo" },
        { label: "Build Time", value: "4–6 Weeks Modular" },
        { label: "Geometry", value: "Sacred Golden Ratio" }
      ],
      desc: "Karana Estate serves as the permanent living showroom for Bio Arc's flagship Trishula Dome — a hurricane-resistant, carbon-negative modular bamboo structure built on sacred geometry proportions for next-generation regenerative living.",
      highlights: [
        "Flagship prototype for Zone 3 branded residences (Year 2+)",
        "Demonstrates rapid, carbon-negative tropical architecture",
        "Foundation of the Civilization Design modular building catalog"
      ],
      images: [
        { src: "assets/images/trishula-day.webp", caption: "Trishula Bio Dome exterior nestled in tropical palms" },
        { src: "assets/images/trishula-interior.webp", caption: "Double-height bamboo lattice and mezzanine lounge" },
        { src: "assets/images/trishula-twilight.webp", caption: "Warm amber illumination at dusk" }
      ]
    },
    {
      id: "waterfall",
      index: "09",
      name: "Private Waterfall, Cave & Melukat",
      shortLabel: "Private Waterfall",
      zone: "Off-Site Asset · 15–20 Min Away",
      x: 84,
      y: 86,
      specs: [
        { label: "Distance", value: "15–20 Min Private Drive" },
        { label: "Access", value: "Private · Co-Owned Asset" },
        { label: "Ceremony", value: "Licensed Pemangku Raka" },
        { label: "Setting", value: "Waterfall, Cave & Goats" }
      ],
      desc: "An excursion no other venue in Bali can replicate. Fifteen minutes from the estate lies our private jungle gorge — home to a secluded waterfall, a carved volcanic-stone meditation cave, friendly sanctuary goats, and authentic Balinese water purification.",
      highlights: [
        "Authentic Balinese melukat led by local pemangku Raka (translated live)",
        "Minutes from historic Tirta Empul, Gunung Kawi & Sebatu spring",
        "Zero tourist crowds — scheduled flexibly around weather on Days 3–5"
      ],
      images: [
        { src: "assets/images/waterfall-cave.webp", caption: "Private mossy waterfall and natural volcanic meditation cave" }
      ]
    }
  ],

  /* 12 Filterable Suites & Sanctuary Spaces */
  spaces: [
    {
      id: "presidential",
      category: "suites",
      tag: "Palace Suite",
      name: "Presidential Suite",
      meta: "Wrap-Around Valley Glass",
      finish: "Sand mottled limewash · Natural stone feature wall · Chocolate-gold trim",
      capacity: "1–2 Guests · King Bed · Private Balcony",
      desc: "Corner sanctuary framed by floor-to-ceiling teak windows overlooking emerald Tampaksiring rice terraces and an ornate Balinese temple shrine.",
      images: [
        "assets/images/suite-presidential.webp",
        "assets/images/suite-presidential-2.webp"
      ]
    },
    {
      id: "sun-room",
      category: "suites",
      tag: "Palace Suite",
      name: "The Sun Room",
      meta: "Canopy Deep-Work Desk",
      finish: "Bright white limewash · White stone bath · Gold crown accents",
      capacity: "1 Guest · King Bed · Dedicated Teak Desk",
      desc: "Drenched in morning highland light, featuring French timber doors opening onto a lush palm canopy balcony and a quiet writing desk for focused solo sprints.",
      images: ["assets/images/suite-sunroom.webp"]
    },
    {
      id: "river-rooms",
      category: "suites",
      tag: "Palace Suites · 2 Keys",
      name: "River Left & River Right",
      meta: "Emerald Limewash & Teak",
      finish: "Deep emerald-teal limewash · Handcrafted reclaimed teak · Dark green microcement bath",
      capacity: "2 Private Keys · Reclaimed Teak Kings",
      desc: "Twin sanctuaries anchored by custom patchwork teak headboards and rich emerald plaster walls that echo the surrounding river gorge below.",
      images: [
        "assets/images/suite-river1.webp",
        "assets/images/suite-river2.webp"
      ]
    },
    {
      id: "moon-room",
      category: "suites",
      tag: "Palace Suite",
      name: "The Moon Room",
      meta: "Coffered Ceiling & Tub",
      finish: "Warm sand-blush limewash · Coffered ceiling · Chocolate-gold crown",
      capacity: "1–2 Guests · King Bed · Soaking Tub",
      desc: "Designed for deep rest and nervous-system recovery, combining warm earthy plaster tones, woven rattan wall art, and a tranquil private bath.",
      images: ["assets/images/suite-moon.webp"]
    },
    {
      id: "cave-rooms",
      category: "suites",
      tag: "Palace Suites · 2 Keys",
      name: "Cave Suites I & II",
      meta: "Deep-Sleep Acoustics",
      finish: "Warm grey-beige limewash · Cream microcement baths · Grounded silence",
      capacity: "2 Private Keys · Queen/King Configurable",
      desc: "Cool, hushed lower-level chambers offering superior acoustic isolation and naturally regulated temperatures for uninterrupted sleep.",
      images: ["assets/images/suite-cave.webp"]
    },
    {
      id: "wooden-lofts",
      category: "villas",
      tag: "Private Villas · 2 Keys",
      name: "The Wooden Lofts",
      meta: "Twin Timber Lofts + Pool",
      finish: "Solid tropical hardwood · Private kitchenettes · Dedicated plunge pool",
      capacity: "2 Private 1-BR Lofts · Self-Contained",
      desc: "Two iconic A-frame wooden lofts perched beside their own bright plunge pool, complete with timber bar kitchens and lofted sleeping decks.",
      images: [
        "assets/images/wooden-lofts.webp",
        "assets/images/wooden-lofts-interior.webp"
      ]
    },
    {
      id: "villa-d",
      category: "villas",
      tag: "Private Villa · 1 Key",
      name: "Villa D Sanctuary",
      meta: "Vaulted Timber Ceiling",
      finish: "Textured mineral concrete · Exposed dark wood rafters · Stone rain shower",
      capacity: "1–2 Guests · King Suite · Private Retreat",
      desc: "An intimate standalone sanctuary with dramatic exposed timber beams, airy clerestory windows, and complete separation from the main gathering halls.",
      images: ["assets/images/villa-d.webp"]
    },
    {
      id: "music-studio-card",
      category: "creative",
      tag: "Work & Creative",
      name: "Acoustically-Treated Music Studio",
      meta: "Production & Podcast Suite",
      finish: "Charcoal slate-blue mottled limewash · Stone acoustic wall · Custom timber desk",
      capacity: "4–6 Collaborators · Pro Monitoring & Keys",
      desc: "Record a founder podcast series, compose music, or run sound-immersion sessions inside a properly treated studio tucked directly inside the Palace.",
      images: [
        "assets/images/music-studio.webp",
        "assets/images/music-session.webp"
      ]
    },
    {
      id: "coconest-card",
      category: "creative",
      tag: "Designed Jungle",
      name: "The Coconest & Stone Clearing",
      meta: "70-Are Jungle Grounds",
      finish: "Handwoven split bamboo · Slate jungle walkways · Central fire circle",
      capacity: "Solo Reflection to 20-Person Fire Circle",
      desc: "Suspended in the canopy along our sculpted jungle trails, the Coconest and lower shaded stone amphitheater pull conversations out of boardrooms and into nature.",
      images: [
        "assets/images/coconest.webp",
        "assets/images/jungle-paths.webp"
      ]
    },
    {
      id: "infinity-pool-card",
      category: "wellness",
      tag: "Wellness & Water",
      name: "Infinity Pool & Palm Terrace",
      meta: "Canopy Horizon Edge",
      finish: "Natural volcanic stone deck · Stepped garden terraces · Sun loungers",
      capacity: "Full Group Gathering & Recovery",
      desc: "Perched directly above the Tampaksiring jungle treeline — where midday swims, casual breakout talks, and golden-hour decompression happen effortlessly.",
      images: [
        "assets/images/pool-drone.webp",
        "assets/images/pool-editorial.webp"
      ]
    },
    {
      id: "sauna-plunge-card",
      category: "wellness",
      tag: "Wellness & Resilience",
      name: "Sauna & Cold Plunge Deck",
      meta: "Heat & Cold Contrast Ritual",
      finish: "Panoramic Balinese cedar · Chilled basalt cold plunge · Teak valley deck",
      capacity: "6–8 Concurrent · Guided Protocols",
      desc: "Purpose-built for peak nervous-system reset: move from dry cedar heat straight into a crisp cold plunge overlooking mist rising from the palms.",
      images: ["assets/images/sauna-plunge.webp"]
    },
    {
      id: "waterfall-card",
      category: "wellness",
      tag: "Signature Excursion",
      name: "Private Waterfall & Meditation Cave",
      meta: "15 Min Off-Site Sanctuary",
      finish: "Mossy basalt waterfall · Natural meditation cave · Traditional melukat",
      capacity: "Private Estate Access · Zero Crowds",
      desc: "Co-stewarded with our local Balinese shaman Raka: a secluded jungle waterfall, volcanic meditation cave, and sanctuary goats reserved solely for Karana guests.",
      images: ["assets/images/waterfall-cave.webp"]
    }
  ],

  /* 6-Day Offsite Blueprint (From Locked Karana Business Model) */
  weekDays: [
    {
      day: "Day 01",
      shortTitle: "Arrival & Grounding",
      focus: "Zero strategy work · Reset nervous system",
      tagline: "Day 1 is never a work day. Teams land from global timezones, shed travel friction, walk the land with Estate Manager Bagus, and open the container around the fire.",
      blocks: [
        { period: "Morning / Midday", hours: "Staggered Arrivals", title: "Private DPS Airport Transfers & Light Lunch", desc: "Dedicated HiAce/Alphard pickups (1.5h from Denpasar). Rooms ready on arrival with fresh young coconuts and chef-prepared lunch on demand." },
        { period: "Afternoon", hours: "15:30 – 17:30", title: "Estate Orientation, Jungle Walk & Decompression", desc: "Property orientation and safety brief with Bagus, followed by open time at the infinity pool, cedar sauna, and cold plunge.", rainTitle: "Indoor Palace Walkthrough & Thermal Reset", rainDesc: "Covered architectural orientation of the five storeys, followed by a warm herbal tea ritual in the Tea Nook and sauna/plunge contrast session." },
        { period: "Evening", hours: "18:30 – 21:00", title: "Welcome Farm-to-Table Dinner & Fire Circle", desc: "Long-table Balinese & contemporary feast followed by a crisp 45-minute intentions round around the jungle fire pit.", rainTitle: "Candlelit Welcome Dinner & Lounge Intentions", rainDesc: "Welcome feast in the Dining Room followed by an intimate 45-minute intentions circle in the teal-limewash Living Room." }
      ]
    },
    {
      day: "Day 02",
      shortTitle: "Deep Work & Trust",
      focus: "2× 90-min sprint blocks · Connection session",
      tagline: "Deep work always owns the morning. Two protected 90-minute focus blocks before lunch, followed by facilitated team connection and bodywork.",
      blocks: [
        { period: "Early Morning", hours: "07:00 – 08:30", title: "Optional Movement, Breathwork & Breakfast", desc: "Guided mobility or breathwork in the open-air Dojo, followed by a nourishing high-protein & tropical harvest breakfast." },
        { period: "Morning Focus", hours: "09:00 – 12:30", title: "Protected Deep Work Blocks I & II", desc: "Two uninterrupted 90-minute strategic work sprints (9:00–10:30 & 11:00–12:30) with Starlink Wi-Fi, specialty coffee, and zero logistical distractions." },
        { period: "Afternoon", hours: "14:00 – 17:30", title: "Facilitated Connection Session + Bodywork", desc: "90-minute structured team session (Personal Timelines or Working-Styles Inventory), then unscheduled free time & individual 60-min massage slots.", rainTitle: "Dojo Connection Session & Therapy Suite", rainDesc: "Afternoon rain stays completely outside while the team runs the 90-minute connection session under the roofed Dojo and rotates into the Therapy Room." },
        { period: "Evening", hours: "19:00 – 21:30", title: "Chef Dinner & Optional Music Studio", desc: "Whole-food dinner with non-alcoholic botanical elixirs. Optional founder podcast recording or jam session in the Music Studio." }
      ]
    },
    {
      day: "Day 03",
      shortTitle: "Waterfall & Cave",
      focus: "Deep work morning · Impossible-to-copy excursion",
      tagline: "Ship hard in the morning, then step into an afternoon nobody in the corporate world forgets: our private waterfall gorge, volcanic meditation cave, and sanctuary goats.",
      blocks: [
        { period: "Morning Focus", hours: "09:00 – 12:30", title: "Protected Deep Work Blocks III & IV", desc: "Two 90-minute execution blocks pushing key product, roadmap, or quarterly decisions forward while cognitive clarity peaks." },
        { period: "Afternoon", hours: "13:45 – 17:30", title: "Signature Excursion: Private Waterfall & Cave", desc: "15-minute scenic drive to our co-stewarded jungle gorge. Swim beneath the private waterfall, sit in stillness inside the volcanic meditation cave, and meet the sanctuary goats.", rainTitle: "Flexible Weather Swap: Culinary & Studio Immersion", rainDesc: "Per Karana's Rain Protocol, the waterfall slides cleanly to Day 4 or 5. Enjoy an interactive Balinese farm-to-table cooking session, sauna/plunge protocol, and studio sound experience." },
        { period: "Evening", hours: "19:00 – 21:00", title: "Low-Key Property Dinner & Stargazing", desc: "Relaxed family-style dinner and unhurried fireside conversations — protecting 2+ hours of unscheduled breathing room." }
      ]
    },
    {
      day: "Day 04",
      shortTitle: "Sacred Melukat",
      focus: "Deep work morning · Authentic Balinese ceremony",
      tagline: "One true ceremonial anchor — never diluted. Guided by our local Balinese pemangku Raka with live cultural translation, followed by contrast therapy.",
      blocks: [
        { period: "Morning Focus", hours: "09:00 – 12:30", title: "Protected Deep Work Blocks V & VI", desc: "High-leverage working sessions or founder 'Hot Seat' problem-solving rounds before lunch." },
        { period: "Afternoon", hours: "14:00 – 17:30", title: "Balinese Melukat Purification with Raka", desc: "Authentic water purification ceremony at nearby Sebatu holy spring or dawn Tirta Empul led by licensed pemangku Raka (translated by Bagus). Zero plant medicine — pure Balinese heritage.", rainTitle: "Covered Blessing Ceremony & Contrast Protocol", rainDesc: "Sacred Balinese blessing held in the covered pavilion with Raka, followed by a guided cedar sauna + cold plunge + optional sensory flow-state session." },
        { period: "Evening", hours: "19:00 – Open", title: "Nourishing Dinner & Unscheduled Free Evening", desc: "Space to integrate, play music in the studio, read in the Coconest, or connect one-on-one." }
      ]
    },
    {
      day: "Day 05",
      shortTitle: "Synthesis & Closing",
      focus: "Final sprint · Decisions locked · Closing circle",
      tagline: "The final full day ends in synthesis — not a hangover. Every leader leaves able to answer: what did we decide, who owns it, and by when?",
      blocks: [
        { period: "Morning Sprint", hours: "09:00 – 10:30", title: "Final Deep Work Block & Pre-Mortem", desc: "Lock remaining deliverables and run a crisp 12-month pre-mortem so blind spots surface before anyone boards a flight." },
        { period: "Late Morning", hours: "11:00 – 12:30", title: "Executive Synthesis Session", desc: "Facilitated closing synthesis: concrete decisions documented, owners assigned, 90-day milestones locked." },
        { period: "Afternoon", hours: "14:00 – 17:30", title: "Open Sanctuary Afternoon", desc: "Final massages, jungle trails, studio recordings, or an optional visit to Ubud (25 min away).", rainTitle: "Indoor Film, Studio & Contrast Recovery", rainDesc: "Rainy-afternoon studio recording, final sauna/plunge session, and unhurried massages in the Therapy Room." },
        { period: "Evening", hours: "18:30 – 21:30", title: "Closing Feast & Structured Appreciation Round", desc: "Celebratory chef tasting dinner, non-alcoholic craft botanical pairings, and a grounded closing circle." }
      ]
    },
    {
      day: "Day 06",
      shortTitle: "Departure",
      focus: "Unhurried morning · Airport transfers",
      tagline: "No frantic 6am packing. Enjoy one final sunrise over the Tampaksiring jungle, breakfast together, and seamless private transfers to Denpasar or onward Bali stays.",
      blocks: [
        { period: "Morning", hours: "07:30 – 10:30", title: "Final Sunrise Breakfast & Pack-Down", desc: "Specialty coffee, fresh harvest fruit from the land, and relaxed farewells with the Karana team." },
        { period: "Late Morning", hours: "10:30 – 12:00", title: "Checkout & Private Transfers", desc: "Coordinated private vehicles directly to Ngurah Rai International Airport (DPS) or coastal extensions in Uluwatu / Canggu." }
      ]
    }
  ],

  connectionExercises: [
    { duration: "75 min", title: "Personal Timelines", desc: "Structured life-map sharing that builds years of executive empathy in a single afternoon." },
    { duration: "60 min", title: "The Hot Seat", desc: "Each leader brings their single hardest live problem for 20 minutes of focused collective intelligence." },
    { duration: "90 min", title: "12-Month Pre-Mortem", desc: "Assume it is one year from now and the flagship initiative failed — trace back the exact causes today." },
    { duration: "60 min", title: "“What I Need From You”", desc: "High-candor peer feedback rounds removing unspoken friction between co-founders and department leads." },
    { duration: "180 min", title: "Silent Jungle Morning", desc: "First three waking hours held in intentional silence across the Palace terraces and designed jungle." },
    { duration: "75 min", title: "Cold Plunge + Breathwork", desc: "Shared physiological edge combining guided breathwork, cedar sauna, cold plunge, and optional flow-state light devices." }
  ],

  /* Trishula Dome Architectural Views */
  trishulaViews: [
    {
      id: "twilight",
      label: "Twilight Glow",
      src: "assets/images/trishula-twilight.webp",
      caption: "Trishula Bio Dome illuminated with low-kelvin warm amber lighting at dusk"
    },
    {
      id: "daylight",
      label: "Daylight Form",
      src: "assets/images/trishula-day.webp",
      caption: "Sacred-geometry lotus spire and woven natural cladding surrounded by jungle palms"
    },
    {
      id: "aerial",
      label: "Canopy Aerial",
      src: "assets/images/trishula-aerial.webp",
      caption: "Minimal-footprint placement hovering gently inside the Tampaksiring tree canopy"
    },
    {
      id: "interior",
      label: "Bamboo Interior",
      src: "assets/images/trishula-interior.webp",
      caption: "Double-height structural bamboo lattice with lofted mezzanine sleeping sanctuary"
    },
    {
      id: "bath",
      label: "Sculptural Spa",
      src: "assets/images/trishula-bath.webp",
      caption: "Curved bamboo-woven ceiling with sculpted stone basin and natural rain shower"
    }
  ],

  /* Civilization Design Scale Ladder */
  scaleLadder: [
    {
      id: "sanctuary",
      stage: "STAGE 01",
      name: "The Sanctuary",
      timeline: "Now → 2028",
      headline: "Prove One Living Campus Works",
      desc: "Jungle Palace / Karana Estate is the cash-generating flagship and living laboratory. Twenty high-margin private corporate offsites a year fund regenerative food forests, water independence, and the permanent Bio Arc showroom — proving conscious hospitality can be both spiritually grounded and financially self-sustaining.",
      metrics: [
        { label: "Footprint", value: "2 to 7 Hectares · Tampaksiring, Bali" },
        { label: "Engine", value: "20 Full-Estate Corporate Buyouts / Year" },
        { label: "Sovereignty", value: "40–60% On-Site Food Target by Mo 18" }
      ]
    },
    {
      id: "residency",
      stage: "STAGE 02",
      name: "The Residency",
      timeline: "2028",
      headline: "Curated 4-Week Builder Cohorts & Earth Lab",
      desc: "Launching in seasonal windows (such as mid-December to mid-January), 18–20 aligned founders, architects, and creators gather for four weeks of village-scale living, venture incubation through Earth Lab, and live Demo Days.",
      metrics: [
        { label: "Cohort", value: "18–20 Founders, Architects & Creators" },
        { label: "Studio", value: "Earth Lab Work-for-Residency Incubation" },
        { label: "Residences", value: "First Zone 3 Trishula Bio Domes" }
      ]
    },
    {
      id: "town",
      stage: "STAGE 03",
      name: "The Town Model",
      timeline: "2029+",
      headline: "You Don't Need to Buy a Town. You Become One.",
      desc: "As graduates and citizens stay rooted near Karana, the ecosystem expands organically across Tampaksiring: leased and renovated community villas, satellite venues incubated via Earth Lab (farm cafe, gym, co-working, dance & music hall), and a local circular settlement system.",
      metrics: [
        { label: "Formula", value: "Nucleus Estate + Surrounding Villas + Satellites" },
        { label: "Community", value: "Shared Cultural & Educational Infrastructure" },
        { label: "Impact", value: "River Stewardship & Balinese Craft Training" }
      ]
    },
    {
      id: "sez",
      stage: "STAGE 04",
      name: "The SEZ",
      timeline: "2029–2030+",
      headline: "Territorial Scale via Indonesia's KEK Framework",
      desc: "Graduating from incremental land leases to sovereign-aligned territorial design under Indonesia's Special Economic Zone (Kawasan Ekonomi Khusus) framework — unlocking streamlined permitting, mixed-use regenerative zoning, and Bio Arc modular construction at scale.",
      metrics: [
        { label: "Scale", value: "Island / Territorial Development" },
        { label: "Architecture", value: "Full Carbon-Negative Bio Arc MBS Catalog" },
        { label: "Governance", value: "Aligned Long-Term Residency Pathways" }
      ]
    },
    {
      id: "city",
      stage: "STAGE 05",
      name: "Conscious Cities",
      timeline: "Long-Term Endgame",
      headline: "A Replicable Blueprint for Human Flourishing",
      desc: "Not smart cities built merely for surveillance and efficiency — conscious cities engineered in harmony with Tri Hita Karana (harmony with people, nature, and spirit). Dozens of locally adapted sanctuaries and towns across continents sharing open-source regenerative infrastructure.",
      metrics: [
        { label: "Philosophy", value: "Tri Hita Karana · Ecological & Human Flourishing" },
        { label: "Replication", value: "Documented Systems Licensed Globally" },
        { label: "Origin", value: "Begins Right Here on 2 Hectares in Bali" }
      ]
    }
  ],

  ecosystemVentures: [
    { name: "Karana Estate", desc: "Flagship sanctuary, private offsites, masterminds & living showroom." },
    { name: "Bio Arc & Trishula", desc: "Carbon-negative modular bamboo building systems & dome catalog." },
    { name: "Earth Lab", desc: "Jungle venture studio incubating regenerative & conscious companies." },
    { name: "Regeneresis", desc: "Future longevity, nervous-system & peak human performance clinic." },
    { name: "Civilization Design", desc: "Open-blueprint IP for regenerative towns, SEZs & conscious cities." }
  ],

  /* Buyout Estimator Focus Modules (included or customizable within all-inclusive experience) */
  estimatorModules: [
    { id: "deepwork", label: "Protected Deep Work & Synthesis", note: "Included", defaultOn: true },
    { id: "waterfall", label: "Private Waterfall & Cave Excursion", note: "Included", defaultOn: true },
    { id: "melukat", label: "Melukat Ceremony w/ Raka", note: "Included", defaultOn: true },
    { id: "studio", label: "Music & Podcast Studio Access", note: "Included", defaultOn: true },
    { id: "connection", label: "Facilitated Connection Exercises", note: "Included", defaultOn: false },
    { id: "sensory", label: "Sensory Flow-State Sessions*", note: "Optional Add-on", defaultOn: false }
  ]
};
