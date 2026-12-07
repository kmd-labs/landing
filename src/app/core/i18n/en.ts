import { Dict } from "./i18n.types";
import { buildProjects } from "../config/projects.data";

export const EN: Dict = {
  htmlLang: "en",
  docTitle:
    "KMD Labs · Interactive Data Visualization & Scientific Engineering",
  appName: "Laboratory",
  langName: "English",

  // Top HUD & Navigation
  changeLanguage: "Language",
  settingsTitle: "Settings",
  settingsAria: "Open Settings",
  themeLabel: "Appearance",
  themeAuto: "Match system",
  themeLight: "Light",
  themeDark: "Dark",
  close: "Close",
  scrollToTopAria: "Return to interactive simulation",
  navPortfolio: "Portfolio",
  navSpecialities: "Specialities",
  navTeam: "Team",
  navContact: "Contact",
  navOpenSource: "Open Source",
  menuOpenAria: "Open navigation menu",
  menuCloseAria: "Close navigation menu",

  // Hero Section
  heroKicker: "KMD LABS · EARTH OBSERVATION & CARTOGRAPHY",
  heroTitle: "Scientific Data Visualization &",
  heroHighlight: "Geospatial Engineering",
  heroSubtitle:
    "Transforming your complex data into beautiful and interactive applications.",
  heroPrimaryCta: "Explore Observatory",
  heroSecondaryCta: "Initiate Contact",
  heroInteractionHint:
    "Cyclone eye centered observatory: mesoscale vortex core, eyewall streamline circulation & ocean dynamics telemetry",
  heroDataSource: "NOAA meteorological data: wind & water",
  telemetryLiveBadge: "LIVE",
  telemetrySourceLabel: "NOAA meteorological data: wind & water",
  telemetrySourceShort: "NOAA meteo data",
  telemetrySourceUrl: "https://www.noaa.gov/",
  telemetrySourceTitle:
    "National Oceanic and Atmospheric Administration (NOAA)",
  showMore: "Show more",
  showMoreAria: "Scroll down to explore KMD Labs portfolio and observatory",

  // Live Hero Telemetry
  telemetryLatLon: "OBSERVATORY LAT/LON",
  telemetryVelocity: "OCEAN WAVE HEIGHT",
  telemetryVorticity: "DOMINANT SWELL / DYNAMICS",
  telemetryAnomaly: "WATER TEMPERATURE",
  telemetryRegime: "CIRCULATION REGIME",
  telemetryParticles: "ACTIVE STREAMLINES",
  thermalScaleCold: "-3.0°C (Cold Water)",
  thermalScaleWarm: "+3.0°C (Warm Water)",
  velocityScaleSlow: "0.5m Calm Drift",
  velocityScaleFast: "8.5m+ Storm Swell",
  regimeLaminar: "Laminar Streamline Flow",
  regimeTransition: "Wave Instability & Meanders",
  regimeRollup: "Vortex Roll-Up Zone",
  regimeVortex: "Turbulent Vortex Street",
  regimeMeander: "Prevailing Westerly Flow",
  regimeColdCoreRing: "Cyclonic Low-Pressure Vortex",
  regimeWarmCoreRing: "Anticyclonic Subtropical High",
  regimeWakeEddy: "Turbulent Wake & Reverse Flow",
  regimeRossbyWave: "Rossby Wave Undulation",
  regimeTradeWinds: "Trade Winds (Easterlies)",
  regimeWesterlies: "Prevailing Westerlies (Roaring Forties)",
  regimePolarVortex: "Circumpolar Vortex / Polar Easterlies",
  regimeDoldrums: "ITCZ / Equatorial Doldrums",
  regimeJetStream: "Subtropical Jet Stream",
  telemetryLiveWind: "DAILY OPEN-METEO TELEMETRY",
  telemetryUpdatedDaily: "Updated daily at 00:00 UTC",
  canvasLabelGulfStream: "LAMINAR INFLOW",
  canvasLabelMeanderPinch: "SHEAR INSTABILITY",
  canvasLabelColdCoreRing: "COHERENT VORTEX CORE",
  canvasLabelWakeReverse: "REVERSE FLOW & EDGE SWIRLS",
  canvasStageLaminar: "01 LAMINAR",
  canvasStageTransition: "02 UNDULATION",
  canvasStageRollup: "03 ROLL-UP",
  canvasStageVortex: "04 VORTEX STREET",

  // Portfolio Section
  portfolioKicker: "OBSERVATORY ARCHIVE",
  portfolioTitle: "Flagship Interactive Applications",
  portfolioLead:
    "Scientific geovisualizations, Earth observation pipelines, and spatial simulations built on authoritative satellite, oceanographic, and topographic datasets.",
  launchApp: "Launch Visualization",
  viewRepository: "GitHub",
  portfolioPrevAria: "Previous project",
  portfolioNextAria: "Next project",
  portfolioSelectAria: "Select project",
  projects: buildProjects([
    {
      id: "nasa-wildfires",
      shortTitle: "Wildfires",
      title: "NASA Wildfires · MODIS & VIIRS Harmonization",
      subtitle:
        "2026 NASA Space Apps Challenge · 25+ years of drift-corrected active-fire detections on one scale",
      description:
        "Scientifically validated Burning Activity Calendar and Earth observation analytics platform reconciling MODIS (Terra & Aqua, 1 km) and VIIRS (Suomi NPP, NOAA-20 & NOAA-21, 375 m) active-fire detections from November 2000 onward. Eliminates the 2012 sensor-entry jump via H3 spatiotemporal harmonization and MODIS orbit-drift modeling.",
      metrics: [
        { label: "THEME", value: "Earth Observation & Wildfires" },
        { label: "DATA SOURCE", value: "NASA FIRMS · MODIS · VIIRS" },
      ],
      tags: [
        "NASA Space Apps",
        "MODIS & VIIRS",
        "Active Fires",
        "2D/3D Globe",
      ],
      secondaryLabel: "NASA Space Apps",
    },
    {
      id: "wrovis",
      shortTitle: "wroVIS",
      title: "wroVIS · Interactive 3D Map of Wrocław",
      subtitle:
        "3D urban buildings, bridges, tram network, 15-minute walking reach & district rankings",
      description:
        "Interactive urban geovisualization of Wrocław built on OpenStreetMap and OpenFreeMap vector tiles with MapLibre GL JS and PMTiles. Explores 3D building heights and functions, Odra bridges, tram and cycleway networks, walking-time isochrones, and multi-metric district rankings.",
      metrics: [
        { label: "THEME", value: "Urban GIS & Cartography" },
        { label: "DATA SOURCE", value: "OpenStreetMap · OpenFreeMap" },
      ],
      tags: [
        "3D Buildings",
        "Wrocław",
        "Tram Network",
        "MapLibre GL",
      ],
    },
    {
      id: "el-nino",
      shortTitle: "El Niño",
      title: "El Niño · Southern Oscillation (ENSO)",
      subtitle:
        "3D Pacific thermocline variability, Walker Circulation dynamics & Niño 3.4 teleconnections",
      description:
        "Interactive geophysical model of the coupled tropical Pacific ocean–atmosphere system. Visualizes Bjerknes feedback, trade-wind relaxation, equatorial upwelling suppression, and multi-decadal Sea Surface Temperature (SST) anomalies driving global hydroclimate extremes.",
      metrics: [
        { label: "THEME", value: "Climatology & Meteorology" },
        { label: "DATA SOURCE", value: "NOAA OISST · Copernicus" },
      ],
      tags: [
        "El Niño & La Niña",
        "Trade Winds",
        "Ocean Temperature",
        "3D Globe",
      ],
    },
    {
      id: "watershed",
      shortTitle: "Watershed",
      title: "Baltic Sea Drainage Basin (Watershed)",
      subtitle:
        "Every river catchment draining to the Baltic, the sea sub-basins they feed & the countries they cross",
      description:
        "Interactive 3D globe of the Baltic drainage basin built from HydroRIVERS and HydroBASINS. Guided tours follow where the rivers end, sea by sea, and the 20 largest river basins; every catchment card gives area, mean discharge, river-network length and the countries it spans, and a built-in poster maker exports 300 dpi print maps.",
      metrics: [
        { label: "THEME", value: "Hydrology & Cartography" },
        { label: "DATA SOURCE", value: "HydroSHEDS · Natural Earth" },
      ],
      tags: [
        "Baltic Rivers",
        "River Networks",
        "Interactive Map",
        "Open Data",
      ],
    },
    {
      id: "baltic",
      shortTitle: "Baltic",
      title: "Baltic Postglacial Reconstruction",
      subtitle:
        "Fennoscandian deglaciation, Glacial Isostatic Adjustment & shoreline evolution (20 ka BP → Present)",
      description:
        "Paleogeographic DEM reconstruction modeling viscoelastic lithospheric rebound and eustatic sea-level rise across the Baltic basin. Traces the morphological transitions from the Baltic Ice Lake and Yoldia Sea through the Ancylus Lake to the modern Littorina Sea.",
      metrics: [
        { label: "THEME", value: "Geology & Paleogeography" },
        { label: "DATA SOURCE", value: "GEBCO · ICE-6G DEM" },
      ],
      tags: [
        "Ice Age",
        "Ancient Sea Depths",
        "Sea Level History",
        "3D Terrain Model",
      ],
    },
    {
      id: "viadrus-ai",
      shortTitle: "Viadrus AI",
      title: "Viadrus AI (CASSINI EU Winner)",
      subtitle:
        "1st Place European Winner · EUSPA 11th CASSINI Hackathon · SAR & multispectral leak detection",
      description:
        "Award-winning remote sensing pipeline fusing C-band Synthetic Aperture Radar (Sentinel-1 SAR) soil dielectric moisture anomalies and Sentinel-2 optical vegetation stress indices (NDVI/NDWI) with hydraulic pressure telemetry to localize subsurface water distribution leaks.",
      metrics: [
        { label: "THEME", value: "Engineering & Remote Sensing" },
        { label: "DATA SOURCE", value: "Sentinel-1 SAR · Sentinel-2" },
      ],
      tags: [
        "Satellite Radar",
        "Soil Moisture",
        "EU Award",
        "Leak Detection",
      ],
      secondaryLabel: "CASSINI EU Award",
    },
    {
      id: "golfstrom",
      shortTitle: "Golfstrom",
      title: "Golfstrom · North Atlantic Heat Engine",
      subtitle:
        "Zonal SST anomalies, baroclinic western boundary fronts & transatlantic latitude climate contrast",
      description:
        "3D oceanic and atmospheric observatory quantifying the ~1 petawatt poleward heat transport of the Gulf Stream and North Atlantic Current. Contrasts same-latitude maritime climates (North America vs. Western Europe) alongside 5,500 m abyssal bathymetry and Cold Wall isotherm transects.",
      metrics: [
        { label: "THEME", value: "Oceanography & Climate" },
        { label: "DATA SOURCE", value: "NOAA OISST · ECMWF ERA5" },
      ],
      tags: [
        "Gulf Stream",
        "Atlantic Warmth",
        "Ocean Floor Profile",
        "Climate Data",
      ],
    },
    {
      id: "polis-io",
      shortTitle: "Polis",
      title: "Polis · Archaic Hellas Geosimulation (600 BC)",
      subtitle:
        "Topography-constrained cellular colonization, agricultural carrying capacity & maritime trade networks",
      description:
        "Agent-based geopolitical and demographic simulation operating on a 336,000-cell (0.63 km resolution) DEM and bathymetric raster of the Aegean basin. Models 18 historical Greek poleis competing through terrain-weighted demographic diffusion, fiscal resource allocation, and phalanx warfare.",
      metrics: [
        { label: "THEME", value: "Computational History & GIS" },
        { label: "DATA SOURCE", value: "AWS Terrain · Natural Earth" },
      ],
      tags: [
        "City-State Simulation",
        "Terrain Map",
        "History Modeling",
        "Ancient Greece",
      ],
    },
  ]),

  // Specialities Section
  specialitiesKicker: "CORE CAPABILITIES",
  specialitiesTitle: "Where Spatial Science Meets Modern Software Engineering",
  specialitiesLead:
    "We bridge the gap between academic Earth observation, massive spatial datasets, and modern performant web architecture.",
  disciplines: [
    {
      id: "geoviz",
      title: "UX/UI, Geovisualization & Fullstack Engineering",
      lead: "End-to-end interactive web applications, from thoughtful UX/UI design and 2D/3D mapping to cloud deployment and long-term maintenance.",
      points: [
        "Human-centered UX/UI design, responsive interfaces, and accessible design systems built for complex data.",
        "Fullstack web engineering combining interactive 2D/3D maps, WebGL canvases, and fast, type-safe APIs.",
        "Automated cloud DevOps, CI/CD pipelines, edge caching, monitoring, and reliable ongoing maintenance.",
      ],
      tools: [
        "UX/UI Design",
        "Angular / TypeScript",
        "WebGL / MapLibre",
        "FastAPI / Node.js",
        "Cloud DevOps",
        "CI/CD & Maintenance",
      ],
    },
    {
      id: "data-eng",
      title: "Data Engineering & Satellite Earth Observation",
      lead: "End-to-end processing pipelines from satellite orbits down to optimized client tiles.",
      points: [
        "Automated ingestion of Copernicus Sentinel-1 Synthetic Aperture Radar, Sentinel-2, and NOAA/Copernicus marine data.",
        "Spatial Extract-Transform-Load pipelines, raster tiling, GeoTIFF processing, and binary compression (bin.gz).",
        "Data quality monitoring, sensor cross-calibration, and robust geographic data schemas.",
      ],
      tools: [
        "Copernicus Earth Observation",
        "Python / GDAL",
        "Rasterio",
        "PostGIS",
        "Cloudflare Workers",
        "DuckDB",
      ],
    },
    {
      id: "ai-ml",
      title: "AI, Machine Learning & Anomaly Detection",
      lead: "Targeted machine learning models detecting outliers, physical leaks, and environmental shifts.",
      points: [
        "Spatio-temporal anomaly detection across satellite moisture time-series and sensor arrays.",
        "Predictive modeling for oceanographic thresholds (hypoxia onset, bloom probabilities).",
        "Production edge deployment with minimal memory footprints and zero cold-start latency.",
      ],
      tools: [
        "PyTorch",
        "Scikit-Learn",
        "Anomaly Detection",
        "Time Series ML",
        "ONNX Web Runtime",
      ],
    },
  ],

  // Team Section
  teamKicker: "laboratory",
  teamTitle: "About us",
  teamLead:
    "kmd-labs is a three-person team that grew out of Viadrus AI, the first Polish team to win the European final of the CASSINI hackathon run by the European Union Agency for the Space Programme (EUSPA). Our winning solution used satellite data to detect leaks in water supply networks early.",
  teamLeads: [
    "kmd-labs is a three-person team that grew out of Viadrus AI, the first Polish team to win the European final of the CASSINI hackathon run by the European Union Agency for the Space Programme (EUSPA). Our winning solution used satellite data to detect leaks in water supply networks early.",
    "After the final we decided to pool the computing power of our grey matter. Each of us comes from a different field, but we are bound by a passion for geoinformatics and satellite data, as well as for anomaly detection, machine learning, software development and geovisualization.",
    "Got data and no idea how to show it on a map or in space? Write to us!",
  ],
  teamRefs: [
    {
      label: "11th CASSINI hackathon – EC report",
      href: "https://defence-industry-space.ec.europa.eu/orbit-water-tap-11th-cassini-hackathon-2026-05-08_en",
      title:
        "defence-industry-space.ec.europa.eu – From Orbit to the Water Tap: 11th CASSINI Hackathon",
      aria: "European Commission report on the 11th CASSINI hackathon",
    },
    {
      label: "CASSINI Hackathons – portfolio",
      href: "https://www.cassini.eu/hackathons/portfolio",
      title: "cassini.eu/hackathons/portfolio – Meet the Winners",
      aria: "CASSINI Hackathons – portfolio of winning teams",
    },
    {
      label: "kmd-labs on LinkedIn",
      href: "https://www.linkedin.com/company/kmd-lab",
      title: "linkedin.com/company/kmd-lab – kmd-labs",
      aria: "kmd-labs company profile on LinkedIn",
    },
  ],
  teamRefsLabel: "PRESS & RECOGNITION",
  teamFocusLabel: "Focus",
  teamPrevAria: "Previous teammate",
  teamNextAria: "Next teammate",
  teamSelectAria: "Select teammate",
  carouselSlideAria: "Teammate slide",
  founders: [
    {
      name: "Adrian Kulik",
      role: "Fullstack & AI Engineer",
      bio: "An environmental engineer by training and an AI engineer by choice. My adventure with code began in 2019 with three.js and generative art, which led to building my own augmented reality (AR) solutions. Today I focus on artificial intelligence and machine learning, connecting technology with solving real problems – as shown by winning the 11th edition of the CASSINI hackathon. Beyond coding I contribute to open source, play games, make music and take photos.",
      tags: [
        "Fullstack development",
        "3D graphics",
        "DevOps",
        "UX/UI",
        "Artificial intelligence",
        "Machine learning",
      ],
      linkedin: "https://www.linkedin.com/in/adrian-kulik",
      github: "https://github.com/adriankulik",
      photo: "assets/design-system/team/adrian-kulik.jpg",
    },
    {
      name: "Leszek Michalak",
      role: "Lead Data Engineer",
      bio: "Master of Administration from the University of Wrocław. Professionally I work as a data engineer at a large FMCG company. Besides managing databases I specialise in anomaly detection, data quality control and process automation. In the Viadrus AI project I brought the whole team together and was responsible for data acquisition. I worked with Marcin before at the same financial institution – as an intern I asked him a great many questions. I like proving that the impossible is possible after all. In my free time I photograph and paint landscapes and I am into maps and strategy games.",
      tags: [
        "Data engineering",
        "Machine learning",
        "Data analytics",
        "Data acquisition",
        "Data quality",
      ],
      linkedin: "https://www.linkedin.com/in/leszek-michalak-422745b6/",
      photo: "assets/design-system/team/leszek-michalak.jpg",
    },
    {
      name: "Marcin Derewońko",
      role: "Geoinformatics & AI Specialist",
      bio: "I am a graduate of Marine Geography at the Faculty of Earth Sciences, University of Szczecin; of Geoinformation at the Faculty of Geographical and Geological Sciences, Adam Mickiewicz University in Poznań; and of Artificial Intelligence in Corporate Finance and Controlling at Kozminski University. For 12 years I have worked as a functional consultant for ERP-class systems. After hours I build systems that detect anomalies in financial and satellite data using machine learning. Creating geovisualizations is another great passion of mine. I have been developing my artificial intelligence skills for 4 years. I believe the future belongs to domain experts who can use AI effectively as a tool in their everyday work. Outside work I am into strength training, board games, Magic: The Gathering and gardening.",
      tags: [
        "Geoinformatics",
        "Geovisualization",
        "Anomaly detection",
        "Machine learning",
        "Artificial intelligence",
      ],
      linkedin: "https://linkedin.com/in/mmder",
      photo: "assets/design-system/team/marcin-derewonko.jpg",
    },
  ],

  // Open Source Section
  openSourceKicker: "OPEN SOURCE",
  openSourceTitle: "Explore our open-source code on GitHub",
  openSourceLead:
    "KMD Labs builds in the open. Browse the source code of our interactive 3D globes, Earth observation pipelines and scientific simulations, see how they work under the hood, and contribute.",
  openSourcePoints: [
    "Angular, Three.js, MapLibre GL and D3 geovisualization source code",
    "Reproducible data pipelines for NOAA, Copernicus and OpenStreetMap data",
    "A shared design system powering every KMD Labs application",
  ],
  openSourceReposLabel: "FEATURED REPOSITORIES",
  openSourceCta: "Browse kmd-labs on GitHub",
  openSourceCtaAria: "Open the kmd-labs organization on GitHub (opens in a new tab)",
  openSourceNote:
    "Issues, pull requests and stars are welcome. Found a bug or have an idea? Open an issue in the relevant repository.",

  // Contact Section
  contactKicker: "CONTACT",
  contactTitle: "Get in Touch",
  contactLead:
    "Have complex planetary, satellite, or environmental data that needs to be visualized, or want to collaborate? Reach out to us.",
  contactSubmitBtn: "Send Email",
  contactClientNote:
    "Launches your default email client addressed to. No personal data is stored on our servers.",
  contactMailSubject: "Project Inquiry · KMD Labs",
  contactMailBody:
    "Hello KMD Labs team,\n\nI would like to discuss an interactive data visualization or geospatial application project.\n\nBest regards,",
  contactTypeDemo: "Request Live Demo",
  contactTypeCall: "Schedule Technical Call",
  contactTypeMessage: "Send Project Inquiry",
  fieldName: "Your Name",
  fieldNamePlaceholder: "e.g. Dr. Jane Doe",
  fieldOrg: "Organization / Institution",
  fieldOrgPlaceholder: "e.g. Space Agency, Research Institute, Enterprise",
  fieldEmail: "Work Email Address",
  fieldEmailPlaceholder: "jane@organization.eu",
  fieldBrief: "Telemetry / Project Scope Brief",
  fieldBriefPlaceholder:
    "Describe your dataset, scientific goals, and desired interactive visualization timeline...",
  contactPlaceholderBadge: "SANDBOX / SAFE UPLINK MODE",
  contactPlaceholderNotice:
    'Direct serverless email forwarding is currently in calibration. Clicking "Transmit Brief" will copy KMD Labs coordinates and provide direct contact channels without persisting your personal data.',
  contactTransmitBtn: "Transmit Brief (Simulated)",
  contactCopiedFeedback:
    "✓ Coordinates copied to clipboard! Connecting via LinkedIn / Email...",
  contactDirectMailNotice:
    "Prefer direct communication? Connect with KMD Labs directly on LinkedIn or reach out to our core team.",
  contactGdprNotice:
    "GDPR Notice: We treat data privacy with absolute rigor. No cookies, trackers, or automated profiling scripts run on this page. All telemetry processing is purely client-side.",

  // Footer
  footerRights: "All rights reserved.",
  footerTagline:
    "KMD Labs · Interactive Data Visualizations & Geospatial Intelligence",
};
