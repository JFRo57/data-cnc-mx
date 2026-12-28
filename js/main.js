
function getCurrentLang() {
  return document.documentElement.getAttribute('data-lang') === 'en' ? 'en' : 'es';
}

const PAGE_TITLE_EN = {
  'index.html': 'DATA CNC MX | Industrial CNC Laser Machinery Sales & Support in Mexico',
  'equipos.html': 'CNC & Laser Machinery Catalog | DATA CNC MX',
  'soldadura-laser.html': '4-in-2 & Portable Fiber Laser Welders | DATA CNC MX',
  'corte-laser.html': '5x10 Flatbed Fiber Laser Cutters | DATA CNC MX',
  'compresores.html': 'Rotary Screw Air Compressors with Integrated Dryer | DATA CNC MX',
  'data-flame.html': 'DATA FLAME Line · Powder Coating & Curing Ovens | DATA CNC MX',
  'respaldo-tecnico.html': 'Technical Support & DATA PROTECT Plan | DATA CNC MX',
  'demostracion.html': 'Book Your Live Technical Demo | DATA CNC MX',
  'nosotros.html': 'About Us · DATA CNC MX | DATA CNC MX',
  'contacto.html': 'Contact & Quotes · DATA CNC MX | DATA CNC MX',
  'ficha-soldadora-rl.html': 'Datasheet: 4-in-2 Laser Welder RL | DATA CNC MX',
  'ficha-soldadora-ra.html': 'Datasheet: Portable Air-Cooled Laser Welder RA | DATA CNC MX',
  'ficha-cortadora-4x10.html': 'Datasheet: 5x10 Flatbed Laser Cutter | DATA CNC MX',
  'ficha-compresor-tornillo.html': 'Datasheet: Screw Air Compressor with Dryer | DATA CNC MX',
  'ficha-data-flame.html': 'Datasheet: DATA FLAME Powder Coating, Ovens & Burners | DATA CNC MX'
};

const EN_HOME_I18N = {
  'skip.link': 'Skip to content',
  'nav.equipment': 'Equipment',
  'mega.laser.tag': 'Fiber Optic',
  'mega.weld.title': 'Laser Welders',
  'mega.weld.desc': '4-in-2 RL (Chiller) & Portable RA (Air)',
  'mega.cut.title': 'Flatbed Laser Cutting',
  'mega.cut.desc': '5x10 Table (1500 x 3000 mm / 1.5 to 12 kW)',
  'mega.cnc.tag': 'Control & Power',
  'mega.comp.title': 'Screw Air Compressors',
  'mega.comp.desc': '10 - 50 HP with 24/7 refrigerated dryer',
  'mega.all.title': 'Full Catalog',
  'mega.all.desc': 'Explore all product lines and models',
  'mega.flame.tag': 'Thermal Finishing',
  'mega.paint.title': 'Powder Coating & Ovens',
  'mega.paint.desc': 'Electrostatic booths & 250°C curing ovens',
  'mega.featured.badge': 'CDMX Showroom',
  'mega.featured.title': 'Test equipment live',
  'mega.featured.desc': 'Bring your own materials to Iztapalapa and test welding, cutting, and finishing in real time.',
  'mega.featured.cta': 'Book a demo',
  'nav.support': 'Technical Support',
  'nav.demo': 'Live Demo',
  'nav.about': 'About Us',
  'nav.contact': 'Contact',
  'nav.mobileCta': 'Request Quote',
  'nav.quote': 'Quote',
  'hero.spec.power': 'Power',
  'hero.spec.config': 'Configuration',
  'hero.spec.warrantyLabel': 'Support',
  'hero.spec.warrantyValue': '12-month warranty · Support < 24h',
  'hero.demoCta': 'Book a live demo',
  'hero.g1': '12-month factory warranty',
  'hero.g2': 'Local technical support',
  'hero.g3': 'On-site operator training',
  'hero.tab.0': 'RL Welder',
  'hero.tab.1': '5×10 Cutter',
  'hero.tab.2': 'RA Welder',
  'hero.tab.3': '16 bar Compressor',
  'hero.tab.4': 'DATA Flame',
  'stats.installed': 'MACHINES INSTALLED',
  'stats.uptime': 'OPERATIONAL UPTIME',
  'stats.response': 'SUPPORT RESPONSE TIME',
  'catalog.title': 'One solution for every process.',
  'catalog.filter.all': 'All equipment',
  'catalog.filter.weld': 'Laser welding',
  'catalog.filter.cut': 'Laser cutting',
  'catalog.filter.comp': 'Compressors',
  'catalog.filter.paint': 'Coating & ovens',
  'catalog.filter.protect': 'Data Protect',
  'compare.subtitle': 'Shop-floor performance',
  'compare.title': 'Why fiber laser welding replaces MIG & TIG',
  'compare.desc': 'Less rework, minimal heat distortion, and continuous feed with an automatic wire feeder.',
  'compare.col.metric': 'Metric',
  'compare.col.laser': 'DATA Laser',
  'compare.r1.criterion': 'Travel speed',
  'compare.r1.laser': 'Up to 5× faster',
  'compare.r2.criterion': 'Finish & post-processing',
  'compare.r2.trad': 'Grinding & polishing',
  'compare.r2.laser': 'Clean seam, zero slag',
  'compare.r3.criterion': 'Thermal distortion',
  'compare.r3.trad': 'Large heat-affected zone',
  'compare.r3.laser': 'Minimal distortion',
  'compare.r4.criterion': 'Wire feeding',
  'compare.r4.trad': 'Manual trigger feed',
  'compare.r4.laser': 'Constant automatic feed',
  'compare.lineLink': 'View RL & RA models →',
  'compare.p2.title': 'Real shop-floor testing',
  'compare.p2.desc': 'Evaluate weld seams on your own parts at our Iztapalapa showroom.',
  'compare.cta': 'Request a demo',
  'calc.subtitle': 'Decision tools',
  'calc.title': 'Parameter Calculator: Material, Thickness & Speed',
  'calc.step1': '1. Laser Process',
  'calc.mode.weld': 'Handheld Welding (RL / RA Series)',
  'calc.mode.cut': '5×10 CNC Cutting (Flatbed)',
  'calc.step2': '2. Material',
  'calc.mat.inox': 'Stainless Steel',
  'calc.mat.carbon': 'Carbon Steel',
  'calc.mat.carbonSub': 'A36 / Gauges',
  'calc.mat.alu': 'Aluminum',
  'calc.mat.brass': 'Brass & Copper',
  'calc.mat.brassSub': 'Alloys',
  'calc.step3': '3. Thickness:',
  'calc.res.powerLabel': 'Recommended power',
  'calc.res.gasLabel': 'Assist Gas',
  'calc.res.pressureLabel': 'Working Pressure',
  'calc.cta': 'Quote Machine for this Gauge',
  'calc.disclaimer': 'Reference values based on alloy grade and required finish.',
  'cov.subtitle': 'On-site engineering support',
  'cov.title': 'Nationwide Coverage & Arrival Times in Mexico',
  'cov.desc': 'Our central warehouse and technical lab in Iztapalapa, CDMX supply spare parts and guarantee on-site response with in-house engineers so your production never stops.',
  'cov.tab.vm': 'CDMX & Metro Area',
  'cov.tab.bc': 'Bajío & Central',
  'cov.tab.no': 'North & West',
  'cov.cityLabel': 'Selected city',
  'cov.arrivalLabel': 'On-site plant arrival',
  'cov.remoteLabel': 'Remote diagnostics',
  'cov.engineersLabel': 'Active engineers',
  'cov.warranty.title': '12-month factory warranty',
  'cov.warranty.desc': 'Direct coverage on fiber laser sources, chillers, and CNC controllers with no middlemen.',
  'cov.cta': 'Check Technician Availability',
  'cov.map.title': 'DATA CNC Support Network',
  'cov.map.country': 'Mexico',
  'cov.stock.title': 'Central warehouse · Iztapalapa, CDMX',
  'cov.stock.desc': 'Spare parts & consumables ready for nationwide shipping.',
  'cons.subtitle': 'Permanent stock in CDMX',
  'cons.title': 'Original Consumables & Spare Parts Kit',
  'cons.bannerDesc': 'Copper nozzles, sealed lenses & protective windows, ceramics, laser goggles, Raycus/Max sources, and chillers with immediate nationwide shipping.',
  'cons.cta': 'DATA PROTECT Plan →',
  'partners.label': 'Brands & components:',
  'partners.heads': 'Raytools / WSX Laser Heads',
  'partners.ctrl': 'CypCut CNC Control',
  'qq.aria': 'Quick quote request',
  'qq.subtitle': 'Direct engineering advice',
  'qq.title': 'Get a technical quote for your shop',
  'qq.desc': 'Tell us which machine or thickness you need and we will send datasheets, lead times, and commissioning options in Mexico.',
  'qq.b1': 'No-obligation engineering consultation',
  'qq.b2': 'On-site or video-call testing in CDMX',
  'qq.b3': 'Mexican invoicing & on-site operator training',
  'qq.form.nameLabel': 'Full name *',
  'qq.form.phoneLabel': 'WhatsApp or phone *',
  'qq.form.machineLabel': 'Equipment of interest',
  'qq.opt.rl': '4-in-2 Laser Welder RL',
  'qq.opt.cut': '5×10 Flatbed Laser Cutter',
  'qq.opt.ra': 'Portable Laser Welder RA',
  'qq.opt.comp': 'Screw Compressor 15 kW · 16 bar',
  'qq.opt.flame': 'Powder Coating & Curing Ovens',
  'qq.opt.protect': 'Consumables Kit / DATA PROTECT',
  'qq.form.stateLabel': 'State / City',
  'qq.form.submit': 'Send request via WhatsApp',
  'footer.desc': 'Leaders in import, sales, commissioning, and preventive/corrective maintenance of industrial laser and CNC machinery in Mexico.',
  'footer.cert': 'Official DATA PROTECT Plan: Factory warranty and parts stocked in Mexico.',
  'footer.col1': 'Divisions',
  'footer.col1.l1': 'DATA Laser · 4-in-2 Welders',
  'footer.col1.l2': 'DATA Laser · 5x10 Flatbed Cutting',
  'footer.col1.l3': 'DATA CNC · Screw Compressors',
  'footer.col1.l4': 'DATA Flame · Coating, Ovens & Burners',
  'footer.col1.l5': 'Full Equipment Catalog',
  'footer.col2': 'Support & Demos',
  'footer.col2.l1': 'Book a Live Demo',
  'footer.col2.l2': 'DATA PROTECT Service Plan',
  'footer.col2.l3': 'CDMX Showroom & Workshop',
  'footer.col2.l4': 'Contact & Quotes',
  'footer.col3': 'Support & Showroom',
  'footer.copy': '© 2026 DATA CNC MX. All rights reserved. Industrial laser equipment backed by guaranteed support in Mexico.',
  'footer.b1': 'Home',
  'footer.b2': 'Equipment',
  'footer.b3': 'Technical Support',
  'footer.b4': 'Contact',
  'wa.tooltip': 'Chat on WhatsApp',

  // Shared breadcrumbs, gallery, modals & subpages
  'bc.home': 'Home',
  'bc.equipment': 'Equipment',
  'bc.welding': 'Laser Welding',
  'bc.cutting': 'Laser Cutting',
  'bc.compressors': 'Compressors',
  'bc.flame': 'DATA Flame',
  'bc.support': 'Technical Support',
  'bc.demo': 'Live Demo',
  'bc.about': 'About Us',
  'bc.contact': 'Contact',
  'bc.fichaRl': '4-in-2 Welder RL',
  'bc.fichaRa': 'Portable Welder RA',
  'bc.fichaCut': '5x10 Cutter',
  'bc.fichaComp': 'Screw Compressor',
  'bc.fichaFlame': 'Coating & Ovens',

  'gal.zoomBtn': 'View full size',
  'ficha.specsTitle': 'Official Technical Specifications',
  'ficha.printBtn': 'Download Technical Datasheet (PDF)',
  'ficha.quoteWaBtn': 'Quote via WhatsApp',
  'ficha.demoBtn': 'Book Showroom Demo',
  'ficha.demoBtnShort': 'Book a Demo',
  'ficha.protectTitle': 'DATA PROTECT Plan',

  // equipos.html
  'eq.subtitle': '01 / Official Catalog',
  'eq.title': 'Industrial Machinery & CNC Equipment in Mexico',
  'eq.div1.badge': 'Fiber Optic',
  'eq.div1.title': 'Laser Welders & Cutters',
  'eq.div1.desc': '4-in-2 RL units (water-cooled), portable RA air-cooled welders, and 5x10 flatbed cutting tables.',
  'eq.div2.badge': 'Pneumatic Systems',
  'eq.div2.title': 'Screw Compressors',
  'eq.div2.desc': 'Continuous 10 to 50 HP modules with integrated 16 bar refrigerated dryer for laser cutting.',
  'eq.div3.badge': 'Industrial Finishing',
  'eq.div3.title': 'Powder Coating',
  'eq.div3.desc': 'Cyclone powder recovery booths and continuous curing ovens up to 250°C (gas or electric).',
  'eq.viewDiv': 'View division →',
  'eq.countLoading': 'Loading catalog...',
  'eq.showroom.badge': 'Tailored Demonstration',
  'eq.showroom.title': 'Want to see the machines cutting and welding your parts?',
  'eq.showroom.desc': 'Visit our Showroom in Iztapalapa, CDMX or request an interactive live video session.',
  'eq.showroom.cta1': 'Book a Demo',
  'eq.showroom.cta2': 'WhatsApp Advisor',

  // soldadura-laser.html
  'weld.badge': 'FIBER LASER TECHNOLOGY',
  'weld.title': 'Fiber Optic Laser Welders: Weld, Clean & Cut',
  'weld.desc': 'Replace conventional TIG and MIG processes with high-speed laser welding: deep penetration, minimal heat-affected zone, and clean slag-free seams. Available with industrial water chiller cooling or forced-air cooling for high mobility.',
  'weld.secSub': 'Available Models',
  'weld.secTitle': 'Choose the cooling technology for your operation',
  'weld.c1.tag': 'Fiber Optic / 4-in-2',
  'weld.c1.title': '4-in-2 Laser Welder RL (Water-Cooled)',
  'weld.c1.desc': 'Welds, removes rust, and cuts thin sheet metal in one machine for continuous heavy-duty industrial work.',
  'weld.c1.s1': 'Industrial chiller with dual thermal control (torch and laser source)',
  'weld.c1.s2': 'Double-wobble welding torch and automatic wire feeder included',
  'weld.c1.s3': 'Penetration up to 8.0 mm in stainless and carbon steel (3000W)',
  'weld.c2.tag': 'Ultra Portable',
  'weld.c2.title': 'Laser Welder RA (Air-Cooled)',
  'weld.c2.desc': 'Ultra-portable suitcase-style build with no water chiller or hoses, ideal for on-site installations and mobile workshops.',
  'weld.c2.s1': '100% forced-air cooling: zero deionized water changes',
  'weld.c2.s2': 'Up to 60% more compact and lighter; fits in a service van trunk',
  'weld.c2.s3': 'Standard 220V plug-and-play operation ready in under 2 minutes',
  'weld.fullSpecs': 'Full Technical Datasheet',
  'weld.quote': 'Quote',
  'weld.tbl.h1': 'Feature',
  'weld.tbl.h2': 'RL Model (Water-Cooled)',
  'weld.tbl.h3': 'RA Model (Air-Cooled)',
  'weld.tbl.r1k': 'Available power ratings',
  'weld.tbl.r1v2': '800W / 1200W / 1500W',
  'weld.tbl.r2k': 'Cooling system',
  'weld.tbl.r2v1': 'Continuous recirculating water chiller',
  'weld.tbl.r2v2': 'High-efficiency forced-air dissipation',
  'weld.tbl.r3k': 'Recommended duty cycle',
  'weld.tbl.r3v1': '24/7 continuous industrial production',
  'weld.tbl.r3v2': 'On-site jobs, field installations, and medium shops',
  'weld.tbl.r4k': 'Wire feeder',
  'weld.tbl.r4v1': 'Factory-included with wire spool',
  'weld.tbl.r4v2': 'Optional filler wire support',
  'weld.tbl.r5k': 'Integrated functions',
  'weld.tbl.r5v1': 'Welding, deep cleaning, and fine cutting',
  'weld.tbl.r5v2': 'Precision welding and spot cleaning',
  'weld.tbl.r6k': 'Mobility',
  'weld.tbl.r6v1': 'Cabinet with industrial plant casters',
  'weld.tbl.r6v2': 'Portable tower or suitcase format for transport',

  // corte-laser.html
  'cut.badge': 'CNC LASER CUTTING',
  'cut.title': '5x10 Flatbed Fiber Laser Cutters',
  'cut.desc': 'Standard 5x10 ft (1500 x 3000 mm) working bed. High-dynamic servo motors, CypCut CNC control, and capacitive anti-collision cutting head.',
  'cut.c.tag': 'CNC Laser Cutting',
  'cut.c.title': 'DATA-CUT 5x10 Pro Flatbed Laser Cutter',
  'cut.c.desc': 'Millimeter accuracy (±0.03 mm) and rapid positioning speeds up to 100 m/min for high-speed sheet and thick plate cutting.',
  'cut.h.l1': 'Work Area',
  'cut.h.l2': 'Acceleration',
  'cut.h.l3': 'Cutting Head',
  'cut.h.l4': 'CNC Control',
  'cut.c.cta1': 'View Full Datasheet & Thicknesses',
  'cut.c.cta2': 'Quote Cutter',
  'cut.tbl.sub': 'Max Cutting Capacity by Power',
  'cut.tbl.title': 'Industrial material thickness capacities',
  'cut.tbl.mat': 'Material',
  'cut.mat.carbon': 'Carbon Steel',
  'cut.mat.inox': 'Stainless Steel',
  'cut.mat.alu': 'Aluminum',
  'cut.mat.brass': 'Brass & Copper',
  'cut.up12': 'Up to 12 mm',
  'cut.up20': 'Up to 20 mm',
  'cut.up25': 'Up to 25 mm',
  'cut.up40': 'Up to 40 mm',
  'cut.up5': 'Up to 5 mm',
  'cut.up10': 'Up to 10 mm',
  'cut.up16': 'Up to 16 mm',
  'cut.up30': 'Up to 30 mm',
  'cut.up4': 'Up to 4 mm',
  'cut.up8': 'Up to 8 mm',
  'cut.up14': 'Up to 14 mm',
  'cut.up2': 'Up to 2 mm',
  'cut.up18': 'Up to 18 mm',

  // compresores.html
  'comp.badge': '24/7 PNEUMATIC SYSTEMS',
  'comp.title': 'Rotary Screw Compressors with Air Dryer',
  'comp.desc': 'Clean, moisture-free compressed air at a steady 16 bar pressure. Engineered specifically to supply laser cutters without damaging optical lenses or creating dross on cut edges.',
  'comp.c.tag': '24/7 Continuous Duty',
  'comp.c.title': 'DT-B Laser Series Rotary Screw Compressor',
  'comp.c.desc': 'Integrated 4-in-1 package: Screw compressor unit + air receiver tank (300L/500L) + refrigerated dryer + 0.01-micron coalescing filters.',
  'comp.h.l1': 'Max Pressure',
  'comp.h.v1': 'Up to 16 Bar',
  'comp.h.l2': 'Dew Point',
  'comp.h.v2': '2°C to 7°C',
  'comp.h.l3': 'Noise Level',
  'comp.h.l4': 'Filtration',
  'comp.h.v4': '0.01 Microns',
  'comp.c.cta1': 'View Full Technical Datasheet',
  'comp.c.cta2': 'Quote Compressor',

  // data-flame.html
  'flame.badge': 'THERMAL FINISHING',
  'flame.title': 'DATA FLAME Line: Powder Coating, Ovens & Burners',
  'flame.desc': 'Application booths with 98% cyclone powder recovery and high-efficiency curing ovens for metal parts, profiles, and industrial assemblies.',
  'flame.c.tag': 'Industrial Finishing',
  'flame.c.power': 'Gas / Electric',
  'flame.c.title': 'DATA FLAME Integrated System: Coating Booth, Oven & Burners',
  'flame.c.desc': '100 kV cascade electrostatic spray gun, cyclone filtration booth, and forced hot-air recirculation curing oven.',
  'flame.h.l1': 'Gun Voltage',
  'flame.h.l2': 'Oven Temperature',
  'flame.h.v2': 'Up to 250°C',
  'flame.h.l3': 'Recovery',
  'flame.h.v3': '98% Powder',
  'flame.h.l4': 'Insulation',
  'flame.h.v4': '100mm Mineral Wool',
  'flame.c.cta1': 'View Full Technical Datasheet',
  'flame.c.cta2': 'Quote Line',

  // respaldo-tecnico.html
  'prot.badge': 'OFFICIAL SERVICE PLAN',
  'prot.title': 'Your Equipment Has Local Backing: DATA PROTECT',
  'prot.desc': 'It is our commitment to production uptime. When you buy a machine from DATA CNC MX, you do not just buy equipment: you gain an after-sales service infrastructure designed to keep your production line running non-stop.',
  'prot.sub': 'Service Pillars',
  'prot.secTitle': 'Technical infrastructure for the metalworking industry',
  'prot.secDesc': 'We deliver comprehensive support directly at your plant with our own engineers, minimizing downtime and optimizing cutting and welding parameters.',
  'prot.f1.title': 'Spare Parts in CDMX',
  'prot.f1.desc': 'Permanent inventory of original consumables (nozzles, protective windows, torch consumables, seals, and ceramics) for immediate dispatch.',
  'prot.f2.title': 'Response < 24 Hours',
  'prot.f2.desc': 'Immediate remote diagnostics and scheduled on-site plant visits to guarantee peak machine performance.',
  'prot.f3.title': 'Training Included',
  'prot.f3.desc': 'On-site technical training for your operators covering laser safety, parameter calibration, and preventive maintenance.',
  'prot.f4.title': 'Direct Factory Warranty',
  'prot.f4.desc': '12-month policy covering fiber laser sources, chiller cooling units, and CNC controllers without foreign middlemen.',
  'prot.cta1': 'Contact Support on WhatsApp',
  'prot.cta2': 'Assistance Form',
  'prot.cov.sub': 'Guaranteed Arrival Times',
  'prot.cov.title': 'On-Site Technical Assistance Across Mexico',
  'prot.cov.desc': 'Check arrival times to your shop by region. Our field engineers carry optical diagnostic tools and original spare parts.',
  'prot.cov.tab.vm': 'CDMX & Metro Area (< 4h)',
  'prot.cov.tab.bc': 'Bajío & Central (< 24h)',
  'prot.cov.tab.no': 'North & West (< 48h)',
  'prot.cov.slaBadge': 'DATA PROTECT Commitment',
  'prot.cov.slaTime': '< 4 Hours',
  'prot.cov.engLabel': 'Support Team:',
  'prot.cov.engVal': '6 Active Engineers',
  'prot.cov.cta': 'Request On-Site Assistance',
  'prot.cov.note': 'Select a city on the map or list to view its service region.',

  // demostracion.html
  'demo.sub': 'Test Before You Decide',
  'demo.title': 'Book a Live Technical Demonstration',
  'demo.desc': 'Bring your own material samples (stainless steel, aluminum, brass, or carbon steel plate) to our Showroom in Iztapalapa, Mexico City, or request a live interactive video session. Free and with no obligation.',
  'demo.jump': 'View showroom location',
  'demo.modesSub': 'Available Formats',
  'demo.modesTitle': 'See the results on your own parts',
  'demo.m1.title': 'In-Person Showroom in CDMX',
  'demo.m1.desc': 'Custom cutting and welding tests at C. José María de Joaristi 235, Iztapalapa, CDMX.',
  'demo.m2.title': 'Live Virtual Demo',
  'demo.m2.desc': 'Private HD session via Google Meet/Zoom with our engineers operating the machine in real time.',
  'demo.formTitle': 'Request a demonstration',
  'demo.formDesc': 'An advisor will confirm availability and schedule via WhatsApp. Submitting does not lock an appointment yet.',
  'demo.nameLabel': 'Full Name *',
  'demo.phoneLabel': 'Phone / WhatsApp *',
  'demo.machineLabel': 'Equipment to test *',
  'demo.machineOpt0': 'Select equipment...',
  'demo.machineOpt1': '4-in-2 Laser Welder RL (Chiller)',
  'demo.machineOpt2': 'Portable Laser Welder RA (Air)',
  'demo.machineOpt3': '5x10 Flatbed Laser Cutter',
  'demo.machineOpt4': '16 bar Screw Compressor',
  'demo.machineOpt5': 'DATA FLAME Coating & Oven',
  'demo.typeLabel': 'Format *',
  'demo.typeOpt1': 'In-Person (CDMX Showroom)',
  'demo.typeOpt2': 'Virtual (Live Video Call)',
  'demo.dateLabel': 'Preferred Date *',
  'demo.dateHelp': 'Tentative date in CDMX time, subject to confirmation.',
  'demo.submit': 'Request Demo via WhatsApp',
  'demo.locSub': 'In-person visit · CDMX',
  'demo.locTitle': 'How to reach our showroom',
  'demo.locConfirm': 'Please confirm your visit with an advisor before arriving.',
  'demo.mapsBtn': 'Directions on Google Maps',

  // nosotros.html
  'about.servicesTitle': 'Our Services',
  'about.productsDesc': 'Explore our laser welding and cutting equipment, screw compressors, and DATA FLAME finishing systems.',
  'about.productsLink': 'View equipment catalog',
  'about.servicesLink': 'View technical support and service',
  'about.sub': 'Meet DATA CNC MX',
  'about.title': 'Who We Are',
  'about.badgeNum': '+10 Years',
  'about.badgeLabel': 'Automation Experience',
  'about.philSub': 'Our Reach',
  'about.philTitle': 'We are not just distributors; we are application engineers',
  'about.philDesc': 'We know buying precision machinery requires full confidence in after-sales service. That is why our field engineers are trained directly by fiber source, CNC chassis, and industrial controller manufacturers.',
  'about.v1.title': 'Technical Commitment',
  'about.v1.desc': 'On-site operator training, Spanish/English operating manuals, and support during your first production runs.',
  'about.v2.title': 'Total Transparency',
  'about.v2.desc': 'Real cutting and welding tests on your drawings and materials before closing any purchase.',
  'about.v3.title': 'Nationwide Coverage',
  'about.v3.desc': 'Support, insured freight, and scheduled engineering visits across CDMX, State of Mexico, Querétaro, Jalisco, Nuevo León, Puebla, and all of Mexico.',
  'about.v4.title': 'Fast ROI',
  'about.v4.desc': 'Machines engineered to pay for themselves rapidly thanks to laser speed and reduced downstream finishing labor.',
  'about.galSub': 'Our Products',
  'about.galTitle': 'Technology & shop-floor results',
  'about.galDesc': 'Explore views of our equipment and weld seams. Book a visit to tour our showroom in CDMX.',

  'about.visitsTitle': 'Technical visits and demonstrations',
  'about.visitsClose': 'Close',
  'about.visitsDesc': 'See how we explain our equipment, review sample parts and provide guidance in the workshop.',

  // contacto.html
  'cont.sub': 'Direct Assistance',
  'cont.title': 'Contact, Machinery & Service Quotes',
  'cont.desc': 'Our laser technology specialists will help you determine the exact wattage, configuration, and model your manufacturing project requires.',
  'cont.infoSub': 'Official Channels',
  'cont.infoTitle': 'The next step starts with you.',
  'cont.infoDesc': 'Reach us by phone, WhatsApp, or visit our Showroom in Mexico City.',
  'cont.phoneTitle': 'Sales Phone',
  'cont.phoneHours': 'Monday to Friday: 9:00 AM - 6:00 PM',
  'cont.waTitle': 'Official WhatsApp',
  'cont.waDesc': 'Immediate chat assistance',
  'cont.emailTitle': 'Email',
  'cont.emailDesc': 'Formal quotes and tenders',
  'cont.locTitle': 'Location & Showroom',
  'cont.socialTitle': 'Social Media',
  'cont.socialDesc': 'Videos, installations, and equipment in action',
  'cont.formTitle': 'Request your quote',
  'cont.formDesc': 'Fill in your details to prepare a formal quote request via WhatsApp.',
  'cont.hintTop': 'We only need your name, phone, and equipment to get started.',
  'cont.nameLabel': 'Full Name *',
  'cont.phoneLabel': 'Phone / WhatsApp *',
  'cont.equipLabel': 'Equipment of Interest *',
  'cont.equipOpt0': 'Select equipment...',
  'cont.equipOpt1': '4-in-2 Laser Welder RL (1500W - 6000W)',
  'cont.equipOpt2': 'Portable Laser Welder RA (800W - 1500W)',
  'cont.equipOpt3': '5x10 Flatbed Laser Cutter (1.5 kW - 12 kW)',
  'cont.equipOpt4': 'Rotary Screw Compressor (10 - 50 HP)',
  'cont.equipOpt5': 'DATA FLAME Coating & Oven System',
  'cont.equipOpt6': 'Consumables & DATA PROTECT Plan',
  'cont.detailsSummary': 'Add my project details (optional)',
  'cont.companyLabel': 'Company or Shop',
  'cont.emailLabel': 'Email Address',
  'cont.stateLabel': 'State (optional)',
  'cont.stateOpt0': 'Select your state...',
  'cont.stateCdmx': 'Mexico City (CDMX)',
  'cont.stateEdomex': 'State of Mexico',
  'cont.stateOptOther': 'Other State / Country',
  'cont.msgLabel': 'Project Message or Specifications',
  'cont.hintBottom': 'WhatsApp will open with your details. Review the message and send it to connect with an advisor.',
  'cont.submit': 'Prepare WhatsApp Request',

  // ficha-soldadora-rl.html
  'frl.badge': '4-IN-2 FIBER OPTIC TECHNOLOGY',
  'frl.title': '4-in-2 Laser Welder RL (Water-Cooled)',
  'frl.subtitle': 'Welds, cleans rust, and cuts thin sheet metal at high speed with zero heat distortion. Integrated industrial chiller with dual temperature control for continuous production shifts.',
  'frl.galBadge': 'RL Unit + Wire Feeder',
  'frl.t1': '3/4 View',
  'frl.t2': 'Front',
  'frl.t3': 'Right Side',
  'frl.t4': 'Left Side',
  'frl.t5': 'Animation',
  'frl.specsSub': 'Verified performance data for models RL-1500, RL-2000, and RL-3000.',
  'frl.c1Title': 'Optical & Laser Parameters',
  'frl.c1.k1': 'Output power',
  'frl.c1.k2': 'Wavelength',
  'frl.c1.k3': 'Operating mode',
  'frl.c1.v3': 'Continuous Wave (CW) / Adjustable Pulsed',
  'frl.c1.k4': 'Fiber length',
  'frl.c1.v4': '10 meters standard (15m option)',
  'frl.c1.k5': 'Welding speed',
  'frl.c2Title': 'Cooling & Utilities',
  'frl.c2.k1': 'Cooling',
  'frl.c2.v1': 'Dual-circuit recirculating water chiller',
  'frl.c2.k2': 'Assist gases',
  'frl.c2.v2': 'Argon, Nitrogen, or Dry Air',
  'frl.c2.k3': 'Gas pressure',
  'frl.c2.v3': '0.2 to 0.6 MPa',
  'frl.c2.k4': 'Required voltage',
  'frl.c2.v4': '220V ± 10% Split-Phase / 3-Phase 60Hz',
  'frl.c2.k5': 'Scan width',
  'frl.c2.v5': '0 - 5 mm (Adjustable double wobble)',
  'frl.tblTitle': 'Maximum Welding Capacity by Material',
  'frl.tblDesc': 'Clean, slag-free penetration on butt or lap joints.',
  'frl.tblH2': 'Model RL-1500 (1.5 kW)',
  'frl.tblH3': 'Model RL-2000 (2.0 kW)',
  'frl.tblH4': 'Model RL-3000 (3.0 kW)',
  'frl.mat4': 'Galvanized Sheet',
  'frl.up3': 'Up to 3.0 mm',
  'frl.up35': 'Up to 3.5 mm',
  'frl.up4': 'Up to 4.0 mm',
  'frl.up5': 'Up to 5.0 mm',
  'frl.up6': 'Up to 6.0 mm',
  'frl.up7': 'Up to 7.0 mm',
  'frl.up8': 'Up to 8.0 mm',
  'frl.sideTag': 'Immediate Availability',
  'frl.sideTitle': 'RL 4-in-2 Series',
  'frl.sideDesc': 'Pickup at our CDMX Showroom or insured shipping nationwide.',
  'frl.hl1': 'Power',
  'frl.hl2': 'Cooling',
  'frl.hv2': 'Water (Chiller)',
  'frl.hl3': 'Warranty',
  'frl.hv3': '12 Months',
  'frl.hl4': 'Wire Feeder',
  'frl.hv4': 'Included',
  'frl.protDesc': 'On-site operator training, spare parts stocked in CDMX, and technical response under 24 hours.',

  // ficha-soldadora-ra.html
  'fra.badge': 'ULTRA PORTABLE · AIR-COOLED',
  'fra.title': 'Laser Welder RA (Air-Cooled)',
  'fra.subtitle': 'Compact suitcase-style design free of water or chiller maintenance. Excellent arc stability, rapid on-site startup, and maximum maneuverability in tight workspaces.',
  'fra.galBadge': 'RA Unit',
  'fra.t2': 'Torch',
  'fra.t3': 'Side',
  'fra.t4': 'Power Input',
  'fra.t5': 'Front',
  'fra.specsSub': 'Models RA-800, RA-1200, and RA-1500 with forced-air cooling.',
  'fra.c1Title': 'Optical Parameters',
  'fra.c1.k1': 'Power options',
  'fra.c1.k3': 'Cable length',
  'fra.c1.v3': '5 to 8 meters armored fiber optic',
  'fra.c1.k4': 'Typical speed',
  'fra.c1.k5': 'Shielding gases',
  'fra.c1.v5': 'Pure Argon or Nitrogen',
  'fra.c2Title': 'Chassis & Power',
  'fra.c2.k1': 'Cooling',
  'fra.c2.v1': 'High-efficiency forced air (Waterless)',
  'fra.c2.k2': 'Power supply',
  'fra.c2.v2': '220V ± 10% Single / Split-Phase 60Hz',
  'fra.c2.k3': 'Approx. weight',
  'fra.c2.v3': '38 - 45 kg (Easy 2-person handling)',
  'fra.c2.k4': 'Power draw',
  'fra.c2.v4': 'Low draw (3.5 - 6 kW at full load)',
  'fra.c2.k5': 'Maintenance',
  'fra.c2.v5': 'Zero liquid draining or water filter changes',
  'fra.tblTitle': 'Welding Capacity (Materials)',
  'fra.tblH2': 'Model RA-800',
  'fra.tblH3': 'Model RA-1200',
  'fra.tblH4': 'Model RA-1500',
  'fra.up15': 'Up to 1.5 mm',
  'fra.up25': 'Up to 2.5 mm',
  'fra.up32': 'Up to 3.2 mm',
  'fra.up35': 'Up to 3.5 mm',
  'fra.up45': 'Up to 4.5 mm',
  'fra.sideTag': 'High Mobility',
  'fra.sideTitle': 'Portable RA Series',
  'fra.sideDesc': 'Ideal for on-site installations, ornamental ironwork, and industrial maintenance.',
  'fra.hv2': 'Forced Air',
  'fra.hl3': 'Weight',
  'fra.hv3': '-60% vs Chiller',
  'fra.hl4': 'Power Input',
  'fra.hv4': '220V Split-Phase',
  'fra.protDesc': 'Certified technical support, stocked consumables, and guaranteed parts availability.',

  // ficha-cortadora-4x10.html
  'fcut.badge': 'CNC LASER CUTTING · 5X10 FORMAT',
  'fcut.title': 'DATA-CUT 5x10 Pro Flatbed Laser Cutter',
  'fcut.subtitle': 'Effective working area of 1500 x 3000 mm. High-inertia Yaskawa/Inovance servos, CypCut nesting software, and capacitive autofocus cutting head.',
  'fcut.galBadge': 'Complete System',
  'fcut.t2': '5×10 Bed',
  'fcut.t3': 'Illustrative View',
  'fcut.t4': 'Cutting Process',
  'fcut.t5': 'Applications',
  'fcut.specsSub': 'Configurable wattages from 1.5 kW to 12 kW for high-speed cutting.',
  'fcut.c1Title': 'Kinematics & Accuracy',
  'fcut.c1.k1': 'Working area',
  'fcut.c1.v1': '1500 x 3000 mm (2000 x 4000 mm option)',
  'fcut.c1.k2': 'Positioning accuracy',
  'fcut.c1.k3': 'Repeatability',
  'fcut.c1.k4': 'Max axis speed',
  'fcut.c1.k5': 'Max acceleration',
  'fcut.c2Title': 'Control & Components',
  'fcut.c2.k1': 'Laser source',
  'fcut.c2.v1': 'Raycus / Maxphotonics / IPG Fiber Optic',
  'fcut.c2.k2': 'Optical head',
  'fcut.c2.v2': 'Raytools / WSX with capacitive height sensor',
  'fcut.c2.k3': 'CNC software',
  'fcut.c2.v3': 'Industrial CypCut with lifetime license',
  'fcut.c2.k4': 'Assist gases',
  'fcut.c2.v4': 'Oxygen (carbon plate), Nitrogen (stainless), Dry Air',
  'fcut.c2.k5': 'Lubrication',
  'fcut.c2.v5': 'Programmable automatic centralized lubrication',
  'fcut.tblTitle': 'Cutting Thickness Chart by Wattage',
  'fcut.sideTag': 'CNC Laser Cutting',
  'fcut.sideDesc': 'Installation, operator training, and commissioning included at your plant.',
  'fcut.hl1': 'Usable Bed',
  'fcut.hl3': 'Accuracy',
  'fcut.hl4': 'Speed',
  'fcut.protDesc': 'Guaranteed on-site support in Mexico, optical spares, and consumables stocked in CDMX.',

  // ficha-compresor-tornillo.html
  'fcomp.badge': '4-IN-1 SYSTEM · 16 BAR HIGH PRESSURE',
  'fcomp.title': 'DT-B Series Rotary Screw Compressor',
  'fcomp.subtitle': 'Built specifically for laser cutting and heavy pneumatic lines. Integrates screw compressor, refrigerated dryer, 0.01-micron coalescing filters, and air receiver tank.',
  'fcomp.galBadge': '15 kW · 16 bar Compressor',
  'fcomp.t1': '16 bar Unit',
  'fcomp.t2': 'Control Panel',
  'fcomp.t3': 'Air Tank',
  'fcomp.t4': 'Motor',
  'fcomp.t5': 'Sample Setup',
  'fcomp.specsSub': 'Guaranteed performance for continuous cutting with high-purity air.',
  'fcomp.c1Title': 'Pneumatic Capacity',
  'fcomp.c1.k1': 'Power ratings',
  'fcomp.c1.v1': '10 HP (7.5 kW) to 50 HP (37 kW)',
  'fcomp.c1.k2': 'Nominal pressure',
  'fcomp.c1.v2': '8 bar, 10 bar, and up to 16 bar',
  'fcomp.c1.k3': 'Airflow rate',
  'fcomp.c1.k4': 'Air purity',
  'fcomp.c1.v4': 'ISO 8573-1 Class 1 (0.01 microns)',
  'fcomp.c1.k5': 'Dew point',
  'fcomp.c1.v5': '2°C to 7°C constant',
  'fcomp.c2Title': 'Cabinet & Tank',
  'fcomp.c2.k1': 'Tank capacity',
  'fcomp.c2.v1': '300 L / 500 L with automatic drain',
  'fcomp.c2.k2': 'Sound level',
  'fcomp.c2.v2': '65 ± 2 dB(A) Soundproofed',
  'fcomp.c2.k3': 'Drive system',
  'fcomp.c2.v3': 'Direct coupling or heavy-duty cogged belt',
  'fcomp.c2.k4': 'Voltage',
  'fcomp.c2.v4': '220V / 440V 3-Phase 60 Hz',
  'fcomp.c2.k5': 'Controller',
  'fcomp.c2.v5': 'PLC microprocessor with soft start',
  'fcomp.sideTag': 'Pneumatic Line',
  'fcomp.sideTitle': 'DT-B Laser Series',
  'fcomp.sideDesc': 'The definitive solution to cut nitrogen expenses in laser cutting.',
  'fcomp.hl3': 'Air Dryer',
  'fcomp.hv3': 'Integrated',
  'fcomp.protDesc': 'Filter kits, synthetic compressor oil, and preventive maintenance nationwide.',

  // ficha-data-flame.html
  'fflame.badge': 'INDUSTRIAL FINISHING · 250°C CURING',
  'fflame.title': 'DATA FLAME System: Powder Coating, Ovens & Burners',
  'fflame.subtitle': 'Solvent-free finishes with maximum adhesion and uniform curing. 100 kV high-voltage cascade spray gun, 98% cyclone recovery booth, and forced-convection ovens.',
  'fflame.galBadge': 'DATA Flame Unit',
  'fflame.t1': 'Front View',
  'fflame.t2': 'Side View',
  'fflame.t3': 'Sample Line',
  'fflame.specsSub': 'Turnkey modular systems for small, medium, and oversized parts.',
  'fflame.c1Title': 'Spray Gun & Coating Booth',
  'fflame.c1.k1': 'Cascade voltage',
  'fflame.c1.v1': '0 - 100 kV adjustable',
  'fflame.c1.k2': 'Powder types',
  'fflame.c1.v2': 'Epoxy, Polyester, Hybrid, Polyurethane',
  'fflame.c1.k3': 'Filtration system',
  'fflame.c1.v3': '98% cyclone recovery + cartridge filters',
  'fflame.c1.k4': 'Booth material',
  'fflame.c1.v4': 'Galvanized steel / Sanitary stainless steel',
  'fflame.c1.k5': 'Interior lighting',
  'fflame.c1.v5': 'Integrated explosion-proof LED fixtures',
  'fflame.c2Title': 'Curing Oven',
  'fflame.c2.k1': 'Temperature range',
  'fflame.c2.v1': '50°C to 250°C programmable',
  'fflame.c2.k2': 'Thermal uniformity',
  'fflame.c2.v2': '± 3°C via forced-air recirculation',
  'fflame.c2.k3': 'Heat source',
  'fflame.c2.v3': 'LP / Natural Gas burner or electric elements',
  'fflame.c2.k4': 'Thermal insulation',
  'fflame.c2.v4': '100 mm mineral wool (80 kg/m³ density)',
  'fflame.c2.k5': 'Thermal control',
  'fflame.c2.v5': 'Digital PID pyrometer with ramp profile',
  'fflame.sideTag': 'Finishing Line',
  'fflame.sideDesc': 'Booth and oven dimensions custom-built to fit your parts.',
  'fflame.hl1': 'Voltage',
  'fflame.hl2': 'Curing',
  'fflame.hv3': '98% Cyclone',
  'fflame.hl4': 'Energy',
  'fflame.hv4': 'Gas / Electric',
  'fflame.protDesc': 'Replacement gun parts (nozzles, cascades) and custom installation at your shop.'
};

const EN_HOME_HTML_I18N = {
  'footer.phone': '<strong>Phone:</strong> <a href="tel:+525527753215">+52 55 2775 3215</a>',
  'footer.email': '<strong>Email:</strong> <a href="mailto:ventas@datacncmx.com">ventas@datacncmx.com</a>',
  'footer.address': '<strong>Address:</strong> C. José María de Joaristi 235, San Juan, Iztapalapa, C.P. 09830, CDMX',
  'eq.desc': 'High-productivity solutions for metalworking manufacturing. Equipment backed by the <strong>DATA PROTECT</strong> policy: 12-month warranty, consumables inventory in CDMX, and specialized engineers.',
  'about.desc': 'At <strong>DATA CNC MX</strong>, we specialize in the integration, distribution, commissioning, and maintenance of industrial CNC and laser machinery in Mexico. Our goal is to equip metalworking plants, fabrication shops, and production lines with technology that lowers costs and multiplies output.',
  'demo.locAddr': '<strong>Address</strong><br>C. José María de Joaristi 235, San Juan, Iztapalapa, C.P. 09830, Mexico City.',
  'demo.locHours': '<strong>Business Hours</strong><br>Monday to Friday: 9:00 AM to 6:00 PM.<br>Saturdays: 9:00 AM to 2:00 PM, by appointment.'
};

const EN_HOME_ATTR_I18N = {
  placeholder: {
    'qq.form.namePh': 'e.g. Carlos Perez',
    'qq.form.statePh': 'e.g. CDMX, Queretaro, MTY',
    'demo.namePh': 'e.g. Alejandro Morales',
    'cont.namePh': 'e.g. Juan Perez',
    'cont.companyPh': 'e.g. North Metalworking Co.',
    'cont.emailPh': 'email@company.com',
    'cont.msgPh': 'Tell us the gauges or materials you usually process...'
  },
  title: {
    'nav.phoneTitle': 'Direct call',
    'demo.mapTitle': 'DATA CNC MX showroom location in Iztapalapa'
  },
  aria: {
    'nav.brandAria': 'DATA Laser - Go to homepage',
    'nav.menuAria': 'Main menu',
    'nav.megaAria': 'Equipment catalog and divisions',
    'nav.themeAria': 'Switch between light and dark theme',
    'nav.menuToggleOpen': 'Open navigation menu',
    'nav.bcAria': 'Breadcrumb',
    'hero.regionAria': 'DATA CNC MX featured equipment',
    'hero.slide0Aria': '1 of 5: RL Series Laser Welder with Wire Feeder',
    'hero.slide1Aria': '2 of 5: 5x10 Flatbed Laser Cutter',
    'hero.slide2Aria': '3 of 5: RA Series Laser Welder',
    'hero.slide3Aria': '4 of 5: 15 kW 16 bar Screw Compressor',
    'hero.slide4Aria': '5 of 5: Powder Coating and Curing Ovens',
    'hero.dot0Aria': '4-in-2 Laser Welder RL Series',
    'hero.dot1Aria': '5x10 Flatbed Laser Cutter',
    'hero.dot2Aria': 'RA Series Laser Welder (Air-Cooled)',
    'hero.dot3Aria': 'Screw Compressor 15 kW · 16 bar',
    'hero.dot4Aria': 'DATA Flame Powder Coating & Ovens',
    'hero.specsAria': 'Equipment specifications',
    'hero.controlsAria': 'Carousel controls',
    'hero.prevAria': 'Previous equipment',
    'hero.nextAria': 'Next equipment',
    'hero.dockAria': 'Select featured equipment',
    'stats.aria': 'DATA CNC performance metrics',
    'catalog.filterAria': 'Filter by category',
    'eq.filterAria': 'Filter catalog by category',
    'eq.gridAria': 'Product catalog',
    'compare.aria': 'MIG/TIG vs. DATA Laser Welding comparison',
    'calc.aria': 'Interactive laser welding and cutting parameter calculator',
    'calc.sliderAria': 'Select gauge or thickness',
    'calc.ticksAria': 'Thickness presets',
    'cov.aria': 'Technical service and spare parts coverage in Mexico',
    'cov.map.svgAria': 'Map of Mexico with selectable regional hubs: CDMX, Querétaro, Puebla, Guadalajara, and Monterrey',
    'cov.city.cdmxAria': 'Select CDMX · HQ',
    'cov.city.qroAria': 'Select Querétaro',
    'cov.city.pueAria': 'Select Puebla',
    'cov.city.gdlAria': 'Select Guadalajara',
    'cov.city.mtyAria': 'Select Monterrey',
    'cov.cityListAria': 'Reference cities and arrival times',
    'partners.aria': 'Integrated brands and components',
    'qq.aria': 'Quick quote request',
    'gal.zoomAria': 'Zoom image',
    'gal.thumbsAria': 'Gallery thumbnails',
    'frl.th0Aria': 'DATA CNC RL Series Laser Welder 3/4 view with wire feeder',
    'frl.th1Aria': 'Front view with FWS-01A wire feeder',
    'frl.th2Aria': 'Right side view with torch and cables',
    'frl.th3Aria': 'Left side view with ventilation panel',
    'frl.th4Aria': 'Laser welding principle: illustrative animation',
    'fra.th0Aria': 'Portable air-cooled DATA CNC RA Series welder 3/4 view',
    'fra.th1Aria': 'Torch and integrated cable holder',
    'fra.th2Aria': 'Side view with mounted laser gun',
    'fra.th3Aria': 'Power input and side panel',
    'fra.th4Aria': 'Front view with emergency stop and key switch',
    'fcut.th0Aria': '3/4 view of the 5x10 flatbed laser cutter',
    'fcut.th1Aria': 'Side view of the 5x10 cutting bed',
    'fcut.th2Aria': 'Illustrative view of cutter and control station',
    'fcut.th3Aria': 'Illustration of laser head cutting sheet metal',
    'fcut.th4Aria': 'Industrial metal cutting applications',
    'fcomp.th0Aria': 'DATA CNC 15 kW 16 bar rotary screw compressor',
    'fcomp.th1Aria': 'Compressor control panel and pressure gauge',
    'fcomp.th2Aria': 'Air receiver tank under the compressor unit',
    'fcomp.th3Aria': 'Compressor motor and internal components',
    'fcomp.th4Aria': 'Illustration of an industrial compressed air setup',
    'fflame.th0Aria': 'Powder coating equipment front view',
    'fflame.th1Aria': 'Powder coating equipment side view',
    'fflame.th2Aria': 'Illustration of an industrial finishing line',
    'ficha.sideAria': 'Quote and datasheet actions',
    'wa.aria': 'Contact DATA CNC MX on WhatsApp',
    'about.visitsZoomIn': 'Zoom in',
    'about.visitsZoomOut': 'Zoom out',
    'lightbox.aria': 'High-resolution image viewer',
    'lightbox.closeAria': 'Close zoomed view'
  },
  alt: {
    'brand.logoAlt': 'Official DATA Laser logo',
    'brand.laserAlt': 'DATA Laser logo',
    'brand.cncAlt': 'DATA CNC logo',
    'brand.flameAlt': 'DATA Flame logo',
    'footer.logoAlt': 'Official DATA Laser logo',
    'hero.slide0Alt': 'DATA CNC RL Series fiber laser welder with torch, touchscreen, and automatic wire feeder',
    'hero.slide1Alt': 'DATA CNC 5x10 flatbed laser cutter',
    'hero.slide2Alt': 'DATA CNC RA Series portable air-cooled laser welder',
    'hero.slide3Alt': 'DATA CNC 15 kW 16 bar rotary screw compressor with refrigerated dryer and air receiver tank',
    'hero.slide4Alt': 'DATA Flame powder coating equipment',
    'weld.c1ImgAlt': '4-in-2 Laser Welder RL with Chiller and Wire Feeder',
    'weld.c2ImgAlt': 'Air-Cooled Laser Welder RA',
    'cut.imgAlt': '5x10 Flatbed Laser Cutter',
    'comp.imgAlt': 'DATA CNC 15 kW 16 bar Screw Compressor with Air Dryer',
    'flame.imgAlt': 'DATA Flame Powder Coating Booth & Oven',
    'prot.badgeAlt': 'Official DATA PROTECT emblem',
    'prot.kitAlt': 'DATA CNC original consumables and spare parts kit: copper nozzles, sealed lenses, ceramics, laser goggles, and alignment tools',
    'about.mainAlt': 'DATA CNC RL Series fiber laser welder with automatic wire feeder',
    'about.g1Alt': 'Welded joint sample on metal parts',
    'about.g2Alt': 'RL unit with wire feeder',
    'about.g3Alt': 'Operator working on a metal part',
    'frl.mainAlt': 'DATA CNC RL Series laser welder with integrated chiller and wire feeder',
    'fra.mainAlt': 'DATA CNC RA Series portable air-cooled welder',
    'fcut.mainAlt': 'Full view of the 5x10 flatbed laser cutter',
    'fcomp.mainAlt': 'DATA CNC 15 kW 16 bar rotary screw compressor with dryer and receiver tank',
    'fflame.mainAlt': 'DATA Flame electrostatic powder coating equipment',
    'about.visit1679Alt': 'Group looking at a metal part during a demonstration',
    'about.visit1021Alt': 'Equipment walkthrough in the workshop',
    'about.visit1191Alt': 'Participants looking at equipment controls',
    'about.visit1257Alt': 'Demonstration of accessories for portable equipment',
    'about.visit1306Alt': 'Visitors in front of an industrial machine',
    'about.visit1356Alt': 'Group looking at a machine during a visit',
    'about.visit1441Alt': 'Review of a metal part at the workbench',
    'about.visit1462Alt': 'Guidance at a cutting machine control panel',
    'lightbox.imgAlt': 'Zoomed image'
  }
};

function initLanguageToggle() {
  const toggleBtn = document.getElementById('lang-toggle');
  if (!toggleBtn) return;

  const textCache = new Map();
  const htmlCache = new Map();
  const attrCache = { placeholder: new Map(), title: new Map(), aria: new Map(), alt: new Map() };
  const origDocTitle = document.title;
  const currentPage = location.pathname.split('/').pop() || 'index.html';
  const waBtn = document.querySelector('.floating-whatsapp');
  const origWaHref = waBtn?.getAttribute('href') || '';

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (key) textCache.set(el, el.textContent);
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    if (key) htmlCache.set(el, el.innerHTML);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (key) attrCache.placeholder.set(el, el.getAttribute('placeholder') || '');
  });
  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    const key = el.getAttribute('data-i18n-title');
    if (key) attrCache.title.set(el, el.getAttribute('title') || '');
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => {
    const key = el.getAttribute('data-i18n-aria');
    if (key) attrCache.aria.set(el, el.getAttribute('aria-label') || '');
  });
  document.querySelectorAll('[data-i18n-alt]').forEach(el => {
    const key = el.getAttribute('data-i18n-alt');
    if (key) attrCache.alt.set(el, el.getAttribute('alt') || '');
  });

  function applyLanguage(lang, { persist = true, notify = true } = {}) {
    const isEn = lang === 'en';
    document.documentElement.setAttribute('data-lang', isEn ? 'en' : 'es');
    document.documentElement.lang = isEn ? 'en' : 'es-MX';
    const enTitle = PAGE_TITLE_EN[currentPage] || PAGE_TITLE_EN[`${currentPage}.html`] || PAGE_TITLE_EN['index.html'];
    document.title = isEn ? enTitle : origDocTitle;

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (!key) return;
      const orig = textCache.get(el) ?? '';
      el.textContent = isEn ? (EN_HOME_I18N[key] ?? orig) : orig;
    });

    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      if (!key) return;
      const orig = htmlCache.get(el) ?? '';
      el.innerHTML = isEn ? (EN_HOME_HTML_I18N[key] ?? orig) : orig;
    });

    attrCache.placeholder.forEach((orig, el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      el.setAttribute('placeholder', isEn ? (EN_HOME_ATTR_I18N.placeholder[key] ?? orig) : orig);
    });
    attrCache.title.forEach((orig, el) => {
      const key = el.getAttribute('data-i18n-title');
      el.setAttribute('title', isEn ? (EN_HOME_ATTR_I18N.title[key] ?? orig) : orig);
    });
    attrCache.aria.forEach((orig, el) => {
      const key = el.getAttribute('data-i18n-aria');
      el.setAttribute('aria-label', isEn ? (EN_HOME_ATTR_I18N.aria[key] ?? orig) : orig);
    });
    attrCache.alt.forEach((orig, el) => {
      const key = el.getAttribute('data-i18n-alt');
      el.setAttribute('alt', isEn ? (EN_HOME_ATTR_I18N.alt[key] ?? EN_HOME_ATTR_I18N.aria[key] ?? orig) : orig);
    });

    document.querySelectorAll('.stat-number[data-suffix-en]').forEach(el => {
      const nextSuffix = isEn ? el.getAttribute('data-suffix-en') : el.getAttribute('data-suffix-es');
      if (nextSuffix !== null) {
        el.setAttribute('data-suffix', nextSuffix);
        const prefix = el.getAttribute('data-prefix') || '';
        const target = el.getAttribute('data-target') || '';
        el.textContent = prefix + target + nextSuffix;
      }
    });

    if (waBtn) {
      waBtn.setAttribute(
        'href',
        isEn
          ? 'https://wa.me/5215527753215?text=Hello%20DATA%20CNC%20MX%2C%20I%20would%20like%20tailored%20technical%20advice.'
          : origWaHref
      );
    }

    toggleBtn.querySelectorAll('.lang-toggle-option').forEach(opt => {
      opt.classList.toggle('is-active', opt.getAttribute('data-lang-option') === (isEn ? 'en' : 'es'));
    });
    toggleBtn.setAttribute('aria-pressed', String(isEn));
    toggleBtn.setAttribute('aria-label', isEn ? 'Cambiar idioma a español' : 'Switch language to English');
    toggleBtn.setAttribute('title', isEn ? 'Cambiar a Español' : 'Switch to English');

    if (persist) {
      try {
        localStorage.setItem('datacnc-lang', isEn ? 'en' : 'es');
      } catch (e) {}
    }

    if (notify) {
      document.dispatchEvent(new CustomEvent('datacnc:langchange', { detail: { lang: isEn ? 'en' : 'es' } }));
    }
  }

  let initialLang = 'es';
  try {
    initialLang = localStorage.getItem('datacnc-lang') === 'en' ? 'en' : getCurrentLang();
  } catch (e) {
    initialLang = getCurrentLang();
  }
  applyLanguage(initialLang, { persist: false, notify: false });

  toggleBtn.addEventListener('click', () => {
    const next = getCurrentLang() === 'en' ? 'es' : 'en';
    applyLanguage(next, { persist: true, notify: true });
  });
}

// ==========================================================================
// Control de Acordeón Móvil para Mega-Menú
// ==========================================================================
// ==========================================================================
// Fase 4: Calculadora Dinámica de Parámetros B2B
// ==========================================================================
const TECH_CALC_MATRIX = {
  soldadura: {
    steps: ['0.5', '1.0', '2.0', '3.0', '4.0', '6.0'],
    speedLabel: 'Velocidad de Avance',
    extraLabel: 'Alambre Sugerido',
    materials: {
      'acero-inox': {
        name: 'Acero Inoxidable (304 / 316)',
        speeds: {
          '0.5': { power: '1500W', speed: '5.5 m/min', gas: 'Nitrógeno (N2)', pressure: '12 - 14 bar', extra: '0.8 mm' },
          '1.0': { power: '1500W - 2000W', speed: '4.2 m/min', gas: 'Nitrógeno (N2)', pressure: '12 - 14 bar', extra: '0.8 - 1.0 mm' },
          '2.0': { power: '2000W', speed: '2.8 m/min', gas: 'Nitrógeno (N2)', pressure: '14 bar', extra: '1.0 mm' },
          '3.0': { power: '2000W - 3000W', speed: '1.8 m/min', gas: 'Nitrógeno (N2)', pressure: '14 - 16 bar', extra: '1.2 mm' },
          '4.0': { power: '3000W', speed: '1.2 m/min', gas: 'Nitrógeno (N2)', pressure: '16 bar', extra: '1.2 mm' },
          '6.0': { power: '3000W (Biselado)', speed: '0.8 m/min', gas: 'Nitrógeno (N2)', pressure: '16 bar', extra: '1.2 mm' }
        }
      },
      'acero-carbon': {
        name: 'Acero al Carbón (A36 / Calibres)',
        speeds: {
          '0.5': { power: '1500W', speed: '6.0 m/min', gas: 'Aire Seco o Argón', pressure: '10 - 12 bar', extra: '0.8 mm' },
          '1.0': { power: '1500W', speed: '4.8 m/min', gas: 'Aire Seco o Argón', pressure: '12 bar', extra: '0.8 mm' },
          '2.0': { power: '2000W', speed: '3.2 m/min', gas: 'Aire Seco o Argón', pressure: '12 - 14 bar', extra: '1.0 mm' },
          '3.0': { power: '2000W - 3000W', speed: '2.1 m/min', gas: 'Nitrógeno o Argón', pressure: '14 bar', extra: '1.2 mm' },
          '4.0': { power: '3000W', speed: '1.4 m/min', gas: 'Argón puro', pressure: '14 bar', extra: '1.2 mm' },
          '6.0': { power: '3000W (Doble pase)', speed: '0.9 m/min', gas: 'Argón puro', pressure: '15 bar', extra: '1.2 mm' }
        }
      },
      'aluminio': {
        name: 'Aluminio (Serie 5000 / 6000)',
        speeds: {
          '0.5': { power: '1500W', speed: '4.5 m/min', gas: 'Argón puro 99.99%', pressure: '14 bar', extra: '1.0 mm' },
          '1.0': { power: '2000W', speed: '3.5 m/min', gas: 'Argón puro 99.99%', pressure: '14 bar', extra: '1.0 mm' },
          '2.0': { power: '2000W - 3000W', speed: '2.2 m/min', gas: 'Argón puro 99.99%', pressure: '15 bar', extra: '1.2 mm' },
          '3.0': { power: '3000W', speed: '1.4 m/min', gas: 'Argón puro 99.99%', pressure: '16 bar', extra: '1.2 mm' },
          '4.0': { power: '3000W (Biselado)', speed: '0.9 m/min', gas: 'Argón puro 99.99%', pressure: '16 bar', extra: '1.2 mm' },
          '6.0': { power: '3000W (Precalentado)', speed: '0.6 m/min', gas: 'Argón puro', pressure: '16 bar', extra: '1.2 mm' }
        }
      },
      'cobre-laton': {
        name: 'Latón y Cobre electrolítico',
        speeds: {
          '0.5': { power: '2000W', speed: '4.0 m/min', gas: 'Argón o Nitrógeno', pressure: '14 bar', extra: '0.8 mm' },
          '1.0': { power: '2000W - 3000W', speed: '2.6 m/min', gas: 'Argón puro', pressure: '15 bar', extra: '1.0 mm' },
          '2.0': { power: '3000W', speed: '1.6 m/min', gas: 'Argón puro', pressure: '16 bar', extra: '1.0 mm' },
          '3.0': { power: '3000W', speed: '1.0 m/min', gas: 'Argón puro', pressure: '16 bar', extra: '1.2 mm' },
          '4.0': { power: '3000W (Potencia máx)', speed: '0.7 m/min', gas: 'Argón puro', pressure: '16 bar', extra: '1.2 mm' },
          '6.0': { power: 'Consultar ingeniería DATA', speed: '0.4 m/min', gas: 'Argón puro', pressure: '16 bar', extra: '1.2 mm' }
        }
      }
    }
  },
  corte: {
    steps: ['1.0', '3.0', '6.0', '10', '12', '16'],
    speedLabel: 'Velocidad de Corte',
    extraLabel: 'Boquilla Sugerida',
    materials: {
      'acero-inox': {
        name: 'Acero Inoxidable (304 / 316)',
        speeds: {
          '1.0': { power: '1.5 kW', speed: '22 – 28 m/min', gas: 'Nitrógeno / Aire 16 bar', pressure: '14 - 16 bar', extra: 'Doble / Simple 1.5 mm' },
          '3.0': { power: '3.0 kW', speed: '7.5 – 10 m/min', gas: 'Nitrógeno (N2)', pressure: '15 - 16 bar', extra: 'Simple 2.0 mm' },
          '6.0': { power: '3.0 kW - 6.0 kW', speed: '3.0 – 5.2 m/min', gas: 'Nitrógeno (N2)', pressure: '16 bar', extra: 'Simple 2.5 mm' },
          '10': { power: '6.0 kW', speed: '1.8 – 2.4 m/min', gas: 'Nitrógeno (N2)', pressure: '16 bar', extra: 'Simple 3.0 mm' },
          '12': { power: '6.0 kW - 12 kW', speed: '1.4 – 3.0 m/min', gas: 'Nitrógeno (N2)', pressure: '16 bar', extra: 'Simple 3.5 mm' },
          '16': { power: '12 kW', speed: '1.2 – 1.8 m/min', gas: 'Nitrógeno (N2)', pressure: '16 bar', extra: 'Alta velocidad 4.0 mm' }
        }
      },
      'acero-carbon': {
        name: 'Acero al Carbón (A36 / Placa)',
        speeds: {
          '1.0': { power: '1.5 kW', speed: '26 – 35 m/min', gas: 'Aire Seco 16 bar', pressure: '14 - 16 bar', extra: 'Simple 1.5 mm' },
          '3.0': { power: '1.5 kW - 3.0 kW', speed: '5.5 – 9.0 m/min', gas: 'Oxígeno / Aire Seco', pressure: '1.5 - 14 bar', extra: 'Doble 1.4 mm' },
          '6.0': { power: '3.0 kW', speed: '2.6 – 3.4 m/min', gas: 'Oxígeno (O2)', pressure: '0.8 - 1.2 bar', extra: 'Doble 1.6 mm' },
          '10': { power: '3.0 kW - 6.0 kW', speed: '1.4 – 2.6 m/min', gas: 'Oxígeno (O2)', pressure: '0.7 - 1.0 bar', extra: 'Doble 2.0 mm' },
          '12': { power: '6.0 kW', speed: '1.6 – 2.2 m/min', gas: 'Oxígeno (O2)', pressure: '0.6 - 0.9 bar', extra: 'Doble 2.0 mm' },
          '16': { power: '6.0 kW - 12 kW', speed: '1.0 – 1.8 m/min', gas: 'Oxígeno (O2)', pressure: '0.6 - 0.8 bar', extra: 'Doble 2.5 mm' }
        }
      },
      'aluminio': {
        name: 'Aluminio (Serie 5000 / 6000)',
        speeds: {
          '1.0': { power: '1.5 kW', speed: '18 – 24 m/min', gas: 'Nitrógeno / Aire 16 bar', pressure: '14 - 16 bar', extra: 'Simple 1.5 mm' },
          '3.0': { power: '3.0 kW', speed: '6.0 – 8.5 m/min', gas: 'Nitrógeno (N2)', pressure: '15 - 16 bar', extra: 'Simple 2.0 mm' },
          '6.0': { power: '6.0 kW', speed: '2.8 – 3.8 m/min', gas: 'Nitrógeno (N2)', pressure: '16 bar', extra: 'Simple 2.5 mm' },
          '10': { power: '6.0 kW - 12 kW', speed: '1.3 – 2.4 m/min', gas: 'Nitrógeno (N2)', pressure: '16 bar', extra: 'Simple 3.0 mm' },
          '12': { power: '12 kW', speed: '1.5 – 2.1 m/min', gas: 'Nitrógeno (N2)', pressure: '16 bar', extra: 'Simple 3.5 mm' },
          '16': { power: '12 kW (Consultar)', speed: '0.8 – 1.2 m/min', gas: 'Nitrógeno (N2)', pressure: '16 bar', extra: 'Simple 4.0 mm' }
        }
      },
      'cobre-laton': {
        name: 'Latón y Cobre electrolítico',
        speeds: {
          '1.0': { power: '2.0 kW - 3.0 kW', speed: '14 – 20 m/min', gas: 'Nitrógeno (N2)', pressure: '14 - 16 bar', extra: 'Simple 1.5 mm' },
          '3.0': { power: '3.0 kW - 6.0 kW', speed: '4.0 – 7.0 m/min', gas: 'Nitrógeno (N2)', pressure: '16 bar', extra: 'Simple 2.0 mm' },
          '6.0': { power: '6.0 kW', speed: '1.6 – 2.3 m/min', gas: 'Nitrógeno (N2)', pressure: '16 bar', extra: 'Simple 2.5 mm' },
          '10': { power: '6.0 kW - 12 kW', speed: '0.9 – 1.6 m/min', gas: 'Nitrógeno (N2)', pressure: '16 bar', extra: 'Simple 3.0 mm' },
          '12': { power: '12 kW', speed: '0.9 – 1.3 m/min', gas: 'Nitrógeno (N2)', pressure: '16 bar', extra: 'Simple 3.5 mm' },
          '16': { power: 'Consultar ingeniería DATA', speed: 'Por prueba en taller', gas: 'Nitrógeno / Oxígeno', extra: 'A definir' }
        }
      }
    }
  }
};

const CALC_TEXT_EN = {
  modes: { soldadura: 'Welding', corte: 'CNC Cutting' },
  speedLabel: { soldadura: 'Travel Speed', corte: 'Cutting Speed' },
  extraLabel: { soldadura: 'Suggested Wire', corte: 'Suggested Nozzle' },
  materials: {
    'acero-inox': 'Stainless Steel (304 / 316)',
    'acero-carbon': 'Carbon Steel (A36 / Gauge)',
    'aluminio': 'Aluminum (5000 / 6000 Series)',
    'cobre-laton': 'Brass & Electrolytic Copper'
  },
  translateVal(val) {
    return String(val)
      .replace('Consultar ingeniería DATA', 'Consult DATA engineering')
      .replace('Por prueba en taller', 'Shop-trial calibrated')
      .replace('A definir', 'TBD')
      .replace('(Biselado)', '(Beveled)')
      .replace('(Doble pase)', '(Double pass)')
      .replace('(Precalentado)', '(Preheated)')
      .replace('(Potencia máx)', '(Max power)')
      .replace('(Consultar)', '(Inquire)')
      .replace('Nitrógeno o Argón', 'Nitrogen or Argon')
      .replace('Nitrógeno / Aire', 'Nitrogen / Air')
      .replace('Nitrógeno / Oxígeno', 'Nitrogen / Oxygen')
      .replace('Oxígeno / Aire Seco', 'Oxygen / Dry Air')
      .replace('Aire Seco o Argón', 'Dry Air or Argon')
      .replace('Aire Seco', 'Dry Air')
      .replace('Argón o Nitrógeno', 'Argon or Nitrogen')
      .replace('Argón puro 99.99%', 'Pure Argon 99.99%')
      .replace('Argón puro', 'Pure Argon')
      .replace('Nitrógeno (N2)', 'Nitrogen (N2)')
      .replace('Oxígeno (O2)', 'Oxygen (O2)')
      .replace('Doble / Simple', 'Double / Single')
      .replace('Alta velocidad', 'High speed')
      .replace(/\bDoble\b/g, 'Double')
      .replace(/\bSimple\b/g, 'Single');
  }
};

function initTechCalculator() {
  const container = document.getElementById('tech-calculator');
  if (!container) return;

  let currentMode = 'soldadura';
  let currentMaterial = 'acero-inox';
  let currentThicknessIndex = 1;

  const modeBtns = container.querySelectorAll('.calc-mode-btn');
  const materialBtns = container.querySelectorAll('.calc-mat-btn');
  const slider = container.querySelector('#calc-thickness-slider');
  const tickBtns = container.querySelectorAll('.calc-tick-btn');
  const thicknessValEl = container.querySelector('#calc-current-thickness');

  const titleEl = container.querySelector('#calc-result-title');
  const powerEl = container.querySelector('#calc-result-power');
  const speedLabelEl = container.querySelector('#calc-speed-label');
  const extraLabelEl = container.querySelector('#calc-extra-label');
  const speedEl = container.querySelector('#calc-result-speed');
  const gasEl = container.querySelector('#calc-result-gas');
  const pressureEl = container.querySelector('#calc-result-pressure');
  const wireEl = container.querySelector('#calc-result-wire');
  const ctaBtn = container.querySelector('#calc-quote-btn');

  function updateCalculator() {
    const isEn = getCurrentLang() === 'en';
    const modeData = TECH_CALC_MATRIX[currentMode];
    const steps = modeData.steps;
    if (currentThicknessIndex >= steps.length) currentThicknessIndex = steps.length - 1;

    modeBtns.forEach(btn => {
      const active = btn.dataset.calcMode === currentMode;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    materialBtns.forEach(btn => {
      const active = btn.getAttribute('data-material') === currentMaterial;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    tickBtns.forEach((btn, idx) => {
      const label = steps[idx];
      if (label) btn.textContent = `${label}mm`;
      btn.classList.toggle('is-active', idx === currentThicknessIndex);
      btn.setAttribute('aria-pressed', String(idx === currentThicknessIndex));
    });

    const matData = modeData.materials[currentMaterial];
    const thicknessKey = steps[currentThicknessIndex];
    const spec = matData.speeds[thicknessKey];
    const modeLabel = isEn ? CALC_TEXT_EN.modes[currentMode] : (currentMode === 'corte' ? 'Corte CNC' : 'Soldadura');
    const matName = isEn ? (CALC_TEXT_EN.materials[currentMaterial] || matData.name) : matData.name;
    const speedLabel = isEn ? CALC_TEXT_EN.speedLabel[currentMode] : modeData.speedLabel;
    const extraLabel = isEn ? CALC_TEXT_EN.extraLabel[currentMode] : modeData.extraLabel;
    const translateVal = val => (isEn ? CALC_TEXT_EN.translateVal(val) : val);

    if (thicknessValEl) thicknessValEl.textContent = `${thicknessKey} mm`;
    if (titleEl) titleEl.textContent = `${modeLabel} · ${matName} · ${thicknessKey} mm`;
    if (speedLabelEl) speedLabelEl.textContent = speedLabel;
    if (extraLabelEl) extraLabelEl.textContent = extraLabel;
    const powerText = translateVal(spec.power);
    if (powerEl) powerEl.textContent = powerText;
    const keepUnitsTogether = val => String(val).replace(/(\d)\s+(m\/min|bar|mm|kW|W|min|horas|hours)\b/gi, '$1\u00A0$2');
    if (speedEl) speedEl.textContent = keepUnitsTogether(translateVal(spec.speed));
    if (gasEl) gasEl.textContent = keepUnitsTogether(translateVal(spec.gas));
    if (pressureEl) pressureEl.textContent = keepUnitsTogether(translateVal(spec.pressure));
    if (wireEl) wireEl.textContent = keepUnitsTogether(translateVal(spec.extra));

    if (ctaBtn) {
      const msg = isEn
        ? encodeURIComponent(`Hello, I would like a quote on DATA laser equipment for ${modeLabel.toLowerCase()} ${matName} at ${thicknessKey} mm thickness (Recommended power: ${powerText}).`)
        : encodeURIComponent(`Hola, me interesa cotizar un equipo láser DATA para ${modeLabel.toLowerCase()} de ${matData.name} en espesor de ${thicknessKey} mm (Potencia sugerida: ${spec.power}).`);
      ctaBtn.href = `https://wa.me/5215527753215?text=${msg}`;
    }
  }

  modeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      currentMode = btn.dataset.calcMode || 'soldadura';
      updateCalculator();
    });
  });

  materialBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      currentMaterial = this.getAttribute('data-material');
      updateCalculator();
    });
  });

  if (slider) {
    slider.addEventListener('input', function() {
      currentThicknessIndex = parseInt(this.value, 10);
      updateCalculator();
    });
  }

  tickBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const step = parseInt(btn.dataset.step, 10);
      if (Number.isNaN(step)) return;
      currentThicknessIndex = step;
      if (slider) slider.value = String(step);
      updateCalculator();
    });
  });

  document.addEventListener('datacnc:langchange', updateCalculator);
  updateCalculator();
}

// ==========================================================================
// Fase 4: Mapa Interactivo de Cobertura y Tiempos de SLA
// ==========================================================================
const REGIONS_DATA = {
  'valle-mexico': {
    title: 'Zona Metropolitana & Valle de México',
    cityDefault: 'CDMX · Sede',
    sla: '< 4 horas',
    remoteSla: '< 2 horas',
    status: 'Respuesta Inmediata CDMX',
    states: ['Ciudad de México (CDMX)', 'Estado de México (EdoMex)', 'Cuernavaca / Morelos', 'Hidalgo Sur'],
    description: 'Atención técnica directa desde nuestro Showroom y Bodega Central en Iztapalapa, CDMX. Diagnóstico en sitio el mismo día y entrega de consumibles en menos de 4 horas.',
    descShort: 'Atención técnica directa desde nuestro Showroom y Bodega Central en Iztapalapa con diagnóstico en sitio y entrega inmediata de consumibles.',
    engineers: '6 Ingenieros de Campo Activos',
    engineersShort: '6 en campo',
    stockStatus: '100% Stock en Bodega Local'
  },
  'bajio-centro': {
    title: 'Corredor Industrial Bajío & Centro',
    cityDefault: 'Querétaro / Puebla',
    sla: '< 24 horas',
    remoteSla: '< 2 horas',
    status: 'Rutas Diarias de Asistencia',
    states: ['Querétaro', 'Puebla', 'Toluca / Lerma', 'Guanajuato (León, Celaya, Silao)', 'Tlaxcala', 'Pachuca'],
    description: 'Rutas programadas de servicio preventivo y respuesta a emergencias para corredores automotrices y metalmecánicos. Arribo garantizado al día siguiente hábil.',
    descShort: 'Rutas programadas de mantenimiento preventivo y emergencias para corredores automotrices y metalmecánicos del centro del país.',
    engineers: '4 Especialistas Asignados a la Zona',
    engineersShort: '4 especialistas',
    stockStatus: 'Despacho Express Nacional 24h'
  },
  'norte-occidente': {
    title: 'Zona Norte, Occidente y Frontera',
    cityDefault: 'Guadalajara / Monterrey',
    sla: '< 48 horas',
    remoteSla: '< 30 min',
    status: 'Telemetría Remota < 30 min',
    states: ['Nuevo León (Monterrey, Apodaca)', 'Jalisco (Guadalajara, Zapopan)', 'Coahuila (Saltillo, Ramos Arizpe)', 'San Luis Potosí', 'Chihuahua', 'Sonora'],
    description: 'Diagnóstico remoto inmediato por telemetría óptica en menos de 30 minutos. Desplazamiento de ingenieros y envío aéreo de refacciones prioritarias.',
    descShort: 'Telemetría óptica dedicada desde CDMX respaldada por desplazamiento de ingenieros y envío aéreo prioritario de refacciones.',
    engineers: 'Soporte Especializado Remoto + Visita',
    engineersShort: 'Remoto + campo',
    stockStatus: 'Envío Aéreo Prioritario'
  }
};

const REGIONS_DATA_EN = {
  'valle-mexico': {
    title: 'Mexico City Metro & Valley of Mexico',
    cityDefault: 'CDMX · HQ',
    sla: '< 4 hours',
    remoteSla: '< 2 hours',
    states: ['Mexico City (CDMX)', 'State of Mexico (EdoMex)', 'Cuernavaca / Morelos', 'Southern Hidalgo'],
    description: 'Direct technical support from our Showroom and Central Warehouse in Iztapalapa, CDMX. Same-day on-site diagnostics and consumables delivery in under 4 hours.',
    descShort: 'Direct engineering support from our Showroom and Central Warehouse in Iztapalapa with on-site diagnostics and immediate consumables dispatch.',
    engineers: '6 Active Field Engineers',
    engineersShort: '6 in field'
  },
  'bajio-centro': {
    title: 'Bajío & Central Industrial Corridor',
    cityDefault: 'Querétaro / Puebla',
    sla: '< 24 hours',
    remoteSla: '< 2 hours',
    states: ['Querétaro', 'Puebla', 'Toluca / Lerma', 'Guanajuato (León, Celaya, Silao)', 'Tlaxcala', 'Pachuca'],
    description: 'Scheduled preventive service routes and emergency response for automotive and metalworking corridors. Next-business-day on-site arrival guaranteed.',
    descShort: 'Scheduled preventive maintenance and emergency routes serving automotive and metalworking corridors across Central Mexico.',
    engineers: '4 Dedicated Regional Specialists',
    engineersShort: '4 specialists'
  },
  'norte-occidente': {
    title: 'North, West & Border Region',
    cityDefault: 'Guadalajara / Monterrey',
    sla: '< 48 hours',
    remoteSla: '< 30 min',
    states: ['Nuevo León (Monterrey, Apodaca)', 'Jalisco (Guadalajara, Zapopan)', 'Coahuila (Saltillo, Ramos Arizpe)', 'San Luis Potosí', 'Chihuahua', 'Sonora'],
    description: 'Immediate remote diagnostics via optical telemetry in under 30 minutes, backed by field engineer dispatch and priority air shipping of critical spare parts.',
    descShort: 'Dedicated optical telemetry from CDMX backed by field engineer dispatch and priority air shipping of spare parts.',
    engineers: 'Remote Specialist + On-Site Dispatch',
    engineersShort: 'Remote + field'
  }
};

const HOME_CITIES_DATA = {
  cdmx: {
    region: 'valle-mexico',
    title: 'CDMX · Sede y Valle de México',
    desc: 'Atención directa desde nuestro Showroom y Bodega Central en Iztapalapa con diagnóstico en sitio y entrega inmediata de consumibles.',
    states: ['Ciudad de México (CDMX)', 'Estado de México (EdoMex)', 'Cuernavaca / Morelos', 'Hidalgo Sur']
  },
  queretaro: {
    region: 'bajio-centro',
    title: 'Querétaro · Corredor Bajío',
    desc: 'Cobertura programada y atención a emergencias para parques industriales automotrices y metalmecánicos en Querétaro y El Bajío.',
    states: ['Querétaro', 'Guanajuato (León, Celaya, Silao)', 'San Luis Potosí Sur', 'Toluca / Lerma']
  },
  puebla: {
    region: 'bajio-centro',
    title: 'Puebla · Corredor Centro-Oriente',
    desc: 'Rutas directas desde CDMX para líneas de manufactura, herrería industrial y maquila metalmecánica en Puebla y Tlaxcala.',
    states: ['Puebla', 'Tlaxcala', 'Pachuca / Hidalgo', 'Veracruz Centro']
  },
  guadalajara: {
    region: 'norte-occidente',
    title: 'Guadalajara · Zona Occidente',
    desc: 'Telemetría óptica dedicada desde CDMX respaldada por ingenieros asignados y envío aéreo prioritario de refacciones hacia Jalisco.',
    states: ['Jalisco (Guadalajara, Zapopan)', 'Aguascalientes', 'Colima / Manzanillo', 'Michoacán']
  },
  monterrey: {
    region: 'norte-occidente',
    title: 'Monterrey · Zona Norte y Frontera',
    desc: 'Diagnóstico remoto por telemetría óptica respaldado por desplazamiento de especialistas y envío aéreo de refacciones al corredor norte.',
    states: ['Nuevo León (Monterrey, Apodaca)', 'Coahuila (Saltillo, Ramos Arizpe)', 'Chihuahua', 'Sonora / Tamaulipas']
  }
};

const HOME_CITIES_DATA_EN = {
  cdmx: {
    title: 'CDMX · HQ & Valley of Mexico',
    desc: 'Direct engineering support from our Showroom and Central Warehouse in Iztapalapa with on-site diagnostics and immediate consumables dispatch.',
    states: ['Mexico City (CDMX)', 'State of Mexico (EdoMex)', 'Cuernavaca / Morelos', 'Southern Hidalgo']
  },
  queretaro: {
    title: 'Querétaro · Bajío Corridor',
    desc: 'Scheduled preventive coverage and emergency support for automotive and metalworking industrial parks in Querétaro and El Bajío.',
    states: ['Querétaro', 'Guanajuato (León, Celaya, Silao)', 'Southern San Luis Potosí', 'Toluca / Lerma']
  },
  puebla: {
    title: 'Puebla · Central-East Corridor',
    desc: 'Direct service routes from CDMX supporting manufacturing lines and metal fabrication shops across Puebla and Tlaxcala.',
    states: ['Puebla', 'Tlaxcala', 'Pachuca / Hidalgo', 'Central Veracruz']
  },
  guadalajara: {
    title: 'Guadalajara · Western Region',
    desc: 'Dedicated optical telemetry from CDMX backed by field engineer dispatch and priority air shipping of spare parts to Jalisco.',
    states: ['Jalisco (Guadalajara, Zapopan)', 'Aguascalientes', 'Colima / Manzanillo', 'Michoacán']
  },
  monterrey: {
    title: 'Monterrey · North & Border',
    desc: 'Remote optical telemetry diagnostics backed by specialist dispatch and priority air shipping of critical spare parts to the northern corridor.',
    states: ['Nuevo León (Monterrey, Apodaca)', 'Coahuila (Saltillo, Ramos Arizpe)', 'Chihuahua', 'Sonora / Tamaulipas']
  }
};

function initCoverageMap() {
  const container = document.getElementById('coverage-map-component');
  if (!container) return;

  const isHome = document.body.classList.contains('home-page');
  const tabBtns = container.querySelectorAll('.region-tab-btn');
  const cityEl = container.querySelector('#sla-city-val');
  const titleEl = container.querySelector('#sla-region-title');
  const timeEl = container.querySelector('#sla-time-val');
  const remoteEl = container.querySelector('#sla-remote-val');
  const descEl = container.querySelector('#sla-region-desc');
  const statesContainer = container.querySelector('#sla-states-container');
  const engineersEl = container.querySelector('#sla-engineers-val');
  const quoteBtn = container.querySelector('#sla-quote-btn');

  const cityPoints = [...container.querySelectorAll('.coverage-map-city')];
  const cityChoices = [...container.querySelectorAll('.coverage-city-choice')];
  let currentRegionKey = 'valle-mexico';
  let currentCityKey;

  function updateCityButtonsLanguage(isEn) {
    const cdmxChoice = container.querySelector('.coverage-city-choice[data-city-select="cdmx"] .coverage-city-name');
    if (cdmxChoice) {
      const dot = cdmxChoice.querySelector('.coverage-city-dot');
      cdmxChoice.textContent = '';
      if (dot) cdmxChoice.appendChild(dot);
      cdmxChoice.appendChild(document.createTextNode(isEn ? 'CDMX · HQ' : 'CDMX · Sede'));
    }
    const cdmxPointTitle = container.querySelector('.coverage-map-city[data-map-city="cdmx"] title');
    if (cdmxPointTitle) cdmxPointTitle.textContent = isEn ? 'CDMX · HQ' : 'CDMX · Sede';
    const cityAriaNames = {
      cdmx: isEn ? 'CDMX · HQ' : 'CDMX · Sede',
      queretaro: 'Querétaro',
      puebla: 'Puebla',
      guadalajara: 'Guadalajara',
      monterrey: 'Monterrey'
    };
    cityPoints.forEach(point => {
      const labelName = cityAriaNames[point.dataset.mapCity];
      if (labelName) {
        point.setAttribute('aria-label', `${isEn ? 'Select' : 'Seleccionar'} ${labelName}`);
      }
    });
  }

  function updateRegion(key, cityKey) {
    const isEn = getCurrentLang() === 'en';
    const reg = (isEn ? REGIONS_DATA_EN : REGIONS_DATA)[key] || REGIONS_DATA[key];
    if (!reg) return;
    currentRegionKey = key;
    currentCityKey = cityKey;

    updateCityButtonsLanguage(isEn);
    const city = cityPoints.find(node => node.dataset.mapRegion === key && (!cityKey || node.dataset.mapCity === cityKey));
    const selectedCity = city?.dataset.mapCity;
    const cityLabel = city?.querySelector('title')?.textContent || reg.cityDefault;
    const homeCityInfo = isHome && cityKey
      ? { ...(HOME_CITIES_DATA[cityKey] || {}), ...(isEn ? HOME_CITIES_DATA_EN[cityKey] || {} : {}) }
      : null;

    container.querySelectorAll('[data-map-region]').forEach(node => {
      const active = isHome && !cityKey
        ? node.dataset.mapRegion === key
        : (node.dataset.mapCity ? node.dataset.mapCity === selectedCity : node.dataset.mapRegion === key);
      node.classList.toggle('is-active', active);
      if (node.classList.contains('coverage-map-city')) node.setAttribute('aria-pressed', String(active));
    });
    cityChoices.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.citySelect === selectedCity)));
    tabBtns.forEach(button => {
      const active = button.dataset.region === key;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    const mapStatus = container.querySelector('.coverage-selected-zone');
    if (mapStatus) mapStatus.textContent = `${cityLabel} · ${isEn ? 'Arrival' : 'Arribo'} ${reg.sla}`;

    if (cityEl) cityEl.textContent = cityLabel;
    if (titleEl) titleEl.textContent = homeCityInfo?.title || reg.title;
    if (timeEl) timeEl.textContent = reg.sla;
    if (remoteEl) remoteEl.textContent = reg.remoteSla;
    if (descEl) {
      descEl.textContent = isHome
        ? (homeCityInfo?.desc || reg.descShort || reg.description)
        : reg.description;
    }
    if (engineersEl) engineersEl.textContent = isHome ? (reg.engineersShort || reg.engineers) : reg.engineers;

    const statesList = homeCityInfo?.states || reg.states;
    if (statesContainer) {
      statesContainer.innerHTML = statesList.map(s => `<li class="sla-state-pill">${s}</li>`).join('');
    }

    if (quoteBtn) {
      const hasSpecificCity = !isHome || Boolean(cityKey);
      const targetText = hasSpecificCity ? `${cityLabel} (${reg.title}, arribo ${reg.sla})` : `${reg.title} (arribo ${reg.sla})`;
      const targetTextEn = hasSpecificCity ? `${cityLabel} (${reg.title}, arrival ${reg.sla})` : `${reg.title} (arrival ${reg.sla})`;
      const msg = isEn
        ? encodeURIComponent(`Hello, I need technical support availability and response times for DATA CNC in ${targetTextEn}.`)
        : encodeURIComponent(`Hola, requiero asesoría técnica sobre disponibilidad y tiempos de soporte de DATA CNC en ${targetText}.`);
      quoteBtn.href = `https://wa.me/5215527753215?text=${msg}`;
    }
  }

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => updateRegion(btn.dataset.region));
  });
  cityPoints.forEach(point => {
    const select = () => updateRegion(point.dataset.mapRegion, point.dataset.mapCity);
    point.addEventListener('click', select);
    point.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault(); select();
      }
    });
  });
  cityChoices.forEach(button => {
    button.addEventListener('click', () => {
      const point = cityPoints.find(node => node.dataset.mapCity === button.dataset.citySelect);
      if (point) updateRegion(point.dataset.mapRegion, point.dataset.mapCity);
    });
  });

  document.addEventListener('datacnc:langchange', () => updateRegion(currentRegionKey, currentCityKey));
  updateRegion('valle-mexico');
}


// ==========================================================================
// Fase 3: Comparador Interactivo Deslizable (Antes vs. Después)
// ==========================================================================
// ==========================================================================
// Fase 2: Control de Video Hero y Contadores Numéricos Dinámicos
// ==========================================================================
// Hero Showcase Interactivo de Maquinaria (Opción A)
// ==========================================================================
const HERO_SHOWCASE_SLIDES = [
  {
    kicker: 'DATA Laser · Fibra Óptica 4 en 2',
    titleLines: ['Soldadora Láser', '4 en 2 Serie RL'],
    desc: 'Suelda, corta y limpia con chiller integrado, panel táctil superior y alimentador automático de alambre. Acabado sin reprocesos y respaldo local en México.',
    power: '1500W – 6000W',
    app: 'Chiller + Alimentador',
    model: 'RL-1500 / RL-2000 / RL-3000',
    sub: 'Fuente láser + chiller + alimentador de alambre automático',
    ctaLabel: 'Ver ficha Serie RL',
    fichaUrl: 'ficha-soldadora-rl.html',
    demoUrl: 'demostracion.html?equipo=soldadora-rl-3en1#demo-page-form'
  },
  {
    kicker: 'DATA Laser · Corte CNC láser',
    titleLines: ['Cortadora Láser', 'Cama Plana 5×10'],
    desc: 'Mesa de trabajo de 1500 × 3000 mm con cabezal autofocus y software CypCut para corte de placa y lámina de alta velocidad.',
    power: '1.5 kW – 12 kW',
    app: 'Carbón · Inox · Latón',
    model: 'DATA-CUT 5×10 Pro',
    sub: 'Precisión de posicionamiento ±0.03 mm · 100 m/min',
    ctaLabel: 'Ver ficha Corte 5×10',
    fichaUrl: 'ficha-cortadora-4x10.html',
    demoUrl: 'demostracion.html?equipo=cortadora-4x10#demo-page-form'
  },
  {
    kicker: 'DATA Laser · Ultra Portátil',
    titleLines: ['Soldadora Láser', 'Serie RA (Aire)'],
    desc: 'Disipación 100% por aire forzado sin chiller externo ni mangueras de agua. Diseño compacto para montajes en obra, talleres móviles y cordones finos.',
    power: '800W – 1500W',
    app: 'Montaje en sitio · Taller',
    model: 'RA-800 / RA-1200 / RA-1500',
    sub: 'Hasta 60% más compacta · 220V monofásico/bifásico',
    ctaLabel: 'Ver ficha Serie RA',
    fichaUrl: 'ficha-soldadora-ra.html',
    demoUrl: 'demostracion.html?equipo=soldadora-ra-aire#demo-page-form'
  },
  {
    kicker: 'DATA CNC · Especial Corte Láser',
    titleLines: ['Compresor de Tornillo', '15 kW · 16 bar'],
    desc: 'Sistema integrado de compresor de tornillo con tanque/pulmón de almacenamiento y secador refrigerativo: tornillo + pulmón + secador.',
    power: '15 kW (20 HP) · 16 bar',
    app: 'Tornillo + Pulmón + Secador',
    model: 'DT-15B · 15 kW / 16 bar',
    sub: 'Aire 100% limpio y seco para óptica de corte láser',
    ctaLabel: 'Ver ficha Compresor',
    fichaUrl: 'ficha-compresor-tornillo.html',
    demoUrl: 'demostracion.html?equipo=compresor-tornillo#demo-page-form'
  },
  {
    kicker: 'DATA Flame · Acabados Térmicos',
    titleLines: ['Pintura Electrostática', 'y Hornos de Curado'],
    desc: 'Cabinas con recuperación ciclónica de polvo y hornos de polimerización por aire forzado a 50°C–250°C para acabados uniformes de alta resistencia.',
    power: 'Gas LP / Natural / Eléctrico',
    app: 'Cabina Serie C + Horno Serie H',
    model: 'DATA Flame Serie C & H',
    sub: 'Distribución térmica ±3°C · Recuperación ciclónica 98%',
    ctaLabel: 'Ver ficha DATA Flame',
    fichaUrl: 'ficha-data-flame.html',
    demoUrl: 'demostracion.html?equipo=pintura-hornos#demo-page-form'
  }
];

const HERO_SHOWCASE_SLIDES_EN = [
  {
    kicker: 'DATA Laser · 4-in-2 Fiber Optic',
    titleLines: ['Fiber Laser Welder', '4-in-2 RL Series'],
    desc: 'Welds, cuts, and cleans with an integrated chiller, top touchscreen panel, and automatic wire feeder. Finishing without rework and local support in Mexico.',
    power: '1500W – 6000W',
    app: 'Chiller + Wire Feeder',
    model: 'RL-1500 / RL-2000 / RL-3000',
    sub: 'Laser source + chiller + automatic wire feeder',
    ctaLabel: 'View RL Series Specs'
  },
  {
    kicker: 'DATA Laser · CNC Laser Cutting',
    titleLines: ['Flatbed Fiber', 'Laser Cutter 5×10'],
    desc: '1500 × 3000 mm working bed with autofocus cutting head, and CypCut software for high-speed sheet and plate cutting.',
    power: '1.5 kW – 12 kW',
    app: 'Carbon · Stainless · Brass',
    model: 'DATA-CUT 5×10 Pro',
    sub: 'Positioning accuracy ±0.03 mm · 100 m/min',
    ctaLabel: 'View 5×10 Cutter Specs'
  },
  {
    kicker: 'DATA Laser · Ultra Portable',
    titleLines: ['Laser Welder', 'RA Series (Air-Cooled)'],
    desc: '100% forced-air cooling with no external water chiller or water hoses. Compact build for on-site installations, field work, and fine weld seams.',
    power: '800W – 1500W',
    app: 'On-Site Work · Job Shop',
    model: 'RA-800 / RA-1200 / RA-1500',
    sub: 'Up to 60% more compact · 220V single/split-phase',
    ctaLabel: 'View RA Series Specs'
  },
  {
    kicker: 'DATA CNC · Special For Laser Cutting',
    titleLines: ['Screw Compressor', '15 kW · 16 bar'],
    desc: 'Integrated rotary screw compressor system with an air receiver tank and refrigerated dryer: screw compressor + receiver tank + dryer.',
    power: '15 kW (20 HP) · 16 bar',
    app: 'Screw + Receiver + Dryer',
    model: 'DT-15B · 15 kW / 16 bar',
    sub: '100% clean, dry air for laser cutting optics',
    ctaLabel: 'View Compressor Specs'
  },
  {
    kicker: 'DATA Flame · Thermal Finishing',
    titleLines: ['Powder Coating', '& Curing Ovens'],
    desc: 'Cyclone powder recovery booths and forced-air curing ovens operating from 50°C to 250°C for uniform, high-durability industrial finishes.',
    power: 'LP / Natural Gas / Electric',
    app: 'Series C Booth + Series H Oven',
    model: 'DATA Flame C & H Series',
    sub: 'Thermal uniformity ±3°C · 98% cyclone recovery',
    ctaLabel: 'View DATA Flame Specs'
  }
];

function initHeroShowcase() {
  const hero = document.getElementById('inicio');
  if (!hero) return;

  const slides = [...hero.querySelectorAll('.hero-slide')];
  const dotBtns = [...hero.querySelectorAll('.hero-dot-btn')];
  const prevBtn = document.getElementById('hero-prev-btn');
  const nextBtn = document.getElementById('hero-next-btn');
  const autoplayBtn = document.getElementById('hero-autoplay-btn');
  const progressEl = document.getElementById('hero-autoplay-progress');
  const stageEl = hero.querySelector('.hero-slides-layer');

  const kickerEl = document.getElementById('hero-slide-kicker');
  const titleEl = document.getElementById('hero-slide-title');
  const titleLinkEl = document.getElementById('hero-title-link');
  const stageLinkEl = document.getElementById('hero-stage-link');
  const descEl = document.getElementById('hero-slide-desc');
  const powerEl = document.getElementById('hero-slide-power');
  const appEl = document.getElementById('hero-slide-app');
  const ctaBtn = document.getElementById('hero-slide-cta');
  const demoBtn = document.getElementById('hero-slide-demo');

  const copyEl = hero.querySelector('.hero-showcase-copy');

  if (!slides.length || slides.length !== HERO_SHOWCASE_SLIDES.length) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const hoverQuery = window.matchMedia('(hover: hover)');
  const AUTOPLAY_MS = 6500;
  let activeIndex = 0;
  let userPaused = false;
  let hoverPaused = false;
  let timerId = null;
  let leavingTimerId = null;

  function isAutoplayBlocked() {
    return userPaused || hoverPaused || reducedMotion.matches;
  }

  function triggerReveal(el) {
    if (!el || reducedMotion.matches) return;
    el.classList.remove('is-entering');
    void el.offsetWidth;
    el.classList.add('is-entering');
  }

  function restartProgressBar(active) {
    if (!progressEl) return;
    progressEl.classList.remove('is-running');
    progressEl.style.width = active ? '0%' : '100%';
    if (!active) return;
    void progressEl.offsetWidth;
    progressEl.classList.add('is-running');
  }

  function syncAutoplayUI() {
    hero.classList.toggle('is-paused', userPaused || hoverPaused);
    if (!autoplayBtn) return;
    const isEn = getCurrentLang() === 'en';
    const pauseIcon = autoplayBtn.querySelector('.pause-icon');
    const playIcon = autoplayBtn.querySelector('.play-icon');
    if (pauseIcon) pauseIcon.style.display = userPaused ? 'none' : 'block';
    if (playIcon) playIcon.style.display = userPaused ? 'block' : 'none';
    autoplayBtn.setAttribute('aria-pressed', String(userPaused));
    autoplayBtn.setAttribute(
      'aria-label',
      isEn
        ? (userPaused ? 'Resume automatic rotation' : 'Pause automatic rotation')
        : (userPaused ? 'Reanudar rotación automática' : 'Pausar rotación automática')
    );
  }

  function renderSlide(nextIndex, { animate = true } = {}) {
    const isEn = getCurrentLang() === 'en';
    const total = HERO_SHOWCASE_SLIDES.length;
    const prevIndex = activeIndex;
    activeIndex = ((nextIndex % total) + total) % total;
    const baseItem = HERO_SHOWCASE_SLIDES[activeIndex];
    const item = isEn ? { ...baseItem, ...(HERO_SHOWCASE_SLIDES_EN[activeIndex] || {}) } : baseItem;
    const shouldTransition = animate && prevIndex !== activeIndex;

    if (leavingTimerId) {
      clearTimeout(leavingTimerId);
      leavingTimerId = null;
    }

    slides.forEach((slide, idx) => {
      const isActive = idx === activeIndex;
      const isLeaving = shouldTransition && idx === prevIndex;
      slide.classList.toggle('is-active', isActive);
      slide.classList.toggle('is-leaving', isLeaving);
      slide.setAttribute('aria-hidden', String(!isActive));
    });


    if (shouldTransition) {
      leavingTimerId = setTimeout(() => {
        slides.forEach(slide => slide.classList.remove('is-leaving'));
        leavingTimerId = null;
      }, 900);
    }

    dotBtns.forEach(btn => {
      const isActive = Number(btn.dataset.slideTarget) === activeIndex;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
      btn.setAttribute('tabindex', isActive ? '0' : '-1');
    });

    if (kickerEl) kickerEl.textContent = item.kicker;
    const titleTarget = titleLinkEl || titleEl;
    if (titleTarget) {
      titleTarget.textContent = '';
      titleTarget.appendChild(document.createTextNode(item.titleLines[0]));
      titleTarget.appendChild(document.createElement('br'));
      const span = document.createElement('span');
      span.textContent = item.titleLines[1];
      titleTarget.appendChild(span);
    }
    if (titleLinkEl) titleLinkEl.setAttribute('href', item.fichaUrl);
    if (stageLinkEl) {
      stageLinkEl.setAttribute('href', item.fichaUrl);
      const slideName = item.titleLines.join(' ');
      stageLinkEl.setAttribute('aria-label', isEn ? `View equipment: ${slideName}` : `Ver equipo: ${slideName}`);
    }
    if (descEl) descEl.textContent = item.desc;
    if (powerEl) powerEl.textContent = item.power;
    if (appEl) appEl.textContent = item.app;
    if (ctaBtn) {
      ctaBtn.textContent = item.ctaLabel;
      ctaBtn.setAttribute('href', item.fichaUrl);
    }
    if (demoBtn) {
      demoBtn.setAttribute('href', item.demoUrl);
    }

    if (shouldTransition) {
      triggerReveal(copyEl);
    }
  }

  function stopAutoplay() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
    restartProgressBar(false);
  }

  function startAutoplay() {
    stopAutoplay();
    if (isAutoplayBlocked()) return;
    restartProgressBar(true);
    timerId = setInterval(() => {
      renderSlide(activeIndex + 1, { animate: true });
      restartProgressBar(true);
    }, AUTOPLAY_MS);
  }

  function goToSlide(index) {
    renderSlide(index, { animate: true });
    if (!isAutoplayBlocked()) startAutoplay();
    else restartProgressBar(false);
  }

  prevBtn?.addEventListener('click', () => goToSlide(activeIndex - 1));
  nextBtn?.addEventListener('click', () => goToSlide(activeIndex + 1));

  dotBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = Number(btn.dataset.slideTarget);
      if (!Number.isNaN(target)) goToSlide(target);
    });
  });

  autoplayBtn?.addEventListener('click', () => {
    userPaused = !userPaused;
    syncAutoplayUI();
    if (isAutoplayBlocked()) stopAutoplay();
    else startAutoplay();
  });

  hero.addEventListener('mouseenter', () => {
    if (!hoverQuery.matches) return;
    hoverPaused = true;
    syncAutoplayUI();
    stopAutoplay();
  });

  hero.addEventListener('mouseleave', () => {
    if (!hoverQuery.matches) return;
    hoverPaused = false;
    syncAutoplayUI();
    startAutoplay();
  });

  hero.addEventListener('keydown', (event) => {
    const inRail = event.target instanceof Element && Boolean(event.target.closest('.hero-dots-rail'));
    if (event.key === 'ArrowRight' || (inRail && event.key === 'ArrowDown')) {
      event.preventDefault();
      goToSlide(activeIndex + 1);
      if (inRail) dotBtns[activeIndex]?.focus();
    } else if (event.key === 'ArrowLeft' || (inRail && event.key === 'ArrowUp')) {
      event.preventDefault();
      goToSlide(activeIndex - 1);
      if (inRail) dotBtns[activeIndex]?.focus();
    } else if (inRail && event.key === 'Home') {
      event.preventDefault();
      goToSlide(0);
      dotBtns[0]?.focus();
    } else if (inRail && event.key === 'End') {
      event.preventDefault();
      goToSlide(dotBtns.length - 1);
      dotBtns[dotBtns.length - 1]?.focus();
    }
  });

  if (stageEl) {
    let pointerStartX = null;
    let suppressStageClick = false;
    stageEl.addEventListener('pointerdown', (event) => {
      pointerStartX = event.clientX;
      suppressStageClick = false;
    });
    stageEl.addEventListener('pointerup', (event) => {
      if (pointerStartX === null) return;
      const deltaX = event.clientX - pointerStartX;
      pointerStartX = null;
      if (Math.abs(deltaX) > 45) {
        suppressStageClick = true;
        goToSlide(deltaX < 0 ? activeIndex + 1 : activeIndex - 1);
      }
    });
    stageLinkEl?.addEventListener('click', (event) => {
      if (suppressStageClick) {
        event.preventDefault();
        suppressStageClick = false;
      }
    });
  }

  document.addEventListener('datacnc:langchange', () => {
    syncAutoplayUI();
    renderSlide(activeIndex, { animate: false });
  });

  syncAutoplayUI();
  renderSlide(0, { animate: false });
  startAutoplay();
}

function initAnimatedCounters() {
  const statNumbers = document.querySelectorAll('.stat-number[data-target]');
  if (!statNumbers.length) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return; // Respetar accesibilidad de movimiento reducido
  }

  let animated = false;
  const observer = new IntersectionObserver(function(entries, obs) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting && !animated) {
        animated = true;
        obs.disconnect();

        statNumbers.forEach(function(el) {
          const target = parseInt(el.getAttribute('data-target'), 10);
          const prefix = el.getAttribute('data-prefix') || '';
          const duration = 1600;
          const startTime = performance.now();

          function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Curva easeOutQuad
            const easeProgress = progress * (2 - progress);
            const currentVal = Math.floor(easeProgress * target);
            const currentSuffix = el.getAttribute('data-suffix') || '';
            el.textContent = prefix + currentVal + currentSuffix;
            if (progress < 1) {
              requestAnimationFrame(updateCounter);
            } else {
              el.textContent = prefix + target + currentSuffix;
            }
          }
          requestAnimationFrame(updateCounter);
        });
      }
    });
  }, { threshold: 0.25 });

  const statsSection = document.querySelector('.stats-section');
  if (statsSection) {
    observer.observe(statsSection);
  }
}


// ==========================================================================
// Selector de Tema Dual (Modo Oscuro / Modo Claro) con Persistencia
// ==========================================================================
function initThemeToggle() {
  const toggleBtn = document.getElementById('theme-toggle');
  if (!toggleBtn) return;

  function updateToggleUI(currentTheme) {
    const isEn = getCurrentLang() === 'en';
    toggleBtn.setAttribute('aria-pressed', currentTheme === 'dark' ? 'true' : 'false');
    toggleBtn.setAttribute(
      'title',
      isEn
        ? (currentTheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode')
        : (currentTheme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro')
    );
  }

  const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
  updateToggleUI(currentTheme);

  toggleBtn.addEventListener('click', function() {
    const active = document.documentElement.getAttribute('data-theme') || 'dark';
    const nextTheme = active === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', nextTheme);
    try {
      localStorage.setItem('datacnc-theme', nextTheme);
    } catch (e) {}
    updateToggleUI(nextTheme);
  });

  document.addEventListener('datacnc:langchange', () => {
    updateToggleUI(document.documentElement.getAttribute('data-theme') || 'dark');
  });
}

/**
 * DATA CNC MX - Lógica Interactiva, Filtros de Productos, Fichas Técnicas y Agenda
 */

document.addEventListener('DOMContentLoaded', () => {
  initLanguageToggle();
  initProductJourney();
  initNavigation();
  initProductCatalog();
  decorateProductCards();
  initModals();
  initVisitsGallery();
  initProductGallery();
  initContactForm();
  initDemoScheduler();
  initScrollEffects();
  initThemeToggle();
  initHeroShowcase();
  initAnimatedCounters();
  initTechCalculator();
  initCoverageMap();
});

/* ==========================================================================
   Base de Datos de Maquinaria y Fichas Técnicas Oficiales
   ========================================================================== */
const PRODUCTS_DATA = [
  {
    id: 'soldadora-rl-3en1',
    category: 'soldadura',
    divisionName: 'DATA Laser',
    divisionLogo: 'assets/images/logo-data-laser.png',
    fichaUrl: 'ficha-soldadora-rl.html',
    categoryUrl: 'soldadura-laser.html',
    name: 'Soldadora Láser 4 en 2 Serie RL (Enfriada por Agua)',
    subtitle: 'Suelda, Corta y Limpia con chiller integrado y alimentador automático de alambre',
    tag: 'Fibra Óptica / 4 en 2',
    powerTag: '1500W - 6000W',
    image: 'assets/images/soldadora-rl-studio.jpg',
    description: 'Sistema industrial con fuente láser de fibra, chiller integrado, panel táctil superior, antorcha con cordón umbilical y alimentador automático de alambre. Acabado sin reprocesos.',
    specsPreview: [
      'Aplicaciones: Soldadura, Limpieza superficial y Corte fino',
      'Enfriamiento por Chiller industrial de agua de alta precisión',
      'Antorcha ergonómica con doble wobble y alimentador de alambre incluido',
      'Mínima deformación térmica y cero escoria posterior'
    ],
    fullSpecs: {
      modelos: 'RL-1500 / RL-2000 / RL-3000',
      potencias: '1500 W – 6000 W',
      longitudOnda: '1080 nm ± 10 nm',
      longitudFibra: '10 metros estándar (15m opcional)',
      velocidadSoldadura: '0 - 120 mm/s',
      gasesAsistencia: 'Argón, Nitrógeno o Aire comprimido seco',
      enfriamiento: 'Chiller industrial de agua recirculante con control dual de temperatura',
      voltaje: '220V ± 10% Bifásico / Trifásico 60 Hz',
      espesores: [
        { material: 'Acero Inoxidable', mm: 'Hasta 4.0 mm (1500W) / 6.0 mm (2000W) / 8.0 mm (3000W)' },
        { material: 'Acero al Carbón', mm: 'Hasta 4.0 mm (1500W) / 6.0 mm (2000W) / 8.0 mm (3000W)' },
        { material: 'Aluminio', mm: 'Hasta 3.0 mm (1500W) / 4.0 mm (2000W) / 6.0 mm (3000W)' },
        { material: 'Lámina Galvanizada', mm: 'Hasta 3.5 mm (1500W) / 5.0 mm (2000W) / 7.0 mm (3000W)' }
      ]
    }
  },
  {
    id: 'soldadora-ra-aire',
    category: 'soldadura',
    divisionName: 'DATA Laser',
    divisionLogo: 'assets/images/logo-data-laser.png',
    fichaUrl: 'ficha-soldadora-ra.html',
    categoryUrl: 'soldadura-laser.html',
    name: 'Soldadora Láser RA (Refrigerada por Aire)',
    subtitle: 'Ultra-portátil, sin chiller de agua y libre de mantenimiento de fluidos',
    tag: 'Ultra Portátil',
    powerTag: '800W - 1500W',
    image: 'assets/images/soldadora-ra-gal-34.jpg',
    description: 'Tecnología de última generación con disipación por aire forzado. Diseño compacto tipo maleta o torre delgada, ideal para talleres en sitio, montajes en obra y manufactura de alta movilidad.',
    specsPreview: [
      'Refrigeración 100% por aire, cero mangueras de agua externa',
      'Hasta 60% más compacta y ligera que los equipos con chiller',
      'Operación lista en segundos, ideal para mantenimientos en sitio',
      'Excelente estabilidad de arco en cordones finos y estéticos'
    ],
    fullSpecs: {
      modelos: 'RA-800 / RA-1200 / RA-1500',
      potencias: '800 W / 1200 W / 1500 W',
      longitudOnda: '1080 nm',
      longitudFibra: '5 a 8 metros',
      velocidadSoldadura: '0 - 100 mm/s',
      gasesAsistencia: 'Argón o Nitrógeno',
      enfriamiento: 'Aire forzado de alta eficiencia',
      voltaje: '220V Monofásico / Bifásico 60 Hz',
      espesores: [
        { material: 'Acero Inoxidable', mm: 'Hasta 3.0 mm (800W) / 4.0 mm (1500W)' },
        { material: 'Acero al Carbón', mm: 'Hasta 3.0 mm (800W) / 4.0 mm (1500W)' },
        { material: 'Aluminio', mm: 'Hasta 2.0 mm (800W) / 3.0 mm (1500W)' }
      ]
    }
  },
  {
    id: 'cortadora-4x10',
    category: 'corte',
    divisionName: 'DATA Laser',
    divisionLogo: 'assets/images/logo-data-laser.png',
    fichaUrl: 'ficha-cortadora-4x10.html',
    categoryUrl: 'corte-laser.html',
    name: 'Cortadora Láser de Cama Plana 5x10',
    subtitle: 'Velocidad, precisión y calidad de corte para lámina y placa industrial',
    tag: 'Corte CNC láser',
    powerTag: '1.5 kW - 12 kW',
    image: 'assets/images/cortadora-4x10-gal-1.jpg',
    description: 'Mesa de trabajo para formato estándar de 5x10 pies (1500 x 3000 mm o superior). Estructura soldada de alta rigidez tratada térmicamente y servomotores de alta dinámica.',
    specsPreview: [
      'Área de trabajo efectiva: 1500 x 3000 mm (Formato 5x10)',
      'Cabezal con autofocus capacitivo y anticolisión',
      'Software CNC CypCut industrial con optimización de nesting',
      'Velocidad de posicionamiento: hasta 100 m/min con aceleración 1.2G'
    ],
    fullSpecs: {
      modelos: 'DATA-CUT 5x10 Pro',
      potencias: '1500W, 3000W, 6000W, hasta 12000W',
      areaCorte: '1500 mm x 3000 mm (Opción a 2000 x 4000 mm)',
      precisionPosicionamiento: '± 0.03 mm',
      precisionRepetitividad: '± 0.02 mm',
      velocidadMaxima: '100 m/min',
      fuenteLaser: 'Fibra óptica Maxphotonics / Raycus / IPG',
      cabezalCorte: 'Raytools / WSX con sensor de seguimiento de altura',
      gasesAsistencia: 'Oxígeno (placa gruesa), Nitrógeno (inoxidable sin rebaba), Aire seco',
      espesores: [
        { material: 'Acero al Carbón', mm: 'Hasta 16 mm (3kW) / 25 mm (6kW)' },
        { material: 'Acero Inoxidable', mm: 'Hasta 10 mm (3kW) / 16 mm (6kW)' },
        { material: 'Aluminio', mm: 'Hasta 8 mm (3kW) / 14 mm (6kW)' },
        { material: 'Latón y Cobre', mm: 'Hasta 5 mm (3kW) / 10 mm (6kW)' }
      ]
    }
  },
  {
    id: 'compresor-tornillo',
    category: 'compresores',
    divisionName: 'DATA Laser',
    divisionLogo: 'assets/images/logo-data-laser.png',
    fichaUrl: 'ficha-compresor-tornillo.html',
    categoryUrl: 'compresores.html',
    name: 'Compresor de Tornillo Rotativo 15 kW / 16 bar',
    subtitle: 'Aire seco y de alta presión especial para corte láser 24/7',
    tag: 'Special For Laser Cutting',
    powerTag: '15 kW · 16 bar',
    image: 'assets/images/compresor-tornillo-studio.jpg',
    description: 'Sistema integrado DATA CNC de 15 kW y 16 bar con compresor de tornillo rotativo, secador refrigerativo con filtros de aceite/partículas y tanque acumulador horizontal para expulsar metal fundido en corte láser.',
    specsPreview: [
      'Módulo 4 en 1: Compresor + Tanque + Secador + Filtros coalescentes',
      'Motor eléctrico de alta eficiencia montado sobre aisladores de vibración',
      'Presión estable de 8 a 16 bar según requerimiento de corte con nitrógeno/aire',
      'Controlador digital inteligente con protección por sobrecarga'
    ],
    fullSpecs: {
      modelos: 'DT-15B / DT-20B / DT-30B Laser Series',
      potencias: '10 HP (7.5 kW) a 50 HP (37 kW)',
      presionTrabajo: '8 bar, 10 bar, hasta 16 bar alta presión para corte láser',
      caudalAire: '0.8 a 4.5 m³/min',
      sistemaFiltrado: 'Etapa dual de filtros coalescentes (0.01 micras) y separador de aceite',
      secadorAire: 'Refrigerativo integrado con punto de rocío de 2°C a 7°C',
      tanqueAlmacenamiento: '300 L / 500 L con válvula de purga automática',
      nivelRuido: '65 ± 2 dB(A) (Gabinete insonorizado)'
    }
  },
  {
    id: 'pintura-hornos',
    category: 'pintura',
    divisionName: 'DATA Laser',
    divisionLogo: 'assets/images/logo-data-laser.png',
    fichaUrl: 'ficha-data-flame.html',
    categoryUrl: 'data-flame.html',
    name: 'Sistema DATA FLAME: Pintura Electrostática, Hornos y Quemadores',
    subtitle: 'Acabados de alta resistencia y curado homogéneo a escala industrial',
    tag: 'Acabados Industriales',
    powerTag: 'Gas / Eléctrico',
    image: 'assets/images/data-flame-gal-frontal.jpg',
    description: 'Línea completa para aplicación de pintura electrostática en polvo y hornos de polimerización. Garantiza una cobertura uniforme sin escurrimientos, con máxima adherencia mecánica y resistencia a la corrosión.',
    specsPreview: [
      'Pistola electrostática con control de cascada de alto voltaje (100 kV)',
      'Cabina de aplicación con recuperación ciclónica o cartuchos de filtro',
      'Horno de polimerización con recirculación de aire caliente forzado',
      'Distribución térmica uniforme (± 3°C) para curado perfecto a 180°C - 200°C'
    ],
    fullSpecs: {
      modelos: 'Data Flame Cabina Serie C + Horno Serie H',
      tipoEnergia: 'Gas LP, Gas Natural o Resistencias Eléctricas modulares',
      dimensionesHorno: 'Desde 2.0 x 1.5 x 2.0 m hasta diseños personalizados a la medida',
      rangoTemperatura: '50°C a 250°C con pirómetro digital programable',
      aislamiento: 'Lana mineral de 100 mm de densidad industrial en paneles tipo sándwich',
      cabinaPintura: 'Acero galvanizado o acero inoxidable con ciclón recuperador de polvo 98%'
    }
  },
  {
    id: 'data-protect',
    category: 'soporte',
    divisionName: 'DATA Laser',
    divisionLogo: 'assets/images/logo-data-laser.png',
    fichaUrl: 'respaldo-tecnico.html',
    categoryUrl: 'index.html#data-protect',
    name: 'Soporte técnico y servicio técnico',
    subtitle: 'Póliza integral, refacciones originales y kit de consumibles en stock CDMX',
    tag: 'Servicio y Consumibles',
    powerTag: 'Cobertura Nacional',
    image: 'assets/images/kit-consumibles-laser.jpg',
    description: 'Programa oficial de respaldo técnico postventa y stock permanente en CDMX: boquillas de cobre, lentes y ventanas de protección selladas, cerámicas de aislamiento, alineador, gafas láser y visita de técnicos certificados.',
    specsPreview: [
      '12 Meses de garantía total de fábrica en componentes clave',
      'Tiempo de respuesta técnica menor a 24 horas',
      'Inventario local en CDMX de consumibles: boquillas, lentes, cerámicas y antorchas',
      'Capacitación inicial presencial para tus operadores al momento de la entrega'
    ],
    fullSpecs: {
      modelos: 'DATA PROTECT Platinum / Gold',
      cobertura: 'República Mexicana con base operativa en CDMX',
      tiemposRespuesta: '< 2 horas soporte remoto / < 24 horas técnico en planta',
      capacitacion: 'Incluida en todos los equipos (operación, software y seguridad láser)',
      stockRefacciones: 'Bodega central con entrega inmediata en CDMX y envíos express al resto del país'
    }
  }
];

const PRODUCTS_DATA_EN = {
  'soldadora-rl-3en1': {
    name: '4-in-2 Laser Welder RL (Water-Cooled)',
    subtitle: 'Welds, cuts, and cleans with integrated chiller and automatic wire feeder',
    tag: 'Fiber Optic / 4-in-2',
    specsPreview: [
      'Applications: Welding, Surface Cleaning & Fine Cutting',
      'High-precision industrial recirculating water chiller cooling',
      'Ergonomic double-wobble torch and automatic wire feeder included'
    ]
  },
  'soldadora-ra-aire': {
    name: 'Laser Welder RA (Air-Cooled)',
    subtitle: 'Ultra-portable, chiller-free, and zero water-fluid maintenance',
    tag: 'Ultra Portable',
    specsPreview: [
      '100% forced-air cooling with zero external water hoses',
      'Up to 60% more compact and lighter than chiller-based units',
      'Ready to operate in seconds, ideal for on-site maintenance'
    ]
  },
  'cortadora-4x10': {
    name: '5x10 Flatbed Laser Cutter',
    subtitle: 'Speed, precision, and cut quality for industrial sheet and plate',
    tag: 'CNC Laser Cutting',
    specsPreview: [
      'Effective working area: 1500 x 3000 mm (5x10 format)',
      'Capacitive autofocus cutting head with anti-collision sensor',
      'Industrial CypCut CNC software with nesting optimization'
    ]
  },
  'compresor-tornillo': {
    name: '15 kW / 16 bar Rotary Screw Compressor',
    subtitle: 'Clean, dry high-pressure air engineered for 24/7 laser cutting',
    tag: 'Special For Laser Cutting',
    specsPreview: [
      '4-in-1 Module: Compressor + Receiver Tank + Dryer + Coalescing Filters',
      'High-efficiency electric motor mounted on vibration isolators',
      'Steady 8 to 16 bar pressure for nitrogen/air laser cutting'
    ]
  },
  'pintura-hornos': {
    name: 'DATA FLAME System: Powder Coating, Ovens & Burners',
    subtitle: 'High-durability finishes and uniform curing at industrial scale',
    tag: 'Industrial Finishing',
    powerTag: 'Gas / Electric',
    specsPreview: [
      'Electrostatic spray gun with 100 kV high-voltage cascade control',
      'Coating booth with 98% cyclone recovery or cartridge filters',
      'Curing oven with forced hot-air recirculation (± 3°C uniformity)'
    ]
  },
  'data-protect': {
    name: 'Technical Support & Service',
    subtitle: 'Comprehensive plan, original spares, and consumables kit stocked in CDMX',
    tag: 'Service & Consumables',
    powerTag: 'Nationwide Coverage',
    specsPreview: [
      '12-month full factory warranty on core laser & CNC components',
      'Technical response time under 24 hours across Mexico',
      'Local CDMX inventory: nozzles, protective lenses, ceramics & torches'
    ]
  }
};

/* ==========================================================================
   Inicialización de Navegación y Header
   ========================================================================== */
function initNavigation() {
  const header = document.querySelector('.site-header');
  const toggleBtn = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-menu');

  function setMenuOpen(isOpen) {
    if (!toggleBtn || !navMenu) return;
    const isEn = getCurrentLang() === 'en';
    navMenu.classList.toggle('open', isOpen);
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    toggleBtn.setAttribute(
      'aria-label',
      isEn
        ? (isOpen ? 'Close navigation menu' : 'Open navigation menu')
        : (isOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación')
    );
    navMenu.inert = window.matchMedia('(max-width: 1100px)').matches && !isOpen;
  }

  document.addEventListener('datacnc:langchange', () => {
    if (toggleBtn) setMenuOpen(toggleBtn.getAttribute('aria-expanded') === 'true');
  });

  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener('click', () => {
      setMenuOpen(toggleBtn.getAttribute('aria-expanded') !== 'true');
    });

    navMenu.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        if (!link.classList.contains('nav-dropdown-trigger')) setMenuOpen(false);
      });
    });

    document.addEventListener('click', event => {
      if (navMenu.classList.contains('open') && !navMenu.contains(event.target) && !toggleBtn.contains(event.target)) {
        setMenuOpen(false);
      }
    });

    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && navMenu.classList.contains('open')) {
        setMenuOpen(false);
        toggleBtn.focus();
      }
    });

    window.addEventListener('resize', () => {
      setMenuOpen(false);
    });
    setMenuOpen(false);
  }

  const dropdownItem = document.querySelector('.has-dropdown');
  const dropdownTrigger = document.querySelector('.nav-dropdown-trigger');
  const dropdownPanel = document.getElementById('equipos-mega-menu');
  function setDropdownOpen(open) {
    if (!dropdownItem || !dropdownTrigger || !dropdownPanel) return;
    dropdownItem.classList.toggle('mobile-open', open);
    dropdownPanel.classList.toggle('is-open', open);
    dropdownPanel.inert = !open;
    dropdownTrigger.setAttribute('aria-expanded', String(open));
  }
  if (dropdownTrigger && dropdownPanel) {
    let hoverCloseTimer = null;
    const isDesktopNav = () => window.matchMedia('(min-width: 1101px)').matches;
    setDropdownOpen(false);
    dropdownTrigger.addEventListener('click', () => setDropdownOpen(dropdownTrigger.getAttribute('aria-expanded') !== 'true'));
    dropdownItem.addEventListener('mouseenter', () => {
      if (!isDesktopNav()) return;
      clearTimeout(hoverCloseTimer);
      setDropdownOpen(true);
    });
    dropdownItem.addEventListener('mouseleave', () => {
      if (!isDesktopNav()) return;
      hoverCloseTimer = setTimeout(() => setDropdownOpen(false), 120);
    });
    dropdownTrigger.addEventListener('keydown', event => {
      if (event.key === 'ArrowDown') {
        event.preventDefault(); setDropdownOpen(true); dropdownPanel.querySelector('a')?.focus();
      }
    });
    document.addEventListener('click', event => { if (!dropdownItem.contains(event.target)) setDropdownOpen(false); });
    dropdownItem.addEventListener('focusout', event => { if (!dropdownItem.contains(event.relatedTarget)) setDropdownOpen(false); });
    dropdownItem.addEventListener('keydown', event => {
      if (event.key === 'Escape') { event.stopPropagation(); setDropdownOpen(false); dropdownTrigger.focus(); }
    });
    toggleBtn?.addEventListener('click', () => { if (!navMenu.classList.contains('open')) setDropdownOpen(false); });
    window.addEventListener('resize', () => setDropdownOpen(false));
  }

  if (header) {
    const links = [...document.querySelectorAll('.nav-link')];
    const sections = [...document.querySelectorAll('main section[id]')];
    const updateHeader = () => {
      header.classList.toggle('scrolled', window.scrollY > 40);
      const offset = header.offsetHeight + 100;
      const current = sections.filter(section => section.getBoundingClientRect().top <= offset).at(-1);
      const currentPath = window.location.pathname.split('/').pop() || 'index.html';
      links.forEach(link => {
        const linkPath = link.getAttribute('href')?.split('#')[0];
        const isCurrentPage = linkPath && (linkPath === currentPath || (currentPath === '' && linkPath === 'index.html'));
        if (isCurrentPage) {
          link.classList.add('active');
          link.setAttribute('aria-current', 'page');
        } else if (sections.length > 0 && link.hash && link.hash !== '#') {
          const active = link.hash === `#${current?.id}`;
          link.classList.toggle('active', active);
        } else {
          link.classList.remove('active');
          link.removeAttribute('aria-current');
        }
      });
    };
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
  }
}

/* ==========================================================================
   Catálogo de Productos y Filtros
   ========================================================================== */
function initProductCatalog() {
  const grid = document.getElementById('products-grid');
  const filterBtns = document.querySelectorAll('.filter-btn');

  if (!grid) return;
  const isHome = document.body.classList.contains('home-page');

  const HOME_CARD_META = {
    'soldadora-rl-3en1': {
      appLabel: 'Soldadura láser',
      title: 'Soldadora Láser 4 en 2 Serie RL',
      desc: 'Suelda, corta y limpia metales con alimentador automático de alambre.',
      facts: [['Potencia', '1500W – 6000W'], ['Refrigeración', 'Chiller de agua']]
    },
    'soldadora-ra-aire': {
      appLabel: 'Soldadura láser',
      title: 'Soldadora Láser RA Portátil',
      desc: 'Montajes en obra y cordones finos en formato compacto.',
      facts: [['Potencia', '800W – 1500W'], ['Refrigeración', 'Aire forzado']]
    },
    'cortadora-4x10': {
      appLabel: 'Corte CNC',
      title: 'Cortadora Láser Cama Plana 5×10',
      desc: 'Lámina y placa metálica con cabezal autofocus y control CypCut.',
      facts: [['Potencia', '1.5 kW – 12 kW'], ['Área útil', '1500 × 3000 mm']]
    },
    'compresor-tornillo': {
      appLabel: 'Aire industrial',
      title: 'Compresor de Tornillo DT-B',
      desc: 'Módulo 4 en 1 con secador refrigerativo para corte láser continuo.',
      facts: [['Potencia', '15 kW (20 HP)'], ['Presión', '16 bar · aire seco']]
    },
    'pintura-hornos': {
      appLabel: 'Acabados térmicos',
      title: 'Sistema DATA FLAME y Quemadores',
      desc: 'Cabinas ciclónicas de pintura en polvo y hornos de polimerización.',
      facts: [['Energía', 'Gas / Eléctrico'], ['Curado', '50°C – 250°C']]
    },
    'data-protect': {
      appLabel: 'Servicio postventa',
      title: 'Soporte técnico y servicio técnico',
      desc: 'Refacciones originales y kit de consumibles en almacén CDMX.',
      facts: [['Garantía', '12 meses'], ['Despacho', 'Inmediato CDMX']]
    }
  };

  const HOME_CARD_META_EN = {
    'soldadora-rl-3en1': {
      appLabel: 'Laser welding',
      title: '4-in-2 Laser Welder RL',
      desc: 'Welds, cuts, and cleans metals with an automatic wire feeder.',
      facts: [['Power', '1500W – 6000W'], ['Cooling', 'Water chiller']]
    },
    'soldadora-ra-aire': {
      appLabel: 'Laser welding',
      title: 'Portable Laser Welder RA',
      desc: 'On-site installations and fine weld seams in a compact frame.',
      facts: [['Power', '800W – 1500W'], ['Cooling', 'Forced air']]
    },
    'cortadora-4x10': {
      appLabel: 'CNC cutting',
      title: '5×10 Flatbed Laser Cutter',
      desc: 'Sheet and plate cutting with autofocus head and CypCut control.',
      facts: [['Power', '1.5 kW – 12 kW'], ['Work area', '1500 × 3000 mm']]
    },
    'compresor-tornillo': {
      appLabel: 'Industrial air',
      title: 'DT-B Screw Compressor',
      desc: '4-in-1 system with refrigerated dryer for continuous laser cutting.',
      facts: [['Power', '15 kW (20 HP)'], ['Pressure', '16 bar · dry air']]
    },
    'pintura-hornos': {
      appLabel: 'Thermal finishing',
      title: 'DATA FLAME System & Burners',
      desc: 'Cyclone powder coating booths and industrial curing ovens.',
      facts: [['Energy', 'Gas / Electric'], ['Curing', '50°C – 250°C']]
    },
    'data-protect': {
      appLabel: 'After-sales service',
      title: 'Technical Support & Service',
      desc: 'Original spare parts and consumables kit stocked in CDMX.',
      facts: [['Warranty', '12 months'], ['Dispatch', 'Same-day CDMX']]
    }
  };

  let currentCategory = 'todos';

  function renderProducts(category = 'todos') {
    currentCategory = category;
    const isEn = getCurrentLang() === 'en';
    grid.innerHTML = '';
    const filtered = category === 'todos' 
      ? PRODUCTS_DATA 
      : PRODUCTS_DATA.filter(p => p.category === category);
    const count = document.getElementById('product-count');
    if (count) {
      if (isHome) {
        const showFilteredCount = category !== 'todos';
        const activeBtn = document.querySelector(`.filter-btn[data-filter="${category}"]`);
        const filterLabel = activeBtn ? activeBtn.textContent.trim().replace(/\s+/g, ' ') : '';
        count.hidden = !showFilteredCount;
        count.textContent = showFilteredCount
          ? (isEn
            ? `${filtered.length} ${filtered.length === 1 ? 'solution' : 'solutions'} in ${filterLabel}`
            : `${filtered.length} ${filtered.length === 1 ? 'solución' : 'soluciones'} en ${filterLabel}`)
          : '';
      } else {
        count.hidden = false;
        count.textContent = isEn
          ? `${filtered.length} ${filtered.length === 1 ? 'available solution' : 'available solutions'} · View equipment details`
          : `${filtered.length} ${filtered.length === 1 ? 'solución disponible' : 'soluciones disponibles'} · Consulta los detalles de cada equipo`;
      }
    }

    if (!isHome && category === 'todos') {
      grid.classList.add('products-bento-grid');
    } else {
      grid.classList.remove('products-bento-grid');
    }

    grid.classList.toggle('is-single-result', !isHome && filtered.length === 1);
    filtered.forEach((product) => {
      const card = document.createElement('article');
      card.className = 'product-card';
      card.setAttribute('data-category', product.category);

      if (isHome) {
        const isService = product.id === 'data-protect' || product.category === 'soporte';
        card.classList.toggle('is-service-card', isService);
        const metaMap = isEn ? HOME_CARD_META_EN : HOME_CARD_META;
        const meta = metaMap[product.id] || {
          appLabel: product.tag,
          title: product.name,
          desc: product.subtitle,
          facts: [[isEn ? 'Capacity' : 'Capacidad', product.powerTag], [isEn ? 'Division' : 'Aplicación', product.divisionName]]
        };
        const factsHtml = meta.facts.map(([label, value]) => `
          <div><dt>${label}</dt><dd>${value}</dd></div>
        `).join('');
        const viewSpecsLabel = isEn ? 'View specs & details →' : 'Ver ficha y especificaciones →';
        const viewAria = `${viewSpecsLabel.replace(' →', '')}: ${meta.title}`;

        card.innerHTML = `
          <div class="product-thumb-wrapper">
            <div class="product-thumb-frame">
              <img class="product-thumb" src="${product.image}" alt="${meta.title}" loading="lazy" decoding="async" />
            </div>
          </div>
          <div class="product-content">
            <span class="product-kicker tech-mono">${meta.appLabel}</span>
            <h3 class="product-title">${meta.title}</h3>
            <p class="product-desc">${meta.desc}</p>
            <dl class="product-quick-facts">${factsHtml}</dl>
            <div class="product-actions">
              <a href="${product.fichaUrl || '#'}" class="btn btn-primary btn-ver-ficha product-card-link" aria-label="${viewAria}">
                ${viewSpecsLabel}
              </a>
            </div>
          </div>
        `;
        grid.appendChild(card);
        return;
      }

      // Asignar clases de Bento Grid asimétrico en páginas internas
      if (category === 'todos') {
        if (product.id === 'soldadora-rl-3en1') {
          card.classList.add('bento-hero-item');
        } else if (product.id === 'cortadora-4x10') {
          card.classList.add('bento-tall-item');
        } else if (product.id === 'data-protect') {
          card.classList.add('bento-wide-item');
        } else {
          card.classList.add('bento-compact-item');
        }
      }

      const enProduct = isEn ? (PRODUCTS_DATA_EN[product.id] || {}) : {};
      const pName = enProduct.name || product.name;
      const pSubtitle = enProduct.subtitle || product.subtitle;
      const pTag = enProduct.tag || product.tag;
      const pPowerTag = enProduct.powerTag || product.powerTag;
      const pSpecs = enProduct.specsPreview || product.specsPreview;

      const specsListHtml = pSpecs.slice(0, 3)
        .map(spec => `
          <li class="product-spec-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
            <span>${spec}</span>
          </li>
        `).join('');

      const divisionBadgeHtml = product.divisionLogo ? `
        <div class="card-division-badge" title="${isEn ? `${product.divisionName} Division` : `División ${product.divisionName}`}">
          <img src="${product.divisionLogo}" alt="${product.divisionName}">
          <span>${product.divisionName}</span>
        </div>
      ` : '';

      const thumbAria = isEn ? `View datasheet for ${pName}` : `Ver ficha de ${pName}`;
      const fichaAria = isEn ? `View technical datasheet: ${pName}` : `Ver ficha técnica: ${pName}`;
      const quoteAria = isEn ? `Quote: ${pName} on WhatsApp` : `Cotizar: ${pName} en WhatsApp`;
      const fichaBtnText = isEn ? 'Technical Sheet' : 'Ficha técnica';
      const quoteBtnText = isEn ? 'Quote' : 'Cotizar';
      const waMsg = isEn
        ? `Hello DATA CNC MX, I would like a quote for: ${pName}`
        : `Hola DATA CNC MX, me interesa cotizar el equipo: ${pName}`;

      card.innerHTML = `
        <div class="product-thumb-wrapper">
          <span class="product-tag">${pTag}</span>
          ${divisionBadgeHtml}
          <span class="product-power-tag">${pPowerTag}</span>
          <a href="${product.fichaUrl || '#'}" class="product-thumb-link" aria-label="${thumbAria}">
            <img class="product-thumb" src="${product.image}" alt="${pName}" loading="lazy" />
          </a>
        </div>
        <div class="product-content">
          <h3 class="product-title"><a href="${product.fichaUrl || '#'}" style="color: inherit;">${pName}</a></h3>
          <p class="product-desc">${pSubtitle}</p>
          <ul class="product-specs-list">
            ${specsListHtml}
          </ul>
          <div class="product-actions">
            <a href="${product.fichaUrl || '#'}" class="btn btn-secondary btn-ver-ficha" aria-label="${fichaAria}">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
              ${fichaBtnText}
            </a>
            <a href="https://wa.me/5215527753215?text=${encodeURIComponent(waMsg)}" target="_blank" rel="noopener" class="btn btn-primary" aria-label="${quoteAria}">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
              ${quoteBtnText}
            </a>
          </div>
        </div>
      `;

      grid.appendChild(card);
    });

    if (!isHome) decorateProductCards();
  }

  // Filtrado al hacer clic
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
      const cat = btn.getAttribute('data-filter');
      renderProducts(cat);
    });
  });

  // Render inicial
  renderProducts('todos');
  document.addEventListener('datacnc:langchange', () => renderProducts(currentCategory));
}

/* ==========================================================================
   Modales (Ficha Técnica y Agenda)
   ========================================================================== */
function openModal(modal, trigger) {
  if (!modal) return;
  modal._trigger = trigger || document.activeElement;
  modal.inert = false;
  modal.setAttribute('aria-hidden', 'false');
  modal._background = [...document.body.children].filter(element => element !== modal && !element.inert && element.tagName !== 'SCRIPT');
  modal._background.forEach(element => { element.inert = true; });
  modal.classList.add('active');
  document.body.classList.add('modal-open');
  modal.querySelector('.modal-close-btn, .lightbox-close-btn')?.focus();
}

function closeModal(modal) {
  if (!modal) return;
  modal.classList.remove('active');
  modal.inert = true;
  modal.setAttribute('aria-hidden', 'true');
  modal._background?.forEach(element => { element.inert = false; });
  if (!document.querySelector('.modal-overlay.active, .lightbox-modal.active')) {
    document.body.classList.remove('modal-open');
  }
  modal._trigger?.focus();
}

function initModals() {
  document.querySelectorAll('.modal-overlay, .lightbox-modal').forEach(modal => {
    modal.inert = true;
    modal.addEventListener('keydown', event => {
      if (event.key !== 'Tab') return;
      const items = modal.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])');
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
  });

  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    const activeModal = document.querySelector('.modal-overlay.active, .lightbox-modal.active');
    if (activeModal) closeModal(activeModal);
  });
}

/* ==========================================================================
   Agendador de Demostraciones en Vivo
   ========================================================================== */
function initDemoScheduler() {
  // Soporte para formulario de demostración en página independiente demostracion.html
  const demoPageForm = document.getElementById('demo-page-form');
  if (demoPageForm) {
    const demoDate = document.getElementById('demo-date');
    if (demoDate) {
      demoDate.min = getShowroomDate();
      demoDate.addEventListener('focus', () => { demoDate.min = getShowroomDate(); });
    }
    demoPageForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const isEn = getCurrentLang() === 'en';
      const name = document.getElementById('demo-name')?.value.trim();
      const phone = document.getElementById('demo-phone')?.value.trim();
      const machineEl = document.getElementById('demo-machine');
      const typeEl = document.getElementById('demo-type');
      const machine = isEn ? (machineEl?.selectedOptions?.[0]?.textContent.trim() || machineEl?.value) : machineEl?.value;
      const type = isEn ? (typeEl?.selectedOptions?.[0]?.textContent.trim() || typeEl?.value) : typeEl?.value;
      const date = document.getElementById('demo-date')?.value;

      const msg = isEn
        ? `Hello DATA CNC MX, I would like to schedule a technical demonstration:\n\n` +
          `• Name: ${name}\n` +
          `• Phone: ${phone}\n` +
          `• Equipment: ${machine}\n` +
          `• Format: ${type}\n` +
          `• Preferred date: ${date}\n\n` +
          `Please confirm availability and time slot.`
        : `Hola DATA CNC MX, deseo agendar una demostración técnica:\n\n` +
          `• Nombre: ${name}\n` +
          `• Teléfono: ${phone}\n` +
          `• Equipo: ${machine}\n` +
          `• Modalidad: ${type}\n` +
          `• Fecha tentativa: ${date}\n\n` +
          `Solicito confirmación de horario y disponibilidad.`;

      const waUrl = `https://wa.me/5215527753215?text=${encodeURIComponent(msg)}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
      showToast(isEn
        ? 'WhatsApp is ready with your request. Send it to coordinate the schedule.'
        : 'WhatsApp está listo con tu solicitud. Envíala para coordinar el horario.');
    });
  }

  const modal = document.getElementById('modal-demo');
  const openBtns = document.querySelectorAll('.btn-open-demo');
  const closeBtn = document.getElementById('close-demo-btn');
  const form = document.getElementById('demo-form');
  const dateInput = document.getElementById('demo_date');

  if (dateInput) {
    dateInput.min = getShowroomDate();
  }

  openBtns.forEach(btn => {
    btn.addEventListener('click', event => {
      event.preventDefault();
      openModal(modal, btn);
    });
  });

  if (closeBtn && modal) {
    closeBtn.addEventListener('click', () => closeModal(modal));
    modal.addEventListener('click', event => {
      if (event.target === modal) closeModal(modal);
    });
  }

  if (form) {
    form.addEventListener('submit', event => {
      event.preventDefault();
      const isEn = getCurrentLang() === 'en';
      const nombre = form.elements.demo_name.value.trim();
      const telefono = form.elements.demo_phone.value.trim();
      const maquina = form.elements.demo_machine.value;
      const modalidad = form.elements.demo_type.value;
      const fecha = form.elements.demo_date.value || (isEn ? 'TBD' : 'Por definir');
      const text = isEn
        ? `Hello DATA CNC MX, I would like to request a demonstration:\n- Name: ${nombre}\n- Phone: ${telefono}\n- Equipment: ${maquina}\n- Format: ${modalidad}\n- Preferred date: ${fecha}`
        : `Hola DATA CNC MX, deseo solicitar una demostración:\n- Nombre: ${nombre}\n- Teléfono: ${telefono}\n- Equipo: ${maquina}\n- Modalidad: ${modalidad}\n- Fecha tentativa: ${fecha}`;

      window.open(`https://wa.me/5215527753215?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
      showToast(isEn
        ? 'WhatsApp is ready with your request. Send it from the chat to confirm the schedule.'
        : 'WhatsApp está listo con tu solicitud. Envíala desde la conversación para confirmar el horario.');
    });
  }
}

/* ==========================================================================
   Formulario de Contacto y Cotización Principal
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('main-contact-form');
  if (form) {
    form.addEventListener('submit', event => {
      event.preventDefault();
      const isEn = getCurrentLang() === 'en';
      const nombre = form.elements.name ? form.elements.name.value.trim() : '';
      const empresa = form.elements.company ? form.elements.company.value.trim() : '';
      const email = form.elements.email ? form.elements.email.value.trim() : '';
      const phone = form.elements.phone ? form.elements.phone.value.trim() : '';
      const stateEl = form.elements.state;
      const machineEl = form.elements.product_interest || form.elements.machine;
      const estado = stateEl
        ? (stateEl.value ? (isEn ? (stateEl.selectedOptions?.[0]?.textContent.trim() || stateEl.value) : stateEl.value) : (isEn ? 'TBD' : 'Por definir'))
        : (isEn ? 'TBD' : 'Por definir');
      const maquina = machineEl
        ? (isEn ? (machineEl.selectedOptions?.[0]?.textContent.trim() || machineEl.value || 'General') : (machineEl.value || 'General'))
        : 'General';
      const mensaje = form.elements.message ? (form.elements.message.value.trim() || (isEn ? 'No additional details' : 'Sin detalles adicionales')) : (isEn ? 'No additional details' : 'Sin detalles adicionales');
      const text = isEn
        ? `Hello DATA CNC MX, I am requesting a quote from the website:\n- Name: ${nombre}${empresa ? '\n- Company: ' + empresa : ''}\n- Phone: ${phone}\n- Email: ${email || 'Not provided'}\n- State: ${estado}\n- Equipment of interest: ${maquina}\n- Project: ${mensaje}`
        : `Hola DATA CNC MX, solicito una cotización desde la página web:\n- Nombre: ${nombre}${empresa ? '\n- Empresa: ' + empresa : ''}\n- Teléfono: ${phone}\n- Correo: ${email || 'No proporcionado'}\n- Estado: ${estado}\n- Equipo de interés: ${maquina}\n- Proyecto: ${mensaje}`;

      window.open(`https://wa.me/5215527753215?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
      showToast(isEn
        ? 'WhatsApp is ready with your request. Send it from the chat to connect with sales.'
        : 'WhatsApp está listo con tu solicitud. Envíala desde la conversación para contactar a ventas.');
    });
  }

  const quickForm = document.getElementById('quick-quote-form');
  if (quickForm) {
    quickForm.addEventListener('submit', event => {
      event.preventDefault();
      if (!quickForm.reportValidity()) return;
      const isEn = getCurrentLang() === 'en';
      const nombre = quickForm.elements.name?.value.trim() || '';
      const phone = quickForm.elements.phone?.value.trim() || '';
      const machine = quickForm.elements.machine?.value || 'General';
      const state = quickForm.elements.state?.value.trim() || (isEn ? 'TBD' : 'Por definir');
      const text = isEn
        ? `Hello DATA CNC MX, I would like a quick quote from the homepage:\n- Name: ${nombre}\n- Phone/WhatsApp: ${phone}\n- Equipment: ${machine}\n- City/State: ${state}`
        : `Hola DATA CNC MX, solicito cotización rápida desde la página principal:\n- Nombre: ${nombre}\n- Teléfono/WhatsApp: ${phone}\n- Equipo de interés: ${machine}\n- Ciudad/Estado: ${state}`;

      window.open(`https://wa.me/5215527753215?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
      showToast(isEn ? 'WhatsApp is ready with your quote request.' : 'WhatsApp está listo con tu solicitud de cotización.');
    });
  }
}

/* ==========================================================================
   Efectos de Scroll y Notificaciones Toast
   ========================================================================== */
function initScrollEffects() {
  // Smooth scroll para todos los enlaces internos
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const targetElem = document.querySelector(targetId);
      if (targetElem) {
        e.preventDefault();
        history.pushState(null, '', targetId);
        targetElem.setAttribute('tabindex', '-1');
        targetElem.focus({ preventScroll: true });
        targetElem.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
      }
    });
  });
}

function showToast(message) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    container.setAttribute('role', 'status');
    container.setAttribute('aria-live', 'polite');
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
    <span>${message}</span>
  `;

  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}


/* ==========================================================================
   Galería Interactiva Multimedia (Fotos, Video Operativo y Zoom Lightbox)
   ========================================================================== */
function initVisitsGallery() {
  const lightbox = document.getElementById('visits-lightbox');
  if (!lightbox) return;

  const lightboxImage = lightbox.querySelector('img');
  const resetZoom = initVisitsPhotoZoom(lightbox, lightboxImage);

  document.querySelectorAll('.visits-gallery .visits-photo').forEach(photo => {
    photo.addEventListener('click', event => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      lightboxImage.src = photo.href;
      lightboxImage.alt = photo.querySelector('img').alt;
      resetZoom();
      openModal(lightbox, photo);
    });
  });

  lightbox.querySelector('.lightbox-close-btn').addEventListener('click', () => closeModal(lightbox));
  lightbox.addEventListener('click', event => {
    if (event.target === lightbox) closeModal(lightbox);
  });
}

function initVisitsPhotoZoom(lightbox, image) {
  const zoomIn = lightbox.querySelector('[data-visits-zoom="in"]');
  const zoomOut = lightbox.querySelector('[data-visits-zoom="out"]');
  const maxZoom = 4;
  const buttonStep = 0.25;
  let scale = 1;
  let x = 0;
  let y = 0;
  let pan = null;

  function renderZoom() {
    // Keep the fitted photo area covered as the enlarged image moves.
    const limitX = image.offsetWidth * (scale - 1) / 2;
    const limitY = image.offsetHeight * (scale - 1) / 2;
    x = Math.max(-limitX, Math.min(limitX, x));
    y = Math.max(-limitY, Math.min(limitY, y));
    image.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
  }

  function stopPan(event) {
    if (!pan || (event && event.pointerId !== pan.pointerId)) return;
    const pointerId = pan.pointerId;
    pan = null;
    image.classList.remove('is-panning');
    if (image.hasPointerCapture(pointerId)) image.releasePointerCapture(pointerId);
  }

  function setZoom(nextScale, anchorX = 0, anchorY = 0) {
    const zoom = Math.max(1, Math.min(maxZoom, nextScale));
    const ratio = zoom / scale;
    x = anchorX + (x - anchorX) * ratio;
    y = anchorY + (y - anchorY) * ratio;
    scale = zoom;

    if (scale === 1) stopPan();
    image.classList.toggle('is-zoomed', scale > 1);
    zoomIn.setAttribute('aria-disabled', String(scale === maxZoom));
    zoomOut.setAttribute('aria-disabled', String(scale === 1));
    renderZoom();
  }

  zoomIn.addEventListener('click', () => setZoom(scale + buttonStep));
  zoomOut.addEventListener('click', () => setZoom(scale - buttonStep));

  image.addEventListener('wheel', event => {
    if (event.ctrlKey || event.metaKey || event.deltaY === 0) return;
    event.preventDefault();
    const { left, top, width, height } = lightbox.getBoundingClientRect();
    let wheelDistance = event.deltaY;
    if (event.deltaMode === WheelEvent.DOM_DELTA_LINE) wheelDistance *= 16;
    if (event.deltaMode === WheelEvent.DOM_DELTA_PAGE) wheelDistance *= height;
    setZoom(
      scale * Math.exp(-wheelDistance * 0.002),
      event.clientX - left - width / 2,
      event.clientY - top - height / 2
    );
  }, { passive: false });

  image.addEventListener('pointerdown', event => {
    if (scale === 1 || !event.isPrimary || event.button !== 0) return;
    event.preventDefault();
    pan = { pointerId: event.pointerId, x: event.clientX, y: event.clientY };
    image.setPointerCapture(event.pointerId);
    image.classList.add('is-panning');
  });

  image.addEventListener('pointermove', event => {
    if (!pan || event.pointerId !== pan.pointerId) return;
    x += event.clientX - pan.x;
    y += event.clientY - pan.y;
    pan.x = event.clientX;
    pan.y = event.clientY;
    renderZoom();
  });

  image.addEventListener('pointerup', stopPan);
  image.addEventListener('pointercancel', stopPan);
  image.addEventListener('lostpointercapture', stopPan);
  new ResizeObserver(renderZoom).observe(image);

  return () => setZoom(1);
}

function initProductGallery() {
  const galleries = document.querySelectorAll('.product-gallery');
  if (!galleries.length) return;

  const lightbox = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close-btn');
  let activeLightboxGallery = null;

  function openLightbox(item, triggerEl, galleryApi) {
    if (!lightbox || !lightboxImg || !item) return;
    const isEn = getCurrentLang() === 'en';
    activeLightboxGallery = galleryApi || null;
    lightboxImg.src = item.zoomSrc || item.src;
    lightboxImg.alt = item.alt || (isEn ? 'Zoomed equipment image' : 'Imagen ampliada de equipo');
    openModal(lightbox, triggerEl);
  }

  function closeLightbox() {
    activeLightboxGallery = null;
    closeModal(lightbox);
  }

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('active')) return;
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowRight' && activeLightboxGallery) {
        activeLightboxGallery.step(1, true);
      } else if (e.key === 'ArrowLeft' && activeLightboxGallery) {
        activeLightboxGallery.step(-1, true);
      }
    });
    let lbTouchX = 0;
    lightbox.addEventListener('touchstart', (e) => {
      lbTouchX = e.changedTouches[0]?.clientX || 0;
    }, { passive: true });
    lightbox.addEventListener('touchend', (e) => {
      if (!activeLightboxGallery || !lightbox.classList.contains('active')) return;
      const dx = (e.changedTouches[0]?.clientX || 0) - lbTouchX;
      if (Math.abs(dx) >= 40) {
        activeLightboxGallery.step(dx < 0 ? 1 : -1, true);
      }
    }, { passive: true });
  }

  function extractImageId(url) {
    if (!url) return '';
    const match = url.match(/\/([^/?#]+?)(?:-\d+)?\.(?:webp|jpe?g|png)(?:[?#].*)?$/i);
    return match ? match[1] : url;
  }

  galleries.forEach((gallery) => {
    const viewport = gallery.querySelector('.gallery-main-viewport');
    const mainImg = gallery.querySelector('#main-gallery-img, .gallery-main-img') || document.getElementById('main-gallery-img');
    const mainVideo = gallery.querySelector('#main-gallery-video, video.gallery-main-media') || document.getElementById('main-gallery-video');
    const badge = gallery.querySelector('#gallery-media-type-badge, .gallery-media-type-badge');
    const zoomBtn = gallery.querySelector('#gallery-zoom-btn, .gallery-zoom-trigger');
    const thumbsStrip = gallery.querySelector('.gallery-thumbs-strip');
    const thumbBtns = Array.from(gallery.querySelectorAll('.gallery-thumb-btn'));
    if (!thumbBtns.length) return;

    // Single source of truth built from each gallery item
    const items = thumbBtns.map((btn, index) => {
      const thumbImg = btn.querySelector('img');
      const src = btn.getAttribute('data-src') || '';
      const srcset = btn.getAttribute('data-srcset') || '';
      const sizes = btn.getAttribute('data-sizes') || '';
      const zoomSrc = btn.getAttribute('data-zoom-src') || src;
      const alt = thumbImg?.getAttribute('alt') || btn.getAttribute('aria-label') || '';
      const label = btn.querySelector('.thumb-label')?.textContent?.trim() || '';
      const category = btn.getAttribute('data-category') || 'Equipo principal';
      const type = btn.getAttribute('data-type') || 'image';
      const id = btn.getAttribute('data-id') || extractImageId(src) || `item-${index}`;
      return {
        index,
        id,
        type,
        thumbSrc: thumbImg?.getAttribute('src') || src,
        src,
        srcset,
        sizes,
        zoomSrc,
        alt,
        label,
        category,
        btn
      };
    });

    if (items.length <= 1) {
      gallery.classList.add('is-single');
    }

    // Build category filter pills when there are 2+ distinct categories
    const distinctCategories = Array.from(new Set(items.map(i => i.category)));
    let activeCategory = 'ALL';
    if (thumbsStrip && distinctCategories.length >= 2 && !gallery.querySelector('.gallery-categories-bar')) {
      const catBar = document.createElement('div');
      catBar.className = 'gallery-categories-bar';
      catBar.setAttribute('role', 'group');
      catBar.setAttribute('aria-label', 'Filtrar galería por categoría');

      const allPill = document.createElement('button');
      allPill.type = 'button';
      allPill.className = 'gallery-cat-pill active';
      allPill.dataset.cat = 'ALL';
      allPill.textContent = `Todas (${items.length})`;
      catBar.appendChild(allPill);

      distinctCategories.forEach((cat) => {
        const count = items.filter(i => i.category === cat).length;
        const pill = document.createElement('button');
        pill.type = 'button';
        pill.className = 'gallery-cat-pill';
        pill.dataset.cat = cat;
        pill.textContent = `${cat} (${count})`;
        catBar.appendChild(pill);
      });

      catBar.addEventListener('click', (e) => {
        const pill = e.target.closest('.gallery-cat-pill');
        if (!pill) return;
        activeCategory = pill.dataset.cat || 'ALL';
        catBar.querySelectorAll('.gallery-cat-pill').forEach(p => p.classList.toggle('active', p === pill));
        items.forEach((it) => {
          const hidden = activeCategory !== 'ALL' && it.category !== activeCategory;
          it.btn.classList.toggle('is-hidden-cat', hidden);
        });
        if (activeCategory !== 'ALL' && items[activeIndex]?.category !== activeCategory) {
          const firstMatch = items.find(it => it.category === activeCategory);
          if (firstMatch) selectGalleryItem(firstMatch.index);
        }
      });

      gallery.insertBefore(catBar, thumbsStrip);
    }

    let prevBtn = gallery.querySelector('.gallery-nav-btn--prev');
    let nextBtn = gallery.querySelector('.gallery-nav-btn--next');
    if (viewport && items.length > 1 && !prevBtn && !nextBtn) {
      const isEn = getCurrentLang() === 'en';
      prevBtn = document.createElement('button');
      prevBtn.type = 'button';
      prevBtn.className = 'gallery-nav-btn gallery-nav-btn--prev';
      prevBtn.setAttribute('aria-label', isEn ? 'Previous image' : 'Imagen anterior');
      prevBtn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="15 18 9 12 15 6"></polyline></svg>';

      nextBtn = document.createElement('button');
      nextBtn.type = 'button';
      nextBtn.className = 'gallery-nav-btn gallery-nav-btn--next';
      nextBtn.setAttribute('aria-label', isEn ? 'Next image' : 'Siguiente imagen');
      nextBtn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>';

      viewport.appendChild(prevBtn);
      viewport.appendChild(nextBtn);
    }

    let activeIndex = Math.max(0, items.findIndex(it => it.btn.classList.contains('active')));
    let selectionToken = 0;

    function updateBadge(item) {
      if (!badge || !item) return;
      const pos = `${item.index + 1}/${items.length}`;
      const catPrefix = distinctCategories.length >= 2 ? `${item.category} · ` : '';
      badge.textContent = `${pos} · ${catPrefix}${item.label || item.id}`;
    }

    function selectGalleryItem(index, options = {}) {
      const item = items[index];
      if (!item) return;
      const { syncLightbox = false, scrollThumb = true } = options;
      const token = ++selectionToken;
      activeIndex = item.index;

      items.forEach((it) => {
        const isSelected = it.index === activeIndex;
        it.btn.classList.toggle('active', isSelected);
        it.btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
        it.btn.setAttribute('aria-current', isSelected ? 'true' : 'false');
      });

      if (scrollThumb) {
        item.btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
      }

      if (mainVideo) {
        mainVideo.pause();
        mainVideo.hidden = true;
        mainVideo.style.display = 'none';
      }

      if (mainImg) {
        mainImg.style.display = 'block';
        mainImg.setAttribute('data-image-id', item.id);
        mainImg.alt = item.alt;

        if (item.srcset) {
          mainImg.setAttribute('srcset', item.srcset);
        } else {
          mainImg.removeAttribute('srcset');
        }

        if (item.sizes) {
          mainImg.setAttribute('sizes', item.sizes);
        } else {
          mainImg.removeAttribute('sizes');
        }

        if (item.zoomSrc) {
          mainImg.setAttribute('data-zoom-src', item.zoomSrc);
        } else {
          mainImg.removeAttribute('data-zoom-src');
        }

        mainImg.src = item.src;

        if (typeof mainImg.decode === 'function') {
          mainImg.decode().catch(() => {}).finally(() => {
            if (token !== selectionToken) return;
            if (syncLightbox && lightboxImg && lightbox?.classList.contains('active')) {
              lightboxImg.src = item.zoomSrc || item.src;
              lightboxImg.alt = item.alt;
            }
          });
        } else if (syncLightbox && lightboxImg && lightbox?.classList.contains('active')) {
          lightboxImg.src = item.zoomSrc || item.src;
          lightboxImg.alt = item.alt;
        }
      }

      updateBadge(item);
      if (zoomBtn) zoomBtn.style.display = 'inline-flex';
    }

    function step(delta, syncLightbox = false) {
      const visibleItems = activeCategory === 'ALL'
        ? items
        : items.filter(it => it.category === activeCategory);
      if (visibleItems.length <= 1) return;
      const currentVisiblePos = Math.max(0, visibleItems.findIndex(it => it.index === activeIndex));
      const nextVisiblePos = (currentVisiblePos + delta + visibleItems.length) % visibleItems.length;
      selectGalleryItem(visibleItems[nextVisiblePos].index, { syncLightbox });
    }

    const galleryApi = { step };

    document.addEventListener('datacnc:langchange', () => {
      const isEn = getCurrentLang() === 'en';
      if (prevBtn) prevBtn.setAttribute('aria-label', isEn ? 'Previous image' : 'Imagen anterior');
      if (nextBtn) nextBtn.setAttribute('aria-label', isEn ? 'Next image' : 'Siguiente imagen');
      updateBadge(items[activeIndex]);
    });

    items.forEach((item) => {
      item.btn.addEventListener('click', () => selectGalleryItem(item.index));
    });

    if (prevBtn) prevBtn.addEventListener('click', () => step(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => step(1));

    gallery.setAttribute('tabindex', '0');
    gallery.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        step(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        step(-1);
      }
    });

    if (viewport && items.length > 1) {
      let touchStartX = 0;
      viewport.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0]?.clientX || 0;
      }, { passive: true });
      viewport.addEventListener('touchend', (e) => {
        const dx = (e.changedTouches[0]?.clientX || 0) - touchStartX;
        if (Math.abs(dx) >= 40) {
          step(dx < 0 ? 1 : -1);
        }
      }, { passive: true });
    }

    if (zoomBtn) {
      zoomBtn.addEventListener('click', () => {
        if (mainImg && mainImg.style.display !== 'none') {
          openLightbox(items[activeIndex], zoomBtn, galleryApi);
        }
      });
    }

    if (mainImg) {
      mainImg.addEventListener('click', () => {
        openLightbox(items[activeIndex], mainImg, galleryApi);
      });
    }

    // Initialize synchronously from single source of truth without scrolling page
    selectGalleryItem(activeIndex, { scrollThumb: false });
  });
}

const FORM_PRODUCT_VALUES = {
 'soldadora-rl-3en1': ['Soldadora Láser 4 en 2 Serie RL', 'Soldadora Láser 4 en 2 Serie RL (1500W - 6000W)'],
 'soldadora-ra-aire': ['Soldadora Láser RA Portátil', 'Soldadora Láser RA Portátil (800W - 1500W)'],
 'cortadora-4x10': ['Cortadora Láser 5x10', 'Cortadora Láser Cama Plana 5x10 (1.5 kW - 12 kW)'],
 'compresor-tornillo': ['Compresor de Tornillo', 'Compresor de Tornillo Rotativo (10 - 50 HP)'],
 'pintura-hornos': ['Línea DATA FLAME', 'Sistema DATA FLAME Pintura, Horno y Quemadores'],
 'data-protect': ['', 'Consumibles y Póliza DATA PROTECT']
};
function getShowroomDate(now = new Date()) {
 const parts = new Intl.DateTimeFormat('en-US', {timeZone:'America/Mexico_City',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now);
 const value = type => parts.find(p => p.type === type).value;
 return `${value('year')}-${value('month')}-${value('day')}`;
}
function initProductJourney() {
 const currentProduct = PRODUCTS_DATA.find(p => p.fichaUrl === location.pathname.split('/').pop());
 if (currentProduct && currentProduct.fichaUrl.startsWith('ficha-')) {
  const demoUrl = `demostracion.html?equipo=${encodeURIComponent(currentProduct.id)}#demo-page-form`;
  document.querySelectorAll('a[href="contacto.html"]').forEach(a => { a.href = `contacto.html?equipo=${encodeURIComponent(currentProduct.id)}#main-contact-form`; });
  document.querySelectorAll('a[href="demostracion.html"], a[href="index.html#demostracion"]').forEach(a => { a.href = demoUrl; });
  let mobileNav = document.querySelector('.mobile-product-actions');
  if (!mobileNav) {
   mobileNav = document.createElement('nav');
   mobileNav.className = 'mobile-product-actions';
   const quote = document.createElement('a');
   quote.className = 'btn btn-primary';
   quote.target = '_blank';
   quote.rel = 'noopener';
   const demo = document.createElement('a');
   demo.className = 'btn btn-secondary';
   demo.href = demoUrl;
   mobileNav.append(quote, demo);
   document.querySelector('main').after(mobileNav);
   document.body.classList.add('has-product-actions');
  }
  const updateMobileActionsLang = () => {
   const isEn = getCurrentLang() === 'en';
   const productName = isEn ? (PRODUCTS_DATA_EN[currentProduct.id]?.name || currentProduct.name) : currentProduct.name;
   mobileNav.setAttribute('aria-label', isEn ? `Actions for ${productName}` : `Acciones para ${productName}`);
   const quoteLink = mobileNav.querySelector('a.btn-primary');
   const demoLink = mobileNav.querySelector('a.btn-secondary');
   if (quoteLink) {
    quoteLink.textContent = isEn ? 'Quote equipment' : 'Cotizar equipo';
    const waText = isEn
     ? `Hello DATA CNC MX, I would like a quote for ${productName}.`
     : `Hola DATA CNC MX, me interesa cotizar ${productName}.`;
    quoteLink.href = `https://wa.me/5215527753215?text=${encodeURIComponent(waText)}`;
   }
   if (demoLink) {
    demoLink.textContent = isEn ? 'Request demo' : 'Solicitar demo';
   }
  };
  updateMobileActionsLang();
  document.addEventListener('datacnc:langchange', updateMobileActionsLang);
 }
 const product = FORM_PRODUCT_VALUES[new URLSearchParams(location.search).get('equipo')];
 if (product) {
  const demo = document.getElementById('demo-machine');
  const contact = document.getElementById('product_interest');
  if (demo) demo.value = product[0];
  if (contact) contact.value = product[1];
 }
 const title = document.getElementById('calc-result-title');
 title?.setAttribute('aria-live', 'polite');
}
function decorateProductCards() {
 if (document.body.classList.contains('home-page')) return;
 const isEn = getCurrentLang() === 'en';
 const shortSystemByProduct = {
  'soldadora-rl-3en1': isEn ? 'Chiller + wire feeder' : 'Chiller + alimentador',
  'soldadora-ra-aire': isEn ? 'Forced air (chiller-free)' : 'Aire forzado (sin chiller)',
  'cortadora-4x10': isEn ? 'Autofocus head + CypCut' : 'Cabezal autofocus + CypCut',
  'compresor-tornillo': isEn ? 'Dryer + 16 bar tank' : 'Secador + tanque 16 bar',
  'pintura-hornos': isEn ? 'Cyclone booth + oven' : 'Cabina ciclónica + horno',
  'data-protect': isEn ? 'CDMX stock + engineers' : 'Stock CDMX + técnicos'
 };
 const shortPowerByProduct = {
  'soldadora-rl-3en1': isEn ? '220V Split / 3-Phase' : '220V Bifásico / Trifásico',
  'soldadora-ra-aire': isEn ? '220V Single / Split-Phase' : '220V Monofásico / Bifásico',
  'cortadora-4x10': isEn ? 'Industrial 3-Phase' : 'Industrial Trifásico',
  'compresor-tornillo': isEn ? '15 kW · 24/7 Operation' : '15 kW · Operación 24/7',
  'pintura-hornos': isEn ? 'LP / Natural Gas / Electric' : 'Gas LP / Natural / Eléctrico',
  'data-protect': isEn ? 'Nationwide Coverage' : 'Cobertura Nacional'
 };
 const applicationMap = isEn
  ? { soldadura: 'Welding', corte: 'Sheet Cutting', compresores: 'Industrial Air', pintura: 'Coating & Curing', soporte: 'Service & Consumables' }
  : { soldadura: 'Soldadura', corte: 'Corte de lámina', compresores: 'Aire industrial', pintura: 'Pintura y curado', soporte: 'Servicio y consumibles' };
 document.querySelectorAll('.product-card').forEach(card => {
  const link = card.querySelector('a[href^="ficha-"], a[href="respaldo-tecnico.html"]');
  const product = PRODUCTS_DATA.find(p => p.fichaUrl === link?.getAttribute('href'));
  const content = card.querySelector('.product-content');
  if (!content) return;
  if (!card.querySelector('.product-labels')) {
   const labels = document.createElement('div'); labels.className = 'product-labels';
   card.querySelectorAll('.product-tag, .card-division-badge, .product-power-tag').forEach(tag => labels.appendChild(tag));
   content.prepend(labels);
  }
  if (!product) return;
  const capacityVal = isEn ? (PRODUCTS_DATA_EN[product.id]?.powerTag || product.powerTag) : product.powerTag;
  const application = applicationMap[product.category];
  const system = shortSystemByProduct[product.id] || (isEn ? 'Technical support' : 'Respaldo técnico');
  const supply = shortPowerByProduct[product.id] || (isEn ? 'Inquire by model' : 'Consultar por modelo');
  const facts = isEn
   ? [['Capacity', capacityVal], ['Application', application], ['System', system], ['Operation', supply]]
   : [['Capacidad', capacityVal], ['Aplicación', application], ['Sistema', system], ['Operación', supply]];
  let dl = card.querySelector('.product-quick-facts');
  if (!dl) {
   dl = document.createElement('dl');
   dl.className = 'product-quick-facts';
   content.querySelector('.product-desc')?.after(dl);
  }
  dl.innerHTML = '';
  facts.forEach(([label, value]) => {
   const row = document.createElement('div');
   const dt = document.createElement('dt');
   const dd = document.createElement('dd');
   dt.textContent = label;
   dd.textContent = value;
   row.append(dt, dd);
   dl.appendChild(row);
  });
 });
}
document.addEventListener('datacnc:langchange', decorateProductCards);
