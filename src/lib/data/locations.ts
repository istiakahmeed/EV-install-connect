import type { CityLocation } from "@/types/location";

export const UK_CITIES: CityLocation[] = [
  {
    slug: "london",
    name: "London",
    region: "Greater London",
    country: "England",
    postcodeAreas: [
      "E",
      "EC",
      "N",
      "NW",
      "SE",
      "SW",
      "W",
      "WC",
      "BR",
      "CR",
      "DA",
      "EN",
      "HA",
      "IG",
      "KT",
      "RM",
      "SM",
      "TW",
      "UB",
    ],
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
    nearbyCitySlugs: ["brighton", "reading", "cambridge"],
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
    lastReviewedAt: "2026-12-15",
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
    metaTitle:
      "EV Charger Installers in Manchester | Compare Greater Manchester Installers",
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
    nearbyCitySlugs: ["liverpool", "leeds", "sheffield"],
    faqs: [
      {
        question:
          "Which DNO covers EV charger installations in Greater Manchester?",
        answer:
          "Electricity North West is the Distribution Network Operator for Manchester and surrounding boroughs. Qualified installers submit the ENA notification on your behalf.",
      },
      {
        question:
          "How long does a standard home EV charger installation take in Manchester?",
        answer:
          "A straightforward single-phase home installation with an accessible meter and no DNO upgrade typically takes 3 to 5 hours on site, once any required pre-installation checks are complete.",
      },
    ],
    minInstallersForIndex: 2,
    lastReviewedAt: "2026-12-15",
  },
  {
    slug: "birmingham",
    name: "Birmingham",
    region: "West Midlands",
    country: "England",
    postcodeAreas: ["B", "DY", "WS", "WV"],
    dnoName: "National Grid Electricity Distribution (NGED)",
    dnoNote:
      "Birmingham and the wider West Midlands are served by National Grid Electricity Distribution (formerly Western Power Distribution).",
    h1: "EV Charger Installers in Birmingham",
    metaTitle: "EV Charger Installers in Birmingham | West Midlands EV Specialists",
    metaDescription:
      "Discover EV charger installation companies in Birmingham, Solihull, and the West Midlands. Compare domestic, landlord, and workplace charging installers.",
    intro:
      "With Birmingham's Clean Air Zone encouraging electric vehicle adoption among commuters and local fleets, demand for reliable home and workplace charging across B, DY, WS, and WV postcodes continues to grow. Compare installers covering the West Midlands below.",
    localConsiderations: [
      "National Grid Electricity Distribution (NGED) operates the West Midlands electricity network and requires ENA EV notification for domestic and commercial charge points.",
      "Inter-war semis and post-war estates across Solihull, Sutton Coldfield, and Edgbaston often have integral garages or rear driveways that benefit from tidy SWA (steel wire armoured) cabling.",
      "Businesses operating vans within Birmingham's Clean Air Zone often combine overnight depot AC charging with Workplace Charging Scheme grant support where eligible.",
    ],
    customerGuidance: [
      "Confirm your installer is registered with NICEIC, NAPIT, or ECA so Part P Building Regulations notification is completed properly.",
      "Ask for an itemised quote that separates hardware, cabling over standard lengths, consumer unit work, and DNO administration.",
    ],
    nearbyCitySlugs: ["coventry", "nottingham", "leicester"],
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
    lastReviewedAt: "2026-12-15",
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
      "Bristol's Clean Air Zone and hilly residential neighbourhoods create specific installation considerations—from stone-walled period homes in Clifton and Bath to modern solar-equipped properties across South Gloucestershire. Browse installers covering BS, BA, and GL postcodes.",
    localConsiderations: [
      "Period stone and Victorian properties in Bristol and Bath may require careful external cable routing and conservation area checks before mounting front-facing hardware.",
      "High solar PV adoption across the South West makes CT-clamp solar-diverting chargers a popular choice for homeowners looking to lower charging costs.",
      "National Grid Electricity Distribution manages DNO supply notifications across BS, BA, and GL postcodes.",
    ],
    customerGuidance: [
      "If your parking space is detached from the main house or down steps, ask the installer to quote specifically for trenching or armoured cable routing.",
      "Check that your installer provides an Electrical Installation Certificate (EIC) and Part P compliance certificate after commissioning.",
    ],
    nearbyCitySlugs: ["cardiff", "exeter", "oxford"],
    faqs: [
      {
        question: "Can I pair an EV charger with existing solar panels in Bristol?",
        answer:
          "Yes. Installers can fit solar-compatible chargers using a CT clamp on your incoming supply so surplus generation charges your vehicle automatically.",
      },
    ],
    minInstallersForIndex: 2,
    lastReviewedAt: "2026-12-15",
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
    nearbyCitySlugs: ["sheffield", "manchester", "newcastle"],
    faqs: [
      {
        question: "Who is the DNO for Leeds EV charger installations?",
        answer:
          "Northern Powergrid operates the electricity distribution network for Leeds and West Yorkshire.",
      },
    ],
    minInstallersForIndex: 2,
    lastReviewedAt: "2026-12-15",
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
      "Installing an EV charger in Edinburgh involves Scotland-specific electrical standards, SP Energy Networks DNO notifications, and careful planning around World Heritage and conservation zones. Compare installers serving EH and KY postcodes below.",
    localConsiderations: [
      "In Scotland, many qualified electrical contractors are registered with SELECT (the Electrical Contractors' Association of Scotland) or NICEIC rather than English Part P schemes.",
      "Edinburgh's New Town, Old Town, and multiple conservation areas have strict rules for external fixtures on listed sandstone buildings—confirm planning requirements before mounting wallboxes on street-facing elevations.",
      "SP Energy Networks handles DNO notifications and looped supply checks across Edinburgh and the Lothians.",
    ],
    customerGuidance: [
      "Check whether Energy Saving Trust Scotland funding or UK-wide OZEV schemes currently apply to your property type before ordering.",
      "Ask installers to confirm weatherproofing (IP rating) and stainless fixings suitable for exposed coastal or sandstone walls.",
    ],
    nearbyCitySlugs: ["glasgow", "aberdeen", "newcastle"],
    faqs: [
      {
        question: "What qualifications should an EV installer in Edinburgh have?",
        answer:
          "Look for contractors registered with SELECT or NICEIC, qualified to BS 7671 (18th Edition) with a recognised EV charging installation qualification such as City & Guilds 2921, plus OZEV authorisation if applying for grants.",
      },
    ],
    minInstallersForIndex: 2,
    lastReviewedAt: "2026-12-15",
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
      "From residential driveways across South Liverpool, Crosby, and the Wirral to commercial sites along the Mersey waterfront, qualified installers ensure safe BS 7671 compliance and SP Energy Networks notification. Compare installers covering L, CH, and PR postcodes.",
    localConsiderations: [
      "SP Energy Networks (SP Manweb) is the DNO for Liverpool and the Wirral—different from nearby Greater Manchester's Electricity North West.",
      "Coastal exposure on the Wirral and Sefton coast makes high IP-rated enclosures and corrosion-resistant exterior fixings worthwhile.",
      "Older Merseyside semi-detached homes may have looped services or 60A fuses requiring CT-clamp load management.",
    ],
    customerGuidance: [
      "Ensure your quote includes an EIC certificate, Part P notification, and SP Energy Networks DNO submission.",
      "Compare tethered versus untethered chargers depending on whether your driveway is shared or open to the street.",
    ],
    nearbyCitySlugs: ["manchester", "leeds", "belfast"],
    faqs: [
      {
        question: "Which DNO covers Liverpool for EV charger installations?",
        answer:
          "SP Energy Networks (SP Manweb) covers Liverpool, Merseyside, and the Wirral.",
      },
    ],
    minInstallersForIndex: 2,
    lastReviewedAt: "2026-12-15",
  },
  {
    slug: "glasgow",
    name: "Glasgow",
    region: "Scotland",
    country: "Scotland",
    postcodeAreas: ["G", "PA", "ML", "KA"],
    dnoName: "SP Energy Networks",
    dnoNote:
      "Glasgow and West Central Scotland are served by SP Energy Networks for ENA EV charge point notifications, fuse upgrades, and looped service assessments.",
    h1: "EV Charger Installers in Glasgow",
    metaTitle: "EV Charger Installers in Glasgow | SELECT & NICEIC EV Specialists",
    metaDescription:
      "Find qualified EV charger installers across Glasgow, Paisley, Lanarkshire, and Ayrshire. Compare residential, tenement flat, and workplace EV specialists.",
    intro:
      "With Glasgow's Low Emission Zone accelerating EV uptake across West Central Scotland, homeowners and businesses across G, PA, ML, and KA postcodes rely on SELECT and NICEIC contractors familiar with SP Energy Networks requirements.",
    localConsiderations: [
      "Scottish Building Standards differ from English Part P—look for contractors registered with SELECT or NICEIC who issue full BS 7671 Electrical Installation Certificates.",
      "Sandstone tenements and conservation areas in the West End and Southside often require factor/owners' association approval and careful external cable concealment.",
      "SP Energy Networks processes domestic EV notifications and main fuse upgrades across Glasgow and surrounding councils.",
    ],
    customerGuidance: [
      "Confirm weatherproof IP65+ enclosures and sealed cable glands suitable for West of Scotland rainfall.",
      "Check current OZEV and Energy Saving Trust Scotland grant availability before ordering hardware.",
    ],
    nearbyCitySlugs: ["edinburgh", "aberdeen", "belfast"],
    faqs: [
      {
        question: "Who is the DNO for EV charger installations in Glasgow?",
        answer:
          "SP Energy Networks operates the electricity distribution network for Glasgow and West Central Scotland.",
      },
      {
        question: "Which electrical registration schemes apply in Glasgow?",
        answer:
          "SELECT (Scotland's electrical trade association) and NICEIC are the primary competent-person registers in Scotland, alongside OZEV authorisation for grant-funded installs.",
      },
    ],
    minInstallersForIndex: 2,
    lastReviewedAt: "2026-12-15",
  },
  {
    slug: "cardiff",
    name: "Cardiff",
    region: "South Wales",
    country: "Wales",
    postcodeAreas: ["CF", "NP"],
    dnoName: "National Grid Electricity Distribution (NGED)",
    dnoNote:
      "Cardiff, Newport, and the South Wales Valleys are served by National Grid Electricity Distribution (South Wales licence area).",
    h1: "EV Charger Installers in Cardiff",
    metaTitle: "EV Charger Installers in Cardiff | South Wales EV Charger Directory",
    metaDescription:
      "Compare local EV charger installation companies in Cardiff, Newport, and South Wales. Find NICEIC, NAPIT, and OZEV-authorised home and workplace installers.",
    intro:
      "From Victorian villas in Pontcanna and Roath to commuter estates across the Vale of Glamorgan and Newport commercial parks, compare vetted EV charger installers covering CF and NP postcodes.",
    localConsiderations: [
      "National Grid Electricity Distribution (NGED) manages the South Wales grid and handles ENA EV notifications and 60A fuse assessments.",
      "Many older South Wales terraces have looped supplies or front-boundary steps that require load curtailment or tidy armoured cable routing.",
      "Commercial sites along the M4 corridor often require scalable 7kW–22kW workplace bays with dynamic load management.",
    ],
    customerGuidance: [
      "Ask whether your quote includes NGED DNO notification, Part P compliance certification, and built-in PEN fault protection.",
      "If you have solar PV, confirm CT-clamp compatibility so surplus generation charges your EV first.",
    ],
    nearbyCitySlugs: ["swansea", "bristol", "birmingham"],
    faqs: [
      {
        question: "Which DNO covers EV charger installations in Cardiff?",
        answer:
          "National Grid Electricity Distribution (NGED) is the Distribution Network Operator for Cardiff and South Wales.",
      },
    ],
    minInstallersForIndex: 2,
    lastReviewedAt: "2026-12-15",
  },
  {
    slug: "sheffield",
    name: "Sheffield",
    region: "Yorkshire and the Humber",
    country: "England",
    postcodeAreas: ["S", "DN", "HD"],
    dnoName: "Northern Powergrid",
    dnoNote:
      "Sheffield, Rotherham, Doncaster, and South Yorkshire are served by Northern Powergrid for domestic and commercial EV notifications.",
    h1: "EV Charger Installers in Sheffield",
    metaTitle: "EV Charger Installers in Sheffield | South Yorkshire EV Specialists",
    metaDescription:
      "Discover qualified EV charger installers across Sheffield, Rotherham, and Doncaster. Compare home, solar, and commercial EV charging specialists.",
    intro:
      "Sheffield's Clean Air Zone and hilly residential suburbs create varied installation layouts—from steep terraced drives in Walkley and Ecclesall to industrial estates in the Don Valley. Compare contractors covering S, DN, and HD postcodes.",
    localConsiderations: [
      "Northern Powergrid handles ENA EV connection notifications and looped supply unlooping across South Yorkshire.",
      "Steep driveways and stone retaining walls in Sheffield suburbs frequently require longer SWA cable runs or dedicated pedestal mounting.",
      "Commercial vans and fleet depots operating near Sheffield's Clean Air Zone benefit from load-managed multi-bay AC chargers.",
    ],
    customerGuidance: [
      "Share photos of your meter cupboard, earthing arrangement, and driveway elevation so installers quote accurate cable lengths upfront.",
      "Confirm NICEIC, NAPIT, or ECA membership so Part P Building Regulations sign-off is included.",
    ],
    nearbyCitySlugs: ["leeds", "manchester", "nottingham"],
    faqs: [
      {
        question: "Who is the DNO for EV chargers in Sheffield?",
        answer:
          "Northern Powergrid is the DNO for Sheffield and South Yorkshire. Your installer submits the required ENA EV notification.",
      },
    ],
    minInstallersForIndex: 2,
    lastReviewedAt: "2026-12-15",
  },
  {
    slug: "newcastle",
    name: "Newcastle upon Tyne",
    region: "North East",
    country: "England",
    postcodeAreas: ["NE", "SR", "DH", "TS"],
    dnoName: "Northern Powergrid",
    dnoNote:
      "Newcastle upon Tyne, Gateshead, Sunderland, Durham, and Teesside are covered by Northern Powergrid (Northeast licence area).",
    h1: "EV Charger Installers in Newcastle upon Tyne",
    metaTitle:
      "EV Charger Installers in Newcastle | North East EV Charger Directory",
    metaDescription:
      "Find qualified EV charger installers in Newcastle upon Tyne, Gateshead, Sunderland, and Durham. Compare verified home and workplace EV contractors.",
    intro:
      "With Newcastle's Clean Air Zone and strong regional EV manufacturing heritage across Tyne and Wear, homeowners and businesses across NE, SR, DH, and TS postcodes can compare vetted local electrical contractors below.",
    localConsiderations: [
      "Northern Powergrid is the DNO across Tyne and Wear, County Durham, and Teesside for domestic EV notifications and commercial capacity checks.",
      "Tyneside flats and terraced streets often require careful verification of off-street bay ownership and landlord consent before installation.",
      "Coastal homes in Whitley Bay, Tynemouth, and Sunderland benefit from corrosion-resistant fixings and IP65+ charge points.",
    ],
    customerGuidance: [
      "Verify that quotes include an Electrical Installation Certificate (EIC), Part P notification, and Northern Powergrid paperwork.",
      "Check smart tariff integration if you charge overnight on off-peak UK EV tariffs.",
    ],
    nearbyCitySlugs: ["leeds", "edinburgh", "sheffield"],
    faqs: [
      {
        question: "Which DNO covers Newcastle upon Tyne for EV chargers?",
        answer:
          "Northern Powergrid operates the electricity distribution network across Newcastle, Gateshead, Sunderland, Durham, and Teesside.",
      },
    ],
    minInstallersForIndex: 2,
    lastReviewedAt: "2026-12-15",
  },
  {
    slug: "nottingham",
    name: "Nottingham",
    region: "East Midlands",
    country: "England",
    postcodeAreas: ["NG", "DE"],
    dnoName: "National Grid Electricity Distribution (NGED)",
    dnoNote:
      "Nottingham, Derby, and the East Midlands are served by National Grid Electricity Distribution (East Midlands licence area).",
    h1: "EV Charger Installers in Nottingham",
    metaTitle:
      "EV Charger Installers in Nottingham | East Midlands EV Specialists",
    metaDescription:
      "Compare local EV charger installation companies in Nottingham and Derby. Filter by home, solar PV, landlord, and workplace charging services.",
    intro:
      "Covering Nottinghamshire and Derbyshire across NG and DE postcodes, local qualified electricians handle everything from straightforward semi-detached driveway installs in West Bridgford and Beeston to multi-bay workplace depots.",
    localConsiderations: [
      "National Grid Electricity Distribution (NGED) operates the East Midlands distribution network and handles ENA EV notifications.",
      "Properties with older 60A cutouts in inner suburbs can often install 7kW smart chargers safely using CT-clamp dynamic load management.",
      "Local workplaces in Nottingham's Workplace Parking Levy area frequently combine fleet electrification with load-balanced AC bays.",
    ],
    customerGuidance: [
      "Ask installers to inspect your main fuse and earthing before installation day to avoid surprise DNO delays.",
      "Ensure Part P registration and manufacturer warranty registration are included in the final handover.",
    ],
    nearbyCitySlugs: ["leicester", "sheffield", "birmingham"],
    faqs: [
      {
        question: "Who is the DNO for EV charger installations in Nottingham?",
        answer:
          "National Grid Electricity Distribution (NGED) covers Nottingham, Derby, and the East Midlands.",
      },
    ],
    minInstallersForIndex: 2,
    lastReviewedAt: "2026-12-15",
  },
  {
    slug: "leicester",
    name: "Leicester",
    region: "East Midlands",
    country: "England",
    postcodeAreas: ["LE", "NN"],
    dnoName: "National Grid Electricity Distribution (NGED)",
    dnoNote:
      "Leicestershire and Northamptonshire are served by National Grid Electricity Distribution (East Midlands licence area).",
    h1: "EV Charger Installers in Leicester",
    metaTitle:
      "EV Charger Installers in Leicester | Leicestershire EV Charger Directory",
    metaDescription:
      "Find vetted EV charger installers in Leicester, Loughborough, and Northamptonshire. Compare domestic, solar, and commercial EV installation quotes.",
    intro:
      "From residential driveways across Oadby, Wigston, and Loughborough to logistics hubs along the M1 and M69, compare qualified EV charger installers serving LE and NN postcodes.",
    localConsiderations: [
      "National Grid Electricity Distribution (NGED) manages domestic EV notifications, looped supply unlooping, and commercial capacity upgrades across LE and NN postcodes.",
      "Older terraced and semi-detached housing stock near central Leicester often requires checking for looped services prior to fitting 7kW units.",
      "Distribution warehouses across the Golden Triangle regularly specify three-phase 22kW load-sharing systems for staff and commercial fleets.",
    ],
    customerGuidance: [
      "Confirm your contractor holds active NICEIC, NAPIT, or ECA registration for Part P sign-off.",
      "Request an itemised breakdown covering standard cable run limits, surge protection (SPD), and DNO admin.",
    ],
    nearbyCitySlugs: ["nottingham", "coventry", "birmingham"],
    faqs: [
      {
        question: "Which DNO covers EV charger installations in Leicester?",
        answer:
          "National Grid Electricity Distribution (NGED) is the Distribution Network Operator for Leicester, Leicestershire, and Northamptonshire.",
      },
    ],
    minInstallersForIndex: 2,
    lastReviewedAt: "2026-12-15",
  },
  {
    slug: "coventry",
    name: "Coventry",
    region: "West Midlands",
    country: "England",
    postcodeAreas: ["CV"],
    dnoName: "National Grid Electricity Distribution (NGED)",
    dnoNote:
      "Coventry, Warwickshire, Leamington Spa, and Rugby are covered by National Grid Electricity Distribution.",
    h1: "EV Charger Installers in Coventry",
    metaTitle: "EV Charger Installers in Coventry | Warwickshire EV Specialists",
    metaDescription:
      "Compare local EV charger installation companies in Coventry, Warwick, and Leamington Spa. Find verified NICEIC and NAPIT installers.",
    intro:
      "As a major UK automotive and EV innovation hub, Coventry and Warwickshire have rapid residential and workplace charging demand across CV postcodes. Compare qualified local contractors below.",
    localConsiderations: [
      "National Grid Electricity Distribution (NGED) processes ENA EV connection notifications across Coventry and Warwickshire.",
      "Regency and conservation properties in Royal Leamington Spa and Warwick may require sensitive cable routing and planning checks on street-facing walls.",
      "Suburban post-war homes across Coventry often have side garages suited to neat wallbox installations with built-in open-PEN protection.",
    ],
    customerGuidance: [
      "Send photos of your consumer unit and meter cutout with your quote request so installers can verify earthing and fuse capacity quickly.",
      "Compare smart chargers supporting Octopus Intelligent, OVO Charge Anytime, or solar PV diversion.",
    ],
    nearbyCitySlugs: ["birmingham", "leicester", "oxford"],
    faqs: [
      {
        question: "Who is the DNO for EV chargers in Coventry?",
        answer:
          "National Grid Electricity Distribution (NGED) operates the distribution network across Coventry and Warwickshire.",
      },
    ],
    minInstallersForIndex: 2,
    lastReviewedAt: "2026-12-15",
  },
  {
    slug: "belfast",
    name: "Belfast",
    region: "Northern Ireland",
    country: "Northern Ireland",
    postcodeAreas: ["BT"],
    dnoName: "NIE Networks",
    dnoNote:
      "Northern Ireland Electricity Networks (NIE Networks) is the sole DNO for Belfast and all BT postcodes across Northern Ireland.",
    h1: "EV Charger Installers in Belfast",
    metaTitle:
      "EV Charger Installers in Belfast | Northern Ireland EV Specialists",
    metaDescription:
      "Find qualified EV charger installers in Belfast and across Northern Ireland (BT postcodes). Compare NICEIC, NAPIT, and OZEV-authorised contractors.",
    intro:
      "Installing an EV charger in Belfast or anywhere in Northern Ireland requires compliance with BS 7671 and notification to NIE Networks. Compare local electrical contractors serving BT postcodes below.",
    localConsiderations: [
      "NIE Networks is the Distribution Network Operator for all BT postcodes; installers submit EV connection notifications and check maximum demand on older domestic supplies.",
      "Northern Ireland follows BS 7671 (18th Edition) wiring standards, with NICEIC, NAPIT, and ECA registration providing recognised assurance.",
      "Many Belfast red-brick terraces require off-street parking confirmation, while suburban and rural BT properties often benefit from solar PV diversion chargers.",
    ],
    customerGuidance: [
      "Confirm your installer submits the required NIE Networks EV notification and issues a full BS 7671 Electrical Installation Certificate.",
      "Check OZEV flat-owner, renter, or Workplace Charging Scheme eligibility where applicable in Northern Ireland.",
    ],
    nearbyCitySlugs: ["glasgow", "liverpool", "edinburgh"],
    faqs: [
      {
        question: "Who is the DNO for EV charger installations in Belfast?",
        answer:
          "NIE Networks (Northern Ireland Electricity Networks) is the DNO for Belfast and all BT postcodes across Northern Ireland.",
      },
    ],
    minInstallersForIndex: 2,
    lastReviewedAt: "2026-12-15",
  },
  {
    slug: "brighton",
    name: "Brighton",
    region: "South East",
    country: "England",
    postcodeAreas: ["BN", "RH", "TN"],
    dnoName: "UK Power Networks",
    dnoNote:
      "Brighton & Hove, Sussex, and parts of Kent are served by UK Power Networks (South Eastern Power Networks).",
    h1: "EV Charger Installers in Brighton",
    metaTitle: "EV Charger Installers in Brighton | Sussex EV Charger Directory",
    metaDescription:
      "Compare local EV charger installation companies in Brighton, Hove, Worthing, and Sussex. Filter by domestic, coastal, solar, and commercial installers.",
    intro:
      "With high EV adoption across Brighton, Hove, and Sussex, local installations frequently involve coastal weatherproofing, Regency conservation zones, and solar-coupled chargers. Compare installers covering BN, RH, and TN postcodes.",
    localConsiderations: [
      "UK Power Networks covers Brighton & Hove and Sussex, handling ENA EV notifications and looped supply unlooping in older terraces.",
      "Salt-laden sea air along the Sussex coast makes marine-grade stainless fixings and well-sealed IP65+ enclosures important for longevity.",
      "Conservation areas in central Brighton and Hove may restrict visible wallboxes on listed or street-facing facades.",
    ],
    customerGuidance: [
      "Ask installers to confirm UK Power Networks notification, built-in PEN protection, and coastal-suitable fixings.",
      "For flats or converted Regency buildings, secure freeholder permission and check OZEV flat-owner grant eligibility.",
    ],
    nearbyCitySlugs: ["london", "southampton", "reading"],
    faqs: [
      {
        question: "Which DNO covers Brighton & Hove for EV chargers?",
        answer:
          "UK Power Networks is the Distribution Network Operator for Brighton, Hove, and Sussex.",
      },
    ],
    minInstallersForIndex: 2,
    lastReviewedAt: "2026-12-15",
  },
  {
    slug: "reading",
    name: "Reading",
    region: "South East",
    country: "England",
    postcodeAreas: ["RG", "SL", "GU"],
    dnoName: "Scottish and Southern Electricity Networks (SSEN)",
    dnoNote:
      "Reading, Berkshire, Slough, and much of Surrey/Hampshire are served by SSEN (Southern Electric Power Distribution).",
    h1: "EV Charger Installers in Reading",
    metaTitle: "EV Charger Installers in Reading | Berkshire & Thames Valley EV",
    metaDescription:
      "Find qualified EV charger installers in Reading, Wokingham, Slough, and Guildford. Compare SSEN-experienced domestic and workplace EV specialists.",
    intro:
      "Across Reading and the Thames Valley tech corridor, strong commuter and business EV adoption drives demand for smart 7kW driveway wallboxes and multi-bay office charging. Compare contractors covering RG, SL, and GU postcodes.",
    localConsiderations: [
      "Scottish and Southern Electricity Networks (SSEN) operates the Thames Valley electricity grid and manages ENA EV notifications and fuse upgrades.",
      "Thames Valley business parks around Reading, Bracknell, and Slough frequently deploy load-managed 7kW–22kW workplace charging with RFID or app billing.",
      "Older detached and semi-detached properties in Berkshire with 60A fuses may benefit from CT-clamp load curtailment.",
    ],
    customerGuidance: [
      "Confirm your installer submits SSEN DNO notifications and provides Part P Building Regulations certification.",
      "Check compatibility with smart off-peak UK tariffs if you commute daily along the M4 corridor.",
    ],
    nearbyCitySlugs: ["london", "oxford", "southampton"],
    faqs: [
      {
        question: "Who is the DNO for EV charger installations in Reading?",
        answer:
          "Scottish and Southern Electricity Networks (SSEN) is the Distribution Network Operator for Reading, Berkshire, and much of the Thames Valley.",
      },
    ],
    minInstallersForIndex: 2,
    lastReviewedAt: "2026-12-15",
  },
  {
    slug: "oxford",
    name: "Oxford",
    region: "South East",
    country: "England",
    postcodeAreas: ["OX", "HP", "MK"],
    dnoName: "Scottish and Southern Electricity Networks (SSEN)",
    dnoNote:
      "Oxford and Oxfordshire are primarily served by SSEN (Southern Electric Power Distribution), with parts of Buckinghamshire bordering NGED/UKPN.",
    h1: "EV Charger Installers in Oxford",
    metaTitle: "EV Charger Installers in Oxford | Oxfordshire EV Specialists",
    metaDescription:
      "Compare local EV charger installation companies in Oxford, Abingdon, Banbury, and Oxfordshire. Find NICEIC, NAPIT, and OZEV-authorised installers.",
    intro:
      "With Oxford's Zero Emission Zone and high local uptake of electric cars and home solar PV, choosing a vetted contractor experienced with SSEN notifications and period housing is essential. Compare installers covering OX, HP, and MK postcodes.",
    localConsiderations: [
      "SSEN covers Oxford and Oxfordshire for ENA EV connection notifications and supply capacity checks.",
      "Oxford's historic terraces, listed cottages, and conservation areas require careful charger siting and discreet cable runs.",
      "Science parks and university-adjacent workplaces across Oxfordshire frequently require three-phase load-balanced charging bays.",
    ],
    customerGuidance: [
      "Check local planning rules if your home is listed or within an Oxford conservation area.",
      "Ask for solar-diversion capability if your property already has rooftop PV or battery storage.",
    ],
    nearbyCitySlugs: ["reading", "bristol", "coventry"],
    faqs: [
      {
        question: "Which DNO covers EV charger installations in Oxford?",
        answer:
          "Scottish and Southern Electricity Networks (SSEN) is the DNO for Oxford and Oxfordshire.",
      },
    ],
    minInstallersForIndex: 2,
    lastReviewedAt: "2026-12-15",
  },
  {
    slug: "cambridge",
    name: "Cambridge",
    region: "East of England",
    country: "England",
    postcodeAreas: ["CB", "PE", "SG", "CM"],
    dnoName: "UK Power Networks",
    dnoNote:
      "Cambridge, Cambridgeshire, Hertfordshire, and Essex are served by UK Power Networks (Eastern Power Networks).",
    h1: "EV Charger Installers in Cambridge",
    metaTitle: "EV Charger Installers in Cambridge | East of England EV Directory",
    metaDescription:
      "Find vetted EV charger installers in Cambridge, Peterborough, and the East of England. Compare home, solar integration, and commercial installers.",
    intro:
      "Cambridge and the East of England have some of the highest residential EV and solar PV adoption rates in the UK. Compare qualified electrical contractors covering CB, PE, SG, and CM postcodes below.",
    localConsiderations: [
      "UK Power Networks manages domestic ENA EV notifications, fuse assessments, and unlooping across Cambridgeshire and the East of England.",
      "High solar generation in the East of England makes solar-diverting wallboxes and battery-aware CT clamping especially popular.",
      "Cambridge science and biotech campuses routinely specify multi-bay OCPP commercial chargers with dynamic load management.",
    ],
    customerGuidance: [
      "Confirm UK Power Networks notification and Part P compliance certification are included in your quote.",
      "If you have both solar PV and a home battery, ask how the installer will position CT clamps to avoid draining your home battery into the car.",
    ],
    nearbyCitySlugs: ["london", "norwich", "oxford"],
    faqs: [
      {
        question: "Who is the DNO for EV charger installations in Cambridge?",
        answer:
          "UK Power Networks (Eastern Power Networks) is the DNO for Cambridge and the East of England.",
      },
    ],
    minInstallersForIndex: 2,
    lastReviewedAt: "2026-12-15",
  },
  {
    slug: "southampton",
    name: "Southampton",
    region: "South East",
    country: "England",
    postcodeAreas: ["SO", "PO", "BH", "SP"],
    dnoName: "Scottish and Southern Electricity Networks (SSEN)",
    dnoNote:
      "Southampton, Portsmouth, Bournemouth, and Hampshire/Dorset are served by SSEN (Southern Electric Power Distribution).",
    h1: "EV Charger Installers in Southampton",
    metaTitle:
      "EV Charger Installers in Southampton | Hampshire & Solent EV Directory",
    metaDescription:
      "Compare local EV charger installation companies in Southampton, Portsmouth, and Bournemouth. Find verified NICEIC and NAPIT EV installers.",
    intro:
      "Serving homeowners, landlords, and port-corridor businesses across Hampshire and Dorset, compare qualified electrical contractors covering SO, PO, BH, and SP postcodes.",
    localConsiderations: [
      "SSEN operates the electricity distribution network across Southampton, Portsmouth, Winchester, and Bournemouth.",
      "Coastal humidity and salt exposure along the Solent make corrosion-resistant fixings and high IP-rated chargers advisable.",
      "Detached garages and long rear driveways common in Hampshire suburbs often require underground or clipped SWA cabling.",
    ],
    customerGuidance: [
      "Request an itemised quote showing included cable length, SSEN DNO submission, and Part P certification.",
      "Compare tethered versus untethered models depending on whether your driveway is open to the street.",
    ],
    nearbyCitySlugs: ["reading", "brighton", "exeter"],
    faqs: [
      {
        question: "Which DNO covers Southampton and Portsmouth for EV chargers?",
        answer:
          "Scottish and Southern Electricity Networks (SSEN) is the DNO for Southampton, Portsmouth, and Bournemouth.",
      },
    ],
    minInstallersForIndex: 2,
    lastReviewedAt: "2026-12-15",
  },
  {
    slug: "norwich",
    name: "Norwich",
    region: "East of England",
    country: "England",
    postcodeAreas: ["NR", "IP", "CO"],
    dnoName: "UK Power Networks",
    dnoNote:
      "Norwich, Norfolk, Suffolk, and North Essex are served by UK Power Networks (Eastern Power Networks).",
    h1: "EV Charger Installers in Norwich",
    metaTitle: "EV Charger Installers in Norwich | Norfolk & Suffolk EV Directory",
    metaDescription:
      "Find qualified EV charger installers in Norwich, Ipswich, and Colchester. Compare home, rural, solar PV, and commercial EV charging specialists.",
    intro:
      "Across Norfolk and Suffolk—from city terraces in Norwich to rural homes with solar arrays and outbuildings—reliable local installation requires proper earthing checks and UK Power Networks notification. Compare contractors covering NR, IP, and CO postcodes.",
    localConsiderations: [
      "UK Power Networks covers Norfolk, Suffolk, and North Essex for ENA EV notifications and supply upgrades.",
      "Rural properties in Norfolk and Suffolk frequently have TT earthing systems or overhead supplies—experienced installers verify earth impedance and PEN fault protection carefully.",
      "High sunshine hours in East Anglia make solar-integrated EV chargers a strong fit for detached rural homes.",
    ],
    customerGuidance: [
      "Tell your installer if your property uses an overhead supply or outbuilding sub-main so they can inspect earthing compliance.",
      "Confirm NICEIC, NAPIT, or ECA certification and UK Power Networks paperwork are included.",
    ],
    nearbyCitySlugs: ["cambridge", "london", "nottingham"],
    faqs: [
      {
        question: "Who is the DNO for EV charger installations in Norwich?",
        answer:
          "UK Power Networks is the Distribution Network Operator for Norwich, Norfolk, and Suffolk.",
      },
    ],
    minInstallersForIndex: 2,
    lastReviewedAt: "2026-12-15",
  },
  {
    slug: "exeter",
    name: "Exeter",
    region: "South West",
    country: "England",
    postcodeAreas: ["EX", "TA", "TQ"],
    dnoName: "National Grid Electricity Distribution (NGED)",
    dnoNote:
      "Exeter, Devon, Torbay, and Somerset are served by National Grid Electricity Distribution (South West licence area).",
    h1: "EV Charger Installers in Exeter",
    metaTitle: "EV Charger Installers in Exeter | Devon & Somerset EV Directory",
    metaDescription:
      "Compare local EV charger installation companies in Exeter, Torquay, and Taunton. Find verified residential, solar, and hospitality EV installers.",
    intro:
      "From modern commuter developments around Exeter to rural Devon cottages and South West hospitality venues, compare qualified EV charger installers covering EX, TA, and TQ postcodes.",
    localConsiderations: [
      "National Grid Electricity Distribution (NGED) manages the South West electricity network for ENA EV notifications and rural supply capacity checks.",
      "Holiday lets, B&Bs, and hospitality sites across Devon often require load-managed guest chargers with contactless or app billing.",
      "Rural properties with TT earthing or detached barns benefit from installers experienced in armoured trench runs and sub-board compliance.",
    ],
    customerGuidance: [
      "Ask installers to confirm NGED notification, BS 7671 compliance, and weatherproofing for exposed South West sites.",
      "If pairing with solar PV or a heat pump, ensure dynamic load management is included to protect your main fuse.",
    ],
    nearbyCitySlugs: ["plymouth", "bristol", "southampton"],
    faqs: [
      {
        question: "Which DNO covers Exeter and Devon for EV chargers?",
        answer:
          "National Grid Electricity Distribution (NGED) is the Distribution Network Operator for Exeter, Devon, and Somerset.",
      },
    ],
    minInstallersForIndex: 2,
    lastReviewedAt: "2026-12-15",
  },
  {
    slug: "plymouth",
    name: "Plymouth",
    region: "South West",
    country: "England",
    postcodeAreas: ["PL", "TR"],
    dnoName: "National Grid Electricity Distribution (NGED)",
    dnoNote:
      "Plymouth, West Devon, and Cornwall are served by National Grid Electricity Distribution (South West licence area).",
    h1: "EV Charger Installers in Plymouth",
    metaTitle: "EV Charger Installers in Plymouth | Devon & Cornwall EV Directory",
    metaDescription:
      "Find vetted EV charger installers in Plymouth and Cornwall (PL & TR postcodes). Compare home, coastal, solar, and commercial EV specialists.",
    intro:
      "Serving Plymouth, West Devon, and Cornwall across PL and TR postcodes, local qualified electricians handle residential driveways, solar PV integration, and tourist accommodation charging.",
    localConsiderations: [
      "National Grid Electricity Distribution (NGED) operates the grid across Plymouth and Cornwall and processes ENA EV connection notifications.",
      "Coastal wind and salt spray in Plymouth and Cornwall require high IP-rated units and marine-grade external fixings.",
      "Rural Cornish properties frequently combine solar PV, battery storage, and TT earthing arrangements that benefit from an on-site electrical survey.",
    ],
    customerGuidance: [
      "Confirm your quote includes NGED DNO notification, Part P compliance, and an Electrical Installation Certificate (EIC).",
      "For holiday accommodation, ask about OCPP commercial software or RFID access control.",
    ],
    nearbyCitySlugs: ["exeter", "bristol", "cardiff"],
    faqs: [
      {
        question: "Who is the DNO for EV chargers in Plymouth and Cornwall?",
        answer:
          "National Grid Electricity Distribution (NGED) covers Plymouth, Devon, and Cornwall.",
      },
    ],
    minInstallersForIndex: 2,
    lastReviewedAt: "2026-12-15",
  },
  {
    slug: "swansea",
    name: "Swansea",
    region: "South West Wales",
    country: "Wales",
    postcodeAreas: ["SA", "LD"],
    dnoName: "National Grid Electricity Distribution (NGED)",
    dnoNote:
      "Swansea, Neath Port Talbot, Carmarthenshire, Pembrokeshire, and Powys are covered by National Grid Electricity Distribution (South Wales).",
    h1: "EV Charger Installers in Swansea",
    metaTitle: "EV Charger Installers in Swansea | South West Wales EV Directory",
    metaDescription:
      "Compare local EV charger installation companies in Swansea, Llanelli, and West Wales. Find verified NICEIC, NAPIT, and OZEV-authorised installers.",
    intro:
      "From coastal homes across Mumbles and Gower to commercial sites along the M4 corridor and rural West Wales properties, compare vetted EV charger installers serving SA and LD postcodes.",
    localConsiderations: [
      "National Grid Electricity Distribution (NGED) manages domestic and commercial EV notifications across South and West Wales.",
      "Coastal exposure around Swansea Bay, Gower, and Pembrokeshire calls for IP65+ weatherproof chargers and stainless exterior fixings.",
      "Older valley and rural properties may have 60A cutouts or TT earthing requiring load management or dedicated earthing checks.",
    ],
    customerGuidance: [
      "Ensure Part P notification, BS 7671 EIC certification, and NGED DNO paperwork are included in your written quote.",
      "Check OZEV grant eligibility if you are a flat owner, renter, or commercial employer.",
    ],
    nearbyCitySlugs: ["cardiff", "bristol", "plymouth"],
    faqs: [
      {
        question: "Which DNO covers EV charger installations in Swansea?",
        answer:
          "National Grid Electricity Distribution (NGED) is the Distribution Network Operator for Swansea and South West Wales.",
      },
    ],
    minInstallersForIndex: 2,
    lastReviewedAt: "2026-12-15",
  },
  {
    slug: "aberdeen",
    name: "Aberdeen",
    region: "Scotland",
    country: "Scotland",
    postcodeAreas: ["AB", "DD", "IV", "PH"],
    dnoName: "Scottish and Southern Electricity Networks (SSEN)",
    dnoNote:
      "Aberdeen, Aberdeenshire, Dundee, Perth, and the Highlands are served by SSEN (Scottish Hydro Electric Power Distribution).",
    h1: "EV Charger Installers in Aberdeen",
    metaTitle:
      "EV Charger Installers in Aberdeen | North Scotland EV Charger Directory",
    metaDescription:
      "Find qualified EV charger installers in Aberdeen, Dundee, Inverness, and North Scotland. Compare SELECT and NICEIC registered contractors.",
    intro:
      "Covering Aberdeen, Aberdeenshire, Dundee, Perth, and the Highlands across AB, DD, IV, and PH postcodes, compare SELECT and NICEIC electrical contractors experienced with SSEN North notifications and North Sea coastal conditions.",
    localConsiderations: [
      "SSEN (Scottish Hydro Electric Power Distribution) is the DNO for North Scotland—distinct from SP Energy Networks in Edinburgh and Glasgow.",
      "Granite-built homes in Aberdeen require heavy-duty masonry fixings and tidy surface cable containment, while exposed coastal sites benefit from IP65+ enclosures.",
      "Look for SELECT or NICEIC registered Scottish electricians who issue full BS 7671 certification.",
    ],
    customerGuidance: [
      "Confirm SSEN DNO notification and built-in PEN fault protection are included in your quote.",
      "For rural properties in Aberdeenshire or the Highlands, ask about single-phase versus three-phase capacity and dynamic load management alongside heat pumps.",
    ],
    nearbyCitySlugs: ["edinburgh", "glasgow", "newcastle"],
    faqs: [
      {
        question: "Who is the DNO for EV charger installations in Aberdeen?",
        answer:
          "Scottish and Southern Electricity Networks (SSEN) operates the electricity distribution network across Aberdeen, Aberdeenshire, Dundee, Perth, and the Highlands.",
      },
    ],
    minInstallersForIndex: 2,
    lastReviewedAt: "2026-12-15",
  },
];
