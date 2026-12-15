import type { GuideArticle } from "@/types/guide";

export const EXTRA_EDITORIAL_GUIDES: GuideArticle[] = [
  {
    slug: "ohme-vs-hypervolt-vs-zappi-uk-comparison",
    title: "Ohme vs Hypervolt vs myenergi zappi: Best UK Home EV Charger (2026)",
    excerpt:
      "Side-by-side UK comparison of Ohme Home Pro, Hypervolt Home 3 Pro, and myenergi zappi—covering Octopus Intelligent Go, solar diversion, 4G vs Wi-Fi, and fitted cost.",
    category: "Home charging",
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-15",
    readingTimeMinutes: 7,
    authorName: "EVInstallConnect Editorial Team",
    authorRole: "UK EV Charging Guidance",
    directAnswer:
      "For most UK drivers on dynamic smart tariffs like Octopus Intelligent Go or OVO Charge Anytime, the Ohme Home Pro and Hypervolt Home 3 Pro are the easiest plug-and-play choices. If you have rooftop solar PV or home batteries, the myenergi zappi remains the benchmark for native surplus solar diversion.",
    keyTakeaways: [
      "Ohme Home Pro includes a built-in multi-network 4G SIM, avoiding driveway Wi-Fi dropouts.",
      "Hypervolt Home 3 Pro offers native Octopus Intelligent Go and OVO Charge Anytime integration with sleek British-built hardware.",
      "myenergi zappi excels when diverting surplus solar PV (from 1.4kW) without draining a home battery.",
      "All three units include built-in open-PEN fault protection under BS 7671 Section 722, avoiding external earth rods.",
    ],
    keywords: [
      "Ohme Home Pro vs Hypervolt Home 3 Pro",
      "myenergi zappi vs Ohme UK",
      "best home EV charger UK 2026",
      "Octopus Intelligent Go compatible EV chargers",
      "solar EV charger comparison UK",
    ],
    sections: [
      {
        id: "who-should-pick-ohme",
        heading: "Ohme Home Pro & ePod: Best for effortless smart-tariff automation",
        paragraphs: [
          "Ohme has become one of the highest-selling home EV chargers in the United Kingdom largely because of its built-in 3G/4G SIM card and tight integration with dynamic UK electricity tariffs. Because it does not rely on home Wi-Fi reaching your driveway, smart charging schedules rarely fail due to weak router signal.",
          "The Ohme Home Pro (tethered 5m or 8m) includes a crisp LCD screen on the unit itself, while the Ohme ePod offers an untethered universal Type 2 socket for a cleaner frontage. Both work directly with Octopus Intelligent Go and OVO Charge Anytime and automatically shift charging into the cheapest half-hourly slots.",
        ],
      },
      {
        id: "who-should-pick-hypervolt",
        heading: "Hypervolt Home 3 Pro: Best all-rounder for design, Wi-Fi/Ethernet & tariffs",
        paragraphs: [
          "Manufactured in the UK, the Hypervolt Home 3 Pro combines a clean architectural enclosure (Space Grey, Ultra White, or Ultra Black) with direct API support for Octopus Intelligent Go and OVO Charge Anytime. Unlike many rivals, it supports hardwired Ethernet alongside Wi-Fi—ideal for installers running Cat5e/Cat6 alongside the power cable.",
          "Hypervolt also includes solar charging modes via a CT clamp, Alexa integration, and a standard 3-year warranty (extendable to 5 years). For homeowners wanting both dynamic tariff support and basic solar tracking in a single neat tethered unit, it is a top contender.",
        ],
      },
      {
        id: "who-should-pick-zappi",
        heading: "myenergi zappi: Best for UK homes with solar PV & home batteries",
        paragraphs: [
          "Built in Lincolnshire, the myenergi zappi has long set the UK standard for solar EV charging. Using CT clamps (wired or wireless via a myenergi Harvi), zappi monitors real-time grid export and smoothly modulates EV charge rate from 1.4kW (6A) upwards in Eco and Eco+ modes.",
          "If you also run a home battery inverter (such as GivEnergy, Sunsynk, Tesla Powerwall, or Fox ESS), a qualified installer can configure zappi's CT clamps and export margin so your car only consumes genuine surplus solar instead of emptying your house battery.",
        ],
      },
    ],
    comparisonTable: {
      caption: "2026 UK Home EV Charger Comparison: Ohme vs Hypervolt vs myenergi zappi",
      headers: ["Feature", "Ohme Home Pro", "Hypervolt Home 3 Pro", "myenergi zappi (2.1)"],
      rows: [
        ["Typical UK fitted price", "£900 – £1,100", "£995 – £1,195", "£1,050 – £1,300"],
        ["Cable options", "Tethered 5m/8m (ePod untethered)", "Tethered 5m / 7.5m / 10m", "Tethered 6.5m or Untethered"],
        ["Octopus Intelligent Go", "Yes (native)", "Yes (native)", "Yes (native)"],
        ["OVO Charge Anytime", "Yes (native)", "Yes (native)", "Via vehicle API only"],
        ["Surplus solar diversion", "Basic (CT clamp)", "Good (CT clamp)", "Best-in-class (Eco / Eco+ / Harvi)"],
        ["Connectivity", "Built-in 4G SIM", "Wi-Fi + Ethernet", "Wi-Fi + Ethernet + vHub"],
        ["Open-PEN protection", "Built-in (no earth rod)", "Built-in (no earth rod)", "Built-in (no earth rod)"],
      ],
    },
    faqs: [
      {
        question: "Which UK home EV charger works best with Octopus Intelligent Go?",
        answer:
          "Ohme Home Pro, Ohme ePod, Hypervolt Home 3 Pro, and myenergi zappi all offer direct charger-to-Octopus Intelligent Go integration, allowing Octopus to schedule cheap 7p/kWh overnight and daytime bonus slots regardless of your car brand.",
      },
      {
        question: "Do I need an earth rod for Ohme, Hypervolt, or zappi?",
        answer:
          "No. All three chargers include built-in open-PEN fault detection compliant with BS 7671 Section 722, removing the need to drive an external earth rod on standard UK PME (TN-C-S) supplies.",
      },
      {
        question: "Which charger is best if my Wi-Fi does not reach the driveway?",
        answer:
          "Ohme Home Pro and Ohme ePod include a built-in multi-network 4G SIM card at no extra upfront hardware cost, making them the easiest choice for weak Wi-Fi driveways. Alternatively, Hypervolt and zappi support hardwired Ethernet.",
      },
    ],
    sources: [
      {
        title: "Electric Vehicles (Smart Charge Points) Regulations 2021",
        organization: "GOV.UK / OPSS",
        url: "https://www.gov.uk/guidance/regulations-electric-vehicle-smart-charge-points",
      },
      {
        title: "Home EV charging guidance",
        organization: "Energy Saving Trust",
        url: "https://energysavingtrust.org.uk/advice/charging-electric-vehicles/",
      },
    ],
  },
  {
    slug: "best-uk-ev-smart-tariffs-home-charging-guide",
    title: "UK EV Smart Tariffs Explained: How Home Charging Cuts Running Costs by 70%",
    excerpt:
      "Compare UK off-peak EV electricity tariffs (7p–9p/kWh) against standard variable rates and public rapid chargers, plus how to pair your smart charger for maximum savings.",
    category: "Home charging",
    publishedAt: "2026-12-03",
    updatedAt: "2026-12-15",
    readingTimeMinutes: 6,
    authorName: "EVInstallConnect Editorial Team",
    authorRole: "UK EV Charging Guidance",
    directAnswer:
      "Charging an EV on a UK smart off-peak tariff (typically 7p to 9p per kWh) costs roughly 2p to 3p per mile—saving £600 to £900+ per year compared with a standard variable tariff and up to 80% less than public rapid DC charging.",
    keyTakeaways: [
      "A 60kWh battery charge costs ~£4.20 on a 7p/kWh EV tariff vs ~£15+ on a standard price-cap tariff or ~£45+ on public rapid DC chargers.",
      "Dynamic tariffs (such as Octopus Intelligent Go and OVO Charge Anytime) require either a compatible smart wallbox or compatible vehicle API.",
      "You must have a working SMETS2 (or upgraded SMETS1) smart meter sending half-hourly readings to unlock UK EV tariffs.",
    ],
    keywords: [
      "best EV electricity tariff UK",
      "home EV charging cost per mile UK",
      "Octopus Intelligent Go vs OVO Charge Anytime",
      "smart meter for EV charger UK",
    ],
    sections: [
      {
        id: "why-tariffs-matter",
        heading: "Why your electricity tariff matters more than your charger hardware",
        paragraphs: [
          "A typical UK driver covering 9,000 miles a year uses roughly 2,600 kWh of electricity (assuming 3.5 miles/kWh). On a standard UK electricity rate of around 24p–26p/kWh, that equals £625–£675 per year. On a dedicated 7p/kWh off-peak EV tariff, the exact same 9,000 miles costs around £182 per year.",
          "Compared against a 45 mpg petrol car (roughly 14p–16p/mile) or motorway rapid DC chargers (often 75p–85p/kWh, or 22p+/mile), a properly configured home 7kW smart charger typically pays back its entire installation cost within 12 to 24 months.",
        ],
      },
      {
        id: "two-types-of-uk-ev-tariffs",
        heading: "Fixed overnight window vs dynamic smart-scheduled tariffs",
        paragraphs: [
          "UK EV electricity tariffs fall into two categories:",
        ],
        bullets: [
          "Fixed off-peak window tariffs (e.g., 00:30–04:30 or 00:00–05:00): Every kWh used in your whole house during the cheap window—including dishwasher, heat pump, or home battery—is billed at the low rate. Works with any UK-compliant 7kW smart charger.",
          "Dynamic smart tariffs (e.g., Octopus Intelligent Go, OVO Charge Anytime): Your energy supplier controls charging directly via your smart charger (such as Ohme, Hypervolt, or zappi) or car API, granting cheap 7p/kWh slots overnight plus extra daytime slots whenever UK wind/grid generation is abundant.",
        ],
      },
      {
        id: "smart-meter-checklist",
        heading: "Check your smart meter before booking installation",
        paragraphs: [
          "To switch onto an EV tariff, your UK electricity supplier needs half-hourly (HH) consumption data from a functioning SMETS2 smart meter. If you still have an older credit meter or an unresponsive SMETS1 meter, request a free smart meter upgrade from your supplier while arranging your EV charger installation.",
        ],
      },
    ],
    comparisonTable: {
      caption: "Indicative UK EV Charging Cost Comparison (9,000 miles/year @ 3.5 miles/kWh = 2,571 kWh)",
      headers: ["Charging method", "Typical rate (p/kWh)", "Cost per 60kWh charge", "Est. annual cost"],
      rows: [
        ["UK Smart EV Tariff (off-peak)", "7p – 9p", "£4.20 – £5.40", "£180 – £231"],
        ["Standard UK Variable Tariff", "24p – 27p", "£14.40 – £16.20", "£617 – £694"],
        ["Public Slow / Fast AC (7–22kW)", "45p – 60p", "£27.00 – £36.00", "£1,157 – £1,543"],
        ["Public Rapid / Ultra-Rapid DC", "75p – 89p", "£45.00 – £53.40", "£1,928 – £2,288"],
      ],
    },
    faqs: [
      {
        question: "How much does it cost to charge an EV at home in the UK in 2026?",
        answer:
          "On a 7p/kWh UK EV smart tariff, a full 0–100% charge on a 60kWh battery costs approximately £4.20 (around 2p per mile). On a standard variable electricity tariff around 25p/kWh, the same charge costs roughly £15.",
      },
      {
        question: "Can I use an EV tariff without a smart meter?",
        answer:
          "No. UK energy suppliers require half-hourly readings from a communicating smart meter (typically SMETS2) to bill overnight or dynamically scheduled charging at the reduced off-peak rate.",
      },
      {
        question: "Does a 7kW home charger fill my car inside a 6-hour overnight window?",
        answer:
          "Yes for almost all daily driving. A 7kW charger adds roughly 42kWh (about 140–170 miles of real-world range) in a single 6-hour off-peak window.",
      },
    ],
    sources: [
      {
        title: "Ofgem Energy Price Cap & Smart Meter Guidance",
        organization: "Ofgem",
        url: "https://www.ofgem.gov.uk/",
      },
      {
        title: "Electric vehicle charging at home",
        organization: "Energy Saving Trust",
        url: "https://energysavingtrust.org.uk/advice/charging-electric-vehicles/",
      },
    ],
  },
  {
    slug: "uk-dno-ev-charger-notification-looped-supply-guide",
    title: "UK DNO EV Charger Notification, Main Fuse Upgrades & Looped Supplies",
    excerpt:
      "How UK Distribution Network Operators (DNOs) handle EV charger notifications, 60A vs 100A main fuses, CT clamp load management, and free looped supply unlooping.",
    category: "Electrical requirements",
    publishedAt: "2026-12-05",
    updatedAt: "2026-12-15",
    readingTimeMinutes: 7,
    authorName: "EVInstallConnect Editorial Team",
    authorRole: "UK EV Charging Guidance",
    directAnswer:
      "Every UK EV charger installation must be notified to your regional Distribution Network Operator (DNO) by your electrician under the ENA EV connection process. Properties with an 80A–100A unlooped supply usually proceed immediately ('connect and notify'), while 60A fuses or shared looped supplies may require load curtailment or a free DNO upgrade.",
    keyTakeaways: [
      "Your installer—not you—submits the ENA EV notification form to your regional DNO.",
      "Most 80A or 100A single-phase UK homes qualify for immediate installation with post-install notification within 28 days.",
      "If you have a 60A main fuse, dynamic CT clamp load management often lets you install immediately without waiting for a fuse upgrade.",
      "Shared looped supplies (common in 1930s–1970s semi-detached and terraced UK homes) are usually unlooped free of charge by the DNO.",
    ],
    keywords: [
      "DNO notification EV charger UK",
      "looped supply EV charger unlooping",
      "60A main fuse EV charger UK",
      "UK Power Networks EV charger application",
      "ENA EV connection form",
    ],
    sections: [
      {
        id: "who-is-your-uk-dno",
        heading: "Which Distribution Network Operator (DNO) covers your UK home?",
        paragraphs: [
          "Your DNO owns and maintains the underground cables, overhead lines, and main cutout fuse entering your home—separate from the electricity supplier you pay your bills to. Great Britain is served by six regional DNO groups, and Northern Ireland is operated by NIE Networks.",
          "You can look up your exact regional DNO and local EV installers directly on our 25 UK city hub pages.",
        ],
      },
      {
        id: "connect-and-notify-vs-apply-first",
        heading: "Connect & Notify vs Apply Before Installation",
        paragraphs: [
          "Under the Energy Networks Association (ENA) Low Carbon Technologies process, your electrician calculates your property's maximum electrical demand (including electric showers, induction hobs, and heat pumps) before fitting a 32A (7.4kW) charger:",
        ],
        bullets: [
          "Connect & Notify (fast track): If your property has an unlooped 80A or 100A cutout fuse and total demand stays within safe limits (often aided by a CT clamp), the installer fits the charger immediately and notifies the DNO within 28 days.",
          "Apply to Connect (pre-approval): Required if you have a shared looped supply, a degraded cutout, or total demand exceeds the service fuse rating without curtailment. DNOs typically respond within 10 working days.",
        ],
      },
      {
        id: "main-fuse-and-looped-supply",
        heading: "60A main fuses and looped supplies explained",
        paragraphs: [
          "Many older UK semi-detached and terraced houses have a 'looped supply', where a single incoming cable from the street feeds your meter cutout and loops through the party wall to your neighbour's house. Installing a 7kW EV charger on a looped supply can overload the shared cable.",
          "Fortunately, UK DNOs routinely upgrade 60A fuses to 80A/100A and unloop domestic supplies free of charge when requested for an EV charger, though scheduling excavation work can take 4 to 12 weeks depending on region.",
        ],
      },
    ],
    comparisonTable: {
      caption: "UK Distribution Network Operators (DNOs) by Region",
      headers: ["DNO Operator", "Primary UK Regions Covered", "Major EVInstallConnect City Hubs"],
      rows: [
        ["UK Power Networks (UKPN)", "London, South East, East of England", "London, Brighton, Cambridge, Norwich"],
        ["Electricity North West (ENWL)", "North West England", "Manchester, Preston, Cumbria"],
        ["SP Energy Networks (SPEN)", "Central/Southern Scotland, Merseyside, North Wales", "Edinburgh, Glasgow, Liverpool"],
        ["Northern Powergrid (NPg)", "North East England & Yorkshire", "Leeds, Sheffield, Newcastle upon Tyne"],
        ["National Grid Electricity Distribution", "Midlands, South West England, South Wales", "Birmingham, Bristol, Cardiff, Coventry, Exeter, Leicester, Nottingham, Plymouth, Swansea"],
        ["Scottish & Southern Electricity Networks (SSEN)", "Central Southern England & North Scotland", "Reading, Oxford, Southampton, Aberdeen"],
        ["NIE Networks", "Northern Ireland", "Belfast"],
      ],
    },
    howToSteps: [
      {
        name: "Photograph your electricity meter and main cutout fuse",
        text: "Take a clear photo of your meter cupboard, consumer unit, and the main service fuse (usually marked 60A, 80A, or 100A) to share during your installer's remote survey.",
      },
      {
        name: "Confirm whether your supply is looped",
        text: "Your electrician checks whether two heavy incoming supply cables enter the bottom of your cutout (a classic sign of a looped supply shared with a neighbour).",
      },
      {
        name: "Installer submits the ENA DNO form",
        text: "For standard 80A–100A supplies, the installer fits the charger with CT clamp load management and notifies the DNO. For looped or undersized supplies, they submit a pre-approval/upgrade request.",
      },
      {
        name: "Complete installation and receive certification",
        text: "Once approved (or immediately on Connect & Notify), the electrician fits, tests, and issues your BS 7671 Electrical Installation Certificate (EIC) and Part P compliance record.",
      },
    ],
    faqs: [
      {
        question: "Do I have to contact my DNO myself before installing an EV charger?",
        answer:
          "No. A qualified UK EV charger installer handles the entire ENA DNO notification or upgrade application on your behalf as part of the installation.",
      },
      {
        question: "How much does a UK DNO fuse upgrade or unlooping cost?",
        answer:
          "For standard domestic single-phase properties installing a home EV charger, UK DNOs typically carry out main fuse upgrades (60A to 80A/100A) and domestic unlooping free of charge, provided the existing supply cable can safely support it.",
      },
      {
        question: "Can I install a 7kW EV charger on a 60A main fuse?",
        answer:
          "Often yes, if your installer fits a smart charger with dynamic CT clamp load curtailment that automatically reduces car charging speed whenever your cooker, shower, or kettle draws high load—keeping total home demand safely below 60A.",
      },
    ],
    sources: [
      {
        title: "Connecting Low Carbon Technologies (EV & Heat Pumps)",
        organization: "Energy Networks Association (ENA)",
        url: "https://www.energynetworks.org/customers/find-my-network-operator",
      },
      {
        title: "BS 7671 Requirements for Electrical Installations (Section 722)",
        organization: "Institution of Engineering and Technology (IET)",
        url: "https://electrical.theiet.org/",
      },
    ],
  },
  {
    slug: "ev-charger-installation-terraced-house-flats-uk",
    title: "Installing an EV Charger at a Terraced House, Rental, or Flat in the UK",
    excerpt:
      "Practical UK guide to EV charging without a driveway: cross-pavement cable channels, OZEV £350 renters & flat-owners grants, landlord permissions, and leasehold tips.",
    category: "Regulations and grants",
    publishedAt: "2026-12-07",
    updatedAt: "2026-12-15",
    readingTimeMinutes: 6,
    authorName: "EVInstallConnect Editorial Team",
    authorRole: "UK EV Charging Guidance",
    directAnswer:
      "UK renters, flat owners, and terraced-house residents can still install home EV chargers—and eligible applicants can claim up to £350 (75% off) via OZEV grants. Terraced homes without off-street parking require local council approval for an approved cross-pavement cable channel before installation.",
    keyTakeaways: [
      "Renters and flat owners with dedicated off-street parking can claim up to £350 (75% of cost) via the OZEV EV Chargepoint Grant.",
      "Households with on-street parking can claim up to £350 via the OZEV On-Street Grant once their local council approves a cross-pavement cable gully.",
      "Trailing a loose charging cable or rubber mat across a public pavement without council authorisation breaches Highways Act 1980 rules in most UK boroughs.",
      "Residential landlords can claim up to £350 per socket (up to 200 residential grants/year) plus EV infrastructure grants for multi-bay flats.",
    ],
    keywords: [
      "EV charger terraced house UK",
      "cross pavement EV charging gully UK",
      "OZEV grant for renters and flat owners 2026",
      "installing EV charger in leasehold flat UK",
    ],
    sections: [
      {
        id: "cross-pavement-channels",
        heading: "Terraced houses & on-street parking: cross-pavement channels",
        paragraphs: [
          "Running a loose charging cable—or even a loose rubber cable protector—across a public footpath creates a trip hazard and is prohibited by most UK local highway authorities under the Highways Act 1980.",
          "However, a growing number of UK councils now offer approved flush-fitted cross-pavement cable channels (such as Kerbo Charge, Gul-e, or Charge Gully). Once your council approves and installs the recessed pavement slot, an OZEV-authorised electrician fits a wall-mounted untethered charger on your property wall, and eligible households can claim up to £350 towards the charger installation.",
        ],
      },
      {
        id: "flats-and-leasehold",
        heading: "Leasehold flats and shared residential car parks",
        paragraphs: [
          "If you own or rent a flat with a dedicated off-street parking bay, you will need written consent from your landlord, freeholder, or managing agent. Your installer will survey whether a dedicated sub-main can run from your flat's individual meter or whether a landlord supply with smart pay-as-you-go OCPP billing is more practical.",
          "Because OZEV requires the installer to submit the grant claim, always choose an OZEV-authorised electrical contractor who has experience with multi-occupancy fire-stopping and SWA armoured cable routes.",
        ],
      },
      {
        id: "uk-ozev-grant-summary",
        heading: "Current UK OZEV grants for renters, flats, and landlords",
        paragraphs: [
          "While the legacy grant for freehold houses with driveways closed in 2022, UK Government OZEV funding remains open for four key residential groups:",
        ],
        bullets: [
          "Renters & flat owners with dedicated off-street parking: 75% off installation cost up to £350.",
          "Households with on-street parking + approved cross-pavement solution: 75% off up to £350.",
          "Residential landlords: up to £350 per socket (up to 200 residential properties per financial year).",
          "Landlord EV Infrastructure Grant: up to £30,000 per building (75% of works) for wiring & future-proof bays in blocks of flats.",
        ],
      },
    ],
    comparisonTable: {
      caption: "UK Residential OZEV Grant Eligibility Overview (Verify latest rules on GOV.UK)",
      headers: ["Applicant type", "Max OZEV grant", "Key prerequisite"],
      rows: [
        ["Flat owner or renter (off-street bay)", "Up to £350 (75%)", "Written landlord/freeholder consent + OZEV installer"],
        ["On-street terraced household", "Up to £350 (75%)", "Local council permission for cross-pavement channel"],
        ["Residential landlord (per socket)", "Up to £350 / socket", "Rented residential property with dedicated parking"],
        ["Residential block infrastructure", "Up to £30,000 / site", "Min 5 parking spaces (at least 1 active socket)"],
      ],
    },
    faqs: [
      {
        question: "Is it illegal to run an EV charging cable across a UK pavement?",
        answer:
          "Under Section 162 of the Highways Act 1980, placing a cable across a public highway or pavement without local authority consent is generally an offence and creates personal liability if a pedestrian trips. Always apply for your council's approved cross-pavement channel scheme first.",
      },
      {
        question: "Can my landlord refuse an EV charger installation?",
        answer:
          "Yes, you must obtain written permission before drilling external walls or altering electrical circuits. Sharing details of the OZEV Residential Landlord Grant (up to £350 per socket) often helps secure approval.",
      },
      {
        question: "Who applies for the £350 OZEV grant—me or the installer?",
        answer:
          "Your OZEV-authorised installer submits the grant claim on your behalf and deducts up to £350 directly from your installation invoice.",
      },
    ],
    sources: [
      {
        title: "EV chargepoint grant for renters and flat owners",
        organization: "GOV.UK / OZEV",
        url: "https://www.gov.uk/electric-vehicle-chargepoint-grant-household",
      },
      {
        title: "EV chargepoint grant for households with on-street parking",
        organization: "GOV.UK / OZEV",
        url: "https://www.find-government-grants.service.gov.uk/grants/electric-vehicle-chargepoint-grant-for-households-with-on-street-parking-1",
      },
    ],
  },
  {
    slug: "workplace-ev-charging-scheme-uk-business-guide",
    title: "Workplace EV Charging UK: WCS Grants, 22kW Three-Phase & Fleet Guide",
    excerpt:
      "How UK businesses, SMEs, and charities can claim up to £14,000 via the Workplace Charging Scheme (WCS), choose 7kW vs 22kW commercial units, and handle OCPP billing.",
    category: "Commercial charging",
    publishedAt: "2026-12-09",
    updatedAt: "2026-12-15",
    readingTimeMinutes: 7,
    authorName: "EVInstallConnect Editorial Team",
    authorRole: "UK EV Charging Guidance",
    directAnswer:
      "Eligible UK businesses, charities, and public-sector organisations can claim £350 per EV charging socket for up to 40 sockets (£14,000 maximum) through the OZEV Workplace Charging Scheme (WCS), while SMEs with under 250 staff can also claim up to £15,000 via the EV Infrastructure Grant for Staff and Fleets.",
    keyTakeaways: [
      "WCS covers 75% of purchase & installation costs up to £350 per socket across up to 40 sockets (£14,000 total per applicant).",
      "SMEs (<250 employees) can access up to £15,000 per site via the EV Infrastructure Grant for groundwork, cabling, and future bays.",
      "Dynamic load balancing lets workplaces run 6 to 20+ chargers safely off an existing three-phase commercial supply without costly DNO upgrades.",
      "OCPP 1.6J/2.0.1 back-office software allows separate RFID/app pricing for staff, company fleets, and visitors.",
    ],
    keywords: [
      "Workplace Charging Scheme UK 2026",
      "commercial EV charger installer UK",
      "22kW three phase workplace EV charger",
      "EV infrastructure grant for staff and fleets",
    ],
    sections: [
      {
        id: "wcs-and-sme-grants",
        heading: "UK Workplace Charging Scheme (WCS) & SME Infrastructure Grants",
        paragraphs: [
          "The UK Government's Workplace Charging Scheme (WCS) is a voucher-based grant reducing upfront purchase and installation costs by up to 75%, capped at £350 per socket for up to 40 sockets across all sites (a total potential saving of £14,000). State-funded schools and education institutions can access enhanced support under the dedicated education stream.",
          "Separately, small and medium-sized enterprises (fewer than 250 staff) can claim the EV Infrastructure Grant for Staff and Fleets—covering up to 75% of wider electrical infrastructure works (trenching, distribution boards, feeder pillars) up to £15,000 per site across up to 5 sites.",
        ],
      },
      {
        id: "7kw-vs-22kw-commercial",
        heading: "7kW vs 22kW workplace chargers & dynamic load balancing",
        paragraphs: [
          "For staff parked for 7 to 8 hours per workday, 7kW sockets are usually far more cost-effective than 22kW units and allow more bays to share existing electrical capacity. 22kW three-phase chargers shine for rapid fleet turnaround, commercial vans, or visitor bays where vehicles stay for 1 to 3 hours.",
          "Modern commercial hardware (such as Easee, Zaptec Pro, Rolec Quantum/SecuriCharge, and Project EV) supports automated cluster load balancing so total site draw never trips your building's main three-phase breaker.",
        ],
      },
      {
        id: "billing-and-tax",
        heading: "OCPP back-office billing, RFID cards & UK tax treatment",
        paragraphs: [
          "Choosing OCPP-compliant commercial chargepoints avoids vendor lock-in and lets facilities managers set free staff charging, subsidised fleet rates, or public/visitor tariffs via contactless or app payment.",
          "Under HMRC guidance, providing workplace charging facilities for employees' electric cars at or near the workplace is generally exempt from Benefit-in-Kind (BiK) tax when made available to employees generally—confirm exact accounting treatment with your company accountant.",
        ],
      },
    ],
    comparisonTable: {
      caption: "UK Commercial & Workplace EV Grant Comparison (Verify latest rules on GOV.UK)",
      headers: ["Scheme", "Who can apply", "Max funding", "Use case"],
      rows: [
        ["Workplace Charging Scheme (WCS)", "UK businesses, charities, public sector", "£350/socket (max 40 = £14,000)", "Installing active staff & fleet chargepoints"],
        ["EV Infrastructure Grant (Staff & Fleets)", "UK SMEs (<250 employees)", "Up to £15,000/site (max 5 sites)", "Civil works, cabling, distribution & active bays"],
        ["WCS for State-Funded Education", "UK state schools, colleges, academies", "Up to 75% (£2,500/socket cap varies)", "Dedicated school & campus parking bays"],
      ],
    },
    howToSteps: [
      {
        name: "Apply online for your WCS voucher on GOV.UK",
        text: "Complete the short Workplace Charging Scheme application on GOV.UK to receive your voucher code (valid for 180 days).",
      },
      {
        name: "Book a three-phase commercial site survey",
        text: "Invite 2 to 3 OZEV-authorised commercial EV installers to assess your distribution board, spare three-phase capacity, and bay layout.",
      },
      {
        name: "Select OCPP-ready chargers and load balancing",
        text: "Specify dual or single pedestals with dynamic load management and RFID/app access control so you can scale bays later without rewiring.",
      },
      {
        name: "Installer redeems WCS voucher and commissions site",
        text: "Your contractor completes BS 7671 commercial testing, hands over EIC certification and DNO paperwork, and deducts the £350/socket grant from your final invoice.",
      },
    ],
    faqs: [
      {
        question: "How long is a Workplace Charging Scheme (WCS) voucher valid?",
        answer:
          "Once issued by OZEV on GOV.UK, a Workplace Charging Scheme voucher is typically valid for 180 days, within which your OZEV-authorised installer must complete the installation and submit the claim.",
      },
      {
        question: "Can a sole trader or home-based business claim the Workplace Charging Scheme?",
        answer:
          "Commercial premises with dedicated off-street business parking are eligible; residential properties where a business operates from home generally do not qualify unless dedicated commercial criteria on GOV.UK are met.",
      },
      {
        question: "Do workplace EV chargers require three-phase power?",
        answer:
          "Not always. Small workplaces installing 1 to 2 chargers at 7kW can often use a single-phase supply with load management, whereas multi-bay sites (4+ chargers) or 22kW fast units require a three-phase commercial supply.",
      },
    ],
    sources: [
      {
        title: "Workplace Charging Scheme: guidance for applicants",
        organization: "GOV.UK / OZEV",
        url: "https://www.gov.uk/guidance/workplace-charging-scheme-guidance-for-applicants",
      },
      {
        title: "EV Infrastructure Grant for Staff and Fleets",
        organization: "GOV.UK / OZEV",
        url: "https://www.find-government-grants.service.gov.uk/grants/electric-vehicle-infrastructure-grant-for-staff-and-fleets-1",
      },
    ],
  },
  {
    slug: "solar-ev-charging-uk-how-zappi-diversion-works",
    title: "Charging an EV with Solar Panels in the UK: Surplus Diversion & Batteries",
    excerpt:
      "How solar EV charging works in the UK, why the 1.4kW (6A) threshold matters, how CT clamps protect your home battery, and when to export vs charge.",
    category: "Home charging",
    publishedAt: "2026-12-11",
    updatedAt: "2026-12-15",
    readingTimeMinutes: 6,
    authorName: "EVInstallConnect Editorial Team",
    authorRole: "UK EV Charging Guidance",
    directAnswer:
      "A solar-compatible UK EV charger uses a CT clamp on your incoming electricity meter tail to detect surplus solar export above 1.4kW (6A) and automatically diverts free renewable energy into your car—often paired with a 7p/kWh overnight tariff during darker UK winter months.",
    keyTakeaways: [
      "EV charging standards (IEC 61851) require a minimum of 6A (~1.4kW) to start charging; pure solar mode pauses when surplus dips below 1.4kW.",
      "If your UK Smart Export Guarantee (SEG) pays 15p/kWh while your overnight EV tariff costs 7p/kWh, exporting daytime solar and charging at night can be even cheaper!",
      "Proper CT clamp placement is critical if you own a home battery so your EV charger does not accidentally drain your house battery.",
    ],
    keywords: [
      "solar EV charger UK",
      "how does zappi solar diversion work",
      "charging EV with solar panels and home battery UK",
      "CT clamp EV charger solar",
    ],
    sections: [
      {
        id: "how-solar-diversion-works",
        heading: "How surplus solar diversion works (and the 1.4kW minimum)",
        paragraphs: [
          "Solar-ready EV chargers (such as the myenergi zappi, Hypervolt Home 3 Pro, or Andersen Quartz/A3) read real-time power flow using a clip-on Current Transformer (CT) clamp fitted around your live meter tail. Whenever your roof generates more electricity than your home appliances are using, the charger ramps power up dynamically from 1.4kW (6A) to 7.4kW (32A) to absorb the surplus.",
          "In 'Eco' or 'Solar + Grid' mode, if a cloud passes and solar surplus drops below 1.4kW, the charger tops up the difference from the grid so your charging session continues smoothly. In 'Eco+' / 'Solar Only' mode, the charger pauses until surplus solar exceeds 1.4kW again.",
        ],
      },
      {
        id: "solar-plus-home-battery",
        heading: "Preventing your EV charger from draining your home battery",
        paragraphs: [
          "One of the most common UK installation mistakes happens when an electrician wires an EV charger into a home that already has a hybrid solar battery inverter. If both systems monitor the same grid point without proper CT priority or export margin, plugging in your EV causes the house battery to dump its stored charge straight into the car.",
          "An experienced UK solar & EV electrician solves this by either placing the EV charger upstream of the battery inverter's CT clamp (Henley block split) or setting an export margin (e.g., 100W–200W) so the home battery charges first and never discharges into the car.",
        ],
      },
      {
        id: "export-vs-charge-maths",
        heading: "Smart UK tariff maths: divert solar vs export at 15p and charge at 7p",
        paragraphs: [
          "In the UK, many Smart Export Guarantee (SEG) tariffs now pay 15p/kWh for exported solar—more than double the 7p/kWh overnight import rate on tariffs like Octopus Intelligent Go. That means on sunny days, exporting your solar at 15p/kWh and charging your car overnight at 7p/kWh can net you an 8p/kWh profit, while solar diversion remains unbeatable if you are on a low export rate or legacy Feed-in Tariff (deemed 50% export).",
        ],
      },
    ],
    comparisonTable: {
      caption: "Solar EV Charging Modes Explained for UK Homes",
      headers: ["Mode", "Power Source", "Best Used When"],
      rows: [
        ["Solar Only (Eco+)", "100% surplus solar (>1.4kW)", "Deemed Feed-in Tariff (FiT) or low export tariff on sunny days"],
        ["Solar + Grid Mix (Eco)", "Surplus solar + minimal grid top-up", "Changeable UK spring/autumn weather"],
        ["Scheduled Off-Peak + Export", "Export solar at 15p+, charge at 7p overnight", "Modern MCS-certified solar on high SEG + dynamic EV tariff"],
      ],
    },
    faqs: [
      {
        question: "How many solar panels do I need to charge an EV in the UK?",
        answer:
          "Because EV charging needs a minimum of 1.4kW (6A) to run on pure solar, a typical UK 4kW array (around 9–10 modern 420W–440W panels) easily delivers 2kW–3.5kW of surplus power from spring through autumn.",
      },
      {
        question: "Can I add solar EV charging if my solar inverter is in the loft or garage?",
        answer:
          "Yes. Installers can either route a low-voltage CT clamp cable back to your main meter tail or use a wireless CT transmitter (such as the myenergi Harvi) where cable routing is difficult.",
      },
    ],
    sources: [
      {
        title: "Solar panels and EV charging advice",
        organization: "Energy Saving Trust",
        url: "https://energysavingtrust.org.uk/advice/solar-panels/",
      },
      {
        title: "Smart Export Guarantee (SEG) guidance",
        organization: "Ofgem",
        url: "https://www.ofgem.gov.uk/environmental-and-social-schemes/smart-export-guarantee-seg",
      },
    ],
  },
  {
    slug: "7kw-vs-22kw-home-ev-charger-uk-three-phase",
    title: "7kW vs 22kW Home EV Charger in the UK: Do You Need Three-Phase Power?",
    excerpt:
      "Why 95%+ of UK homes use a 7kW single-phase charger, why most EVs cap AC charging at 11kW anyway, and what a UK three-phase DNO upgrade actually costs.",
    category: "Electrical requirements",
    publishedAt: "2026-12-13",
    updatedAt: "2026-12-15",
    readingTimeMinutes: 5,
    authorName: "EVInstallConnect Editorial Team",
    authorRole: "UK EV Charging Guidance",
    directAnswer:
      "Over 95% of UK homes have a single-phase electricity supply that supports a 7kW EV charger—adding 150–200 miles overnight. Upgrading a UK home to three-phase power for a 22kW charger typically costs £3,000 to £10,000+ via your DNO, and most electric cars cap onboard AC charging at 11kW anyway.",
    keyTakeaways: [
      "A 7kW single-phase charger delivers ~25–30 miles of range per hour (~200+ miles in an 8-hour overnight plug-in).",
      "Check your car's onboard AC charger rating before considering 22kW—most Tesla, Kia, Hyundai, VW, MG, and BYD models max out at 11kW AC even on a 22kW wallbox.",
      "Installing a 22kW charger makes sense mainly if your property already has three-phase power or you run two high-mileage EVs / commercial vans.",
    ],
    keywords: [
      "7kW vs 22kW home EV charger UK",
      "three phase EV charger cost UK",
      "do I need three phase for EV charger UK",
      "how fast does a 7kW charger charge an EV",
    ],
    sections: [
      {
        id: "single-phase-vs-three-phase-uk",
        heading: "Single-phase (7kW) vs three-phase (22kW) in UK homes",
        paragraphs: [
          "Standard UK residential properties are connected to a single-phase 230V supply, which safely supports a 32A EV charger delivering 7.4kW (commonly called 7kW). Larger rural properties, modern high-spec builds, farms, and commercial premises sometimes have a three-phase 400V supply capable of 3 × 32A = 22kW.",
          "If your home already has three-phase power, fitting a 22kW charger adds only £200–£450 over a 7kW install. If you do not have three-phase power, requesting a new three-phase cable excavation from your DNO typically costs £3,000 to £10,000+ depending on distance to the street main.",
        ],
      },
      {
        id: "onboard-car-limit",
        heading: "The hidden bottleneck: your EV's onboard AC charger",
        paragraphs: [
          "Home wallboxes supply AC power, which your car's internal onboard charger converts into DC for the battery. Most modern EVs sold in the UK have an 11kW (or 7.4kW) onboard AC charger. That means even if you spend thousands installing a 22kW wallbox, an 11kW-capped EV will only ever draw 11kW—only select models (such as Renault Megane/Scenic E-Tech, Porsche Taycan with 22kW option, or certain BMW/Audi trims) can accept full 22kW AC.",
        ],
      },
    ],
    comparisonTable: {
      caption: "7kW Single-Phase vs 11kW / 22kW Three-Phase UK Home Charging",
      headers: ["Metric", "7kW (Single-Phase)", "11kW (Three-Phase)", "22kW (Three-Phase)"],
      rows: [
        ["UK supply required", "Standard single-phase (95%+ homes)", "Three-phase (400V)", "Three-phase (400V)"],
        ["Typical fitted cost (existing supply)", "£800 – £1,250", "£1,100 – £1,550", "£1,150 – £1,650"],
        ["DNO upgrade if not present", "Usually £0 (fuse check)", "£3,000 – £10,000+", "£3,000 – £10,000+"],
        ["Approx. miles added per hour", "25 – 30 miles/hr", "38 – 44 miles/hr", "75 – 85 miles/hr*"],
        ["Time to add 40kWh (~140 miles)", "~5.5 hours", "~3.6 hours", "~1.8 hours*"],
      ],
    },
    faqs: [
      {
        question: "Is a 7kW EV charger fast enough for everyday UK driving?",
        answer:
          "Yes. The average UK car travels around 20–25 miles per day—less than one hour on a 7kW home charger. Even a 200-mile day trip easily recharges overnight on a standard 7kW single-phase unit.",
      },
      {
        question: "How can I tell if my UK house has three-phase power?",
        answer:
          "Check your main electricity cutout next to the meter: a single-phase home has one main fuse carrier, while a three-phase property has three fuse carriers side by side (marked L1, L2, L3) and a polyphase meter.",
      },
    ],
    sources: [
      {
        title: "Connecting electric vehicle chargers to the electricity network",
        organization: "Energy Networks Association (ENA)",
        url: "https://www.energynetworks.org/",
      },
      {
        title: "Home EV charging speeds and advice",
        organization: "Energy Saving Trust",
        url: "https://energysavingtrust.org.uk/advice/charging-electric-vehicles/",
      },
    ],
  },
];
