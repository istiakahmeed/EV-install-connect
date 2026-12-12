import type { CityLocation } from "@/types/location";

export const UK_CITIES: CityLocation[] = [
  {
    slug: "london",
    name: "London",
    region: "Greater London",
    country: "England",
    postcodeAreas: ["E", "EC", "N", "NW", "SE", "SW", "W", "WC", "BR", "CR", "DA", "EN", "HA", "IG", "KT", "RM", "SM", "TW", "UB"],
    dnoName: "UK Power Networks",
    dnoNote:
      "Most London properties fall under UK Power Networks. Installers submit ENA EV connection notifications and check for looped supplies common in Victorian and Edwardian terraces.",
    h1: "EV Charger Installers in London",
    metaTitle: "EV Charger Installers in London | Compare Local UK Specialists",
    metaDescription:
      "Compare EV charger installation companies operating across Greater London. Filter by service, supported charger brands, and verified UK electrical qualifications.",
    intro:
      "Finding an experienced EV charger installer in London often involves navigating terraced housing stock, looped electricity supplies, conservation areas, and shared leasehold parking. Browse installers covering London postcodes below and compare their verified credentials before requesting a quote.",
    localConsiderations: [
      "Looped electricity supplies are widespread in London's pre-1970 terraced and semi-detached streets; installers should check your cutout and coordinate unlooping with UK Power Networks where needed.",
      "If your property is in a London borough conservation area or is a listed building, external wallbox placement facing a highway may require local planning consent.",
      "Flat owners and leaseholders in London boroughs typically need freeholder or managing agent permission before installing a charge point in an allocated bay, and may qualify for the UK Government EV chargepoint grant for flat owners and renters.",
    ],
    customerGuidance: [
      "Ask installers to confirm whether their quote includes UK Power Networks DNO notification and a main fuse capacity check.",
      "Check whether the unit includes built-in open-PEN fault protection so an external earth rod is not required in tight urban front gardens.",
      "For commercial offices within the ULEZ zone, confirm whether three-phase load management is needed to support multiple staff vehicles.",
    ],
    nearbyCitySlugs: ["bristol", "birmingham"],
    faqs: [
      {
        question: "Who is the DNO for EV charger installations in London?",
        answer:
          "UK Power Networks is the Distribution Network Operator for Greater London. Your installer notifies them under the Energy Networks Association (ENA) EV process before or after installation depending on your property's maximum demand and fuse rating.",
      },
      {
        question: "Can I install a home EV charger on a terraced street in London?",
        answer:
          "Standard private installations require dedicated off-street parking such as a driveway or garage. Trailing a charging cable across a public pavement is generally not permitted unless your London borough has approved a specific cross-pavement gully scheme.",
      },
      {
        question: "Do London flat owners qualify for an EV charger grant?",
        answer:
          "Eligible flat owners and residential tenants with dedicated off-street parking can apply for the UK Government EV chargepoint grant through an OZEV-authorised installer, subject to current GOV.UK eligibility rules.",
      },
    ],
    minInstallersForIndex: 2,
    lastReviewedAt: "2026-11-20",
  },
  {
    slug: "manchester",
    name: "Manchester",
    region: "North West",
    country: "England",
    postcodeAreas: ["M", "BL", "OL", "SK", "WA", "WN"],
    dnoName: "Electricity North West",
    dnoNote:
      "Greater Manchester is served by Electricity North West, which handles ENA EV connection notifications, 60A-to-80A/100A fuse upgrades, and looped supply unlooping.",
    h1: "EV Charger Installers in Manchester",
    metaTitle: "EV Charger Installers in Manchester | Compare Greater Manchester Installers",
    metaDescription:
      "Find qualified EV charger installers across Manchester, Salford, Stockport, and Trafford. Compare residential, solar, and workplace charging specialists.",
    intro:
      "Across Greater Manchester—from city-centre apartment blocks and Trafford Park commercial estates to suburban driveways in Stockport and Altrincham—installations vary widely by supply capacity and building type. Compare installers covering M, SK, BL, OL, and WA postcodes.",
    localConsiderations: [
      "Electricity North West manages the distribution network across Greater Manchester; older suburban homes with 60A main fuses often need either dynamic load curtailment or a DNO fuse assessment.",
      "Semi-detached homes with side driveways frequently require longer armoured cable runs from front-facing consumer units, which can affect standard installation pricing.",
      "Commercial parks around Trafford Park, MediaCity, and Manchester Airport typically require three-phase load balancing and OCPP-compatible back-office software.",
    ],
    customerGuidance: [
      "Take clear photographs of your electricity meter, main fuse cutout, and consumer unit before requesting quotes so installers can identify looped supplies early.",
      "If you already have or plan to add solar PV, ask for a charger with CT-clamp solar diversion rather than a basic timed wallbox.",
    ],
    nearbyCitySlugs: ["liverpool", "leeds"],
    faqs: [
      {
        question: "Which DNO covers EV charger installations in Greater Manchester?",
        answer:
          "Electricity North West is the Distribution Network Operator for Manchester and surrounding boroughs. Qualified installers submit the ENA notification on your behalf.",
      },
      {
        question: "How long does a standard home EV charger installation take in Manchester?",
        answer:
          "A straightforward single-phase home installation with an accessible meter and no DNO upgrade typically takes 3 to 5 hours on site, once any required pre-installation checks are complete.",
      },
    ],
    minInstallersForIndex: 2,
    lastReviewedAt: "2026-11-20",
  },
  {
    slug: "birmingham",
    name: "Birmingham",
    region: "West Midlands",
    country: "England",
    postcodeAreas: ["B", "CV", "DY", "WS", "WV"],
    dnoName: "National Grid Electricity Distribution (NGED)",
    dnoNote:
      "Birmingham and the wider West Midlands are served by National Grid Electricity Distribution (formerly Western Power Distribution).",
    h1: "EV Charger Installers in Birmingham",
    metaTitle: "EV Charger Installers in Birmingham | West Midlands EV Specialists",
    metaDescription:
      "Discover EV charger installation companies in Birmingham, Solihull, and the West Midlands. Compare domestic, landlord, and workplace charging installers.",
    intro:
      "With Birmingham's Clean Air Zone encouraging electric vehicle adoption among commuters and local fleets, demand for reliable home and workplace charging across B, CV, DY, WS, and WV postcodes continues to grow. Compare installers covering the West Midlands below.",
    localConsiderations: [
      "National Grid Electricity Distribution (NGED) operates the West Midlands electricity network and requires ENA EV notification for domestic and commercial charge points.",
      "Inter-war semis and post-war estates across Solihull, Sutton Coldfield, and Edgbaston often have integral garages or rear driveways that benefit from tidy SWA (steel wire armoured) cabling.",
      "Businesses operating vans within Birmingham's Clean Air Zone often combine overnight depot AC charging with Workplace Charging Scheme grant support where eligible.",
    ],
    customerGuidance: [
      "Confirm your installer is registered with NICEIC, NAPIT, or ECA so Part P Building Regulations notification is completed properly.",
      "Ask for an itemised quote that separates hardware, cabling over standard lengths, consumer unit work, and DNO administration.",
    ],
    nearbyCitySlugs: ["bristol", "manchester"],
    faqs: [
      {
        question: "Who handles DNO notifications for EV chargers in Birmingham?",
        answer:
          "National Grid Electricity Distribution (NGED) is the DNO for Birmingham and the West Midlands. Your installer submits the EV connection application or notification.",
      },
      {
        question: "Do I need a new consumer unit to install an EV charger?",
        answer:
          "Not always. Many installers fit a dedicated EV mini-consumer unit fed via Henley blocks from the meter tails, avoiding the cost of replacing an entire household fuse box where the existing earthing is compliant.",
      },
    ],
    minInstallersForIndex: 2,
    lastReviewedAt: "2026-11-20",
  },
  {
    slug: "bristol",
    name: "Bristol",
    region: "South West",
    country: "England",
    postcodeAreas: ["BS", "BA", "GL"],
    dnoName: "National Grid Electricity Distribution (NGED)",
    dnoNote:
      "Bristol, Bath, and the surrounding South West area are covered by National Grid Electricity Distribution.",
    h1: "EV Charger Installers in Bristol",
    metaTitle: "EV Charger Installers in Bristol | Compare Bristol & Bath Installers",
    metaDescription:
      "Compare local EV charger installation companies in Bristol and Bath. Filter by residential, solar integration, and commercial workplace services.",
    intro:
      "Bristol's Clean Air Zone and hilly residential neighbourhoods create specific installation considerations—from stone-walled period homes in Clifton and Bath to modern solar-equipped properties across South Gloucestershire. Browse installers covering BS and BA postcodes.",
    localConsiderations: [
      "Period stone and Victorian properties in Bristol and Bath may require careful external cable routing and conservation area checks before mounting front-facing hardware.",
      "High solar PV adoption across the South West makes CT-clamp solar-diverting chargers a popular choice for homeowners looking to lower charging costs.",
      "National Grid Electricity Distribution manages DNO supply notifications across BS and BA postcodes.",
    ],
    customerGuidance: [
      "If your parking space is detached from the main house or down steps, ask the installer to quote specifically for trenching or armoured cable routing.",
      "Check that your installer provides an Electrical Installation Certificate (EIC) and Part P compliance certificate after commissioning.",
    ],
    nearbyCitySlugs: ["birmingham", "london"],
    faqs: [
      {
        question: "Can I pair an EV charger with existing solar panels in Bristol?",
        answer:
          "Yes. Installers can fit solar-compatible chargers using a CT clamp on your incoming supply so surplus generation charges your vehicle automatically.",
      },
    ],
    minInstallersForIndex: 2,
    lastReviewedAt: "2026-11-20",
  },
  {
    slug: "leeds",
    name: "Leeds",
    region: "Yorkshire and the Humber",
    country: "England",
    postcodeAreas: ["LS", "WF", "BD", "HG"],
    dnoName: "Northern Powergrid",
    dnoNote:
      "Leeds and West Yorkshire are served by Northern Powergrid, which processes ENA EV charge point notifications and supply capacity requests.",
    h1: "EV Charger Installers in Leeds",
    metaTitle: "EV Charger Installers in Leeds | West Yorkshire EV Charger Directory",
    metaDescription:
      "Find qualified EV charger installers in Leeds, Harrogate, Wakefield, and Bradford. Compare domestic, landlord, and commercial installation services.",
    intro:
      "Whether you are installing a 7kW smart home charger in north Leeds or equipping a commercial car park along the M1 and M62 corridors, choose a qualified local contractor familiar with Northern Powergrid procedures. Compare installers serving LS, WF, BD, and HG postcodes.",
    localConsiderations: [
      "Northern Powergrid is the DNO for Leeds and West Yorkshire; installers check incoming fuse ratings and submit ENA notifications.",
      "Stone-built terraces and back-to-back houses in parts of Leeds often lack private driveways, whereas outer suburbs like Roundhay, Horsforth, and Garforth typically allow straightforward driveway wallbox runs.",
      "Commercial logistics and office hubs around Leeds benefit from load-managed multi-bay systems to avoid costly grid supply upgrades.",
    ],
    customerGuidance: [
      "Verify whether the installer is NICEIC or NAPIT registered and whether OZEV authorisation is required for your grant eligibility.",
      "Check smart tariff compatibility if you use time-of-use UK electricity tariffs.",
    ],
    nearbyCitySlugs: ["manchester", "liverpool"],
    faqs: [
      {
        question: "Who is the DNO for Leeds EV charger installations?",
        answer:
          "Northern Powergrid operates the electricity distribution network for Leeds and West Yorkshire.",
      },
    ],
    minInstallersForIndex: 2,
    lastReviewedAt: "2026-11-20",
  },
  {
    slug: "edinburgh",
    name: "Edinburgh",
    region: "Scotland",
    country: "Scotland",
    postcodeAreas: ["EH", "KY"],
    dnoName: "SP Energy Networks",
    dnoNote:
      "Edinburgh and the Lothians are served by SP Energy Networks for domestic and commercial EV connection notifications.",
    h1: "EV Charger Installers in Edinburgh",
    metaTitle: "EV Charger Installers in Edinburgh | Compare Scottish EV Installers",
    metaDescription:
      "Compare EV charger installation companies in Edinburgh and the Lothians. Find SELECT and NICEIC registered installers for homes, flats, and workplaces.",
    intro:
      "Installing an EV charger in Edinburgh involves Scotland-specific electrical standards, SP Energy Networks DNO notifications, and careful planning around World Heritage and conservation zones. Compare installers serving EH postcodes below.",
    localConsiderations: [
      "In Scotland, many qualified electrical contractors are registered with SELECT (the Electrical Contractors' Association of Scotland) or NICEIC rather than English Part P schemes.",
      "Edinburgh's New Town, Old Town, and multiple conservation areas have strict rules for external fixtures on listed sandstone buildings—confirm planning requirements before mounting wallboxes on street-facing elevations.",
      "SP Energy Networks handles DNO notifications and looped supply checks across Edinburgh and the Lothians.",
    ],
    customerGuidance: [
      "Check whether Energy Saving Trust Scotland funding or UK-wide OZEV schemes currently apply to your property type before ordering.",
      "Ask installers to confirm weatherproofing (IP rating) and stainless fixings suitable for exposed coastal or sandstone walls.",
    ],
    nearbyCitySlugs: ["leeds", "manchester"],
    faqs: [
      {
        question: "What qualifications should an EV installer in Edinburgh have?",
        answer:
          "Look for contractors registered with SELECT or NICEIC, qualified to BS 7671 (18th Edition) with a recognised EV charging installation qualification such as City & Guilds 2921, plus OZEV authorisation if applying for grants.",
      },
    ],
    minInstallersForIndex: 2,
    lastReviewedAt: "2026-11-20",
  },
  {
    slug: "liverpool",
    name: "Liverpool",
    region: "North West",
    country: "England",
    postcodeAreas: ["L", "CH", "PR"],
    dnoName: "SP Energy Networks (SP Manweb)",
    dnoNote:
      "Liverpool, Merseyside, and the Wirral are served by SP Energy Networks (SP Manweb).",
    h1: "EV Charger Installers in Liverpool",
    metaTitle: "EV Charger Installers in Liverpool | Merseyside & Wirral EV Directory",
    metaDescription:
      "Find EV charger installers in Liverpool and the Wirral. Compare local residential, solar, and commercial installation companies.",
    intro:
      "From residential driveways across South Liverpool, Crosby, and the Wirral to commercial sites along the Mersey waterfront, qualified installers ensure safe BS 7671 compliance and SP Energy Networks notification. Compare installers covering L and CH postcodes.",
    localConsiderations: [
      "SP Energy Networks (SP Manweb) is the DNO for Liverpool and the Wirral—different from nearby Greater Manchester's Electricity North West.",
      "Coastal exposure on the Wirral and Sefton coast makes high IP-rated enclosures and corrosion-resistant exterior fixings worthwhile.",
      "Older Merseyside semi-detached homes may have looped services or 60A fuses requiring CT-clamp load management.",
    ],
    customerGuidance: [
      "Ensure your quote includes an EIC certificate, Part P notification, and SP Energy Networks DNO submission.",
      "Compare tethered versus untethered chargers depending on whether your driveway is shared or open to the street.",
    ],
    nearbyCitySlugs: ["manchester", "leeds"],
    faqs: [
      {
        question: "Which DNO covers Liverpool for EV charger installations?",
        answer:
          "SP Energy Networks (SP Manweb) covers Liverpool, Merseyside, and the Wirral.",
      },
    ],
    minInstallersForIndex: 2,
    lastReviewedAt: "2026-11-20",
  },
];
