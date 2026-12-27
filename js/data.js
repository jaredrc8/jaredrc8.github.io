/* ==========================================================================
   SITE CONTENT
   Edit this file to change everything on the site. Pages are generated from
   these objects, so you never need to touch the HTML to add a project or trip.

   Images: put files in /images (e.g. images/projects/rover/cover.jpg) and
   reference them by path. Any missing image falls back to a grey placeholder.
   Text fields accept simple inline HTML such as <strong> or <a href="">.
   ========================================================================== */

const SITE = {
  name: "Jared Crebo",
  role: "Mechanical Engineer",
  email: "jared.crebo@ucalgary.ca",
  resume: "JaredCrebo_Resume.pdf",            // file in the root folder
  headshot: "images/headshot-web.jpg",            // add your photo here; grey placeholder until then
  links: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/jaredcrebo/" },
    { label: "GitHub",   url: "https://github.com/jaredrc8" },
  ],
};

/* --------------------------------------------------------------------------
   PROJECTS
   id        → used in the URL: project.html?id=<id>
   steps     → the workflow shown on the project page, start to finish.
               2–4 steps show as one row; 5–8 steps wrap into two rows.
               Each step has one photo (image: "...") or up to three (images: [{ src, caption }, ...]).
               With three, the first is shown large above the other two, which are portrait.
               Add full: "..." to open a different (wider) version when clicked.
               Add fit: "contain" to show a diagram whole instead of cropping it.
               Add portrait: true to a project whose single images are all tall (3:4).
   -------------------------------------------------------------------------- */
const PROJECTS = [
  {
    id: "hypersonic-cfd-solver",
    title: "Hypersonic CFD Solver Development",
    affiliation: "M.Sc. Research, University of Calgary",
    date: "Sep 2025 – Present",
    cover: "images/cfsm/cover.svg",
    summary:
      "New physics and boundary conditions for a finite element solver that simulates nonequilibrium hypersonic flows.",
    overview:
      "My master's research extends a finite element CFD solver written in Fortran. The work covers ionizing flow chemistry, multi-temperature nonequilibrium models, weakly enforced Dirichlet boundary conditions, and fluid-structure interaction (FSI).",
    tags: ["Fortran", "Finite Element Method", "Hypersonics", "Thermochemistry", "FSI"],
    links: [],
    portrait: true,
    steps: [
      {
        title: "Ionization Chemistry",
        text: "Implementing ionization chemistry for high-temperature air, from dissociation and Zeldovich exchange to associative and electron impact ionization.",
        images: [
          { src: "images/cfsm/ionization-chemistry.svg", caption: "Reaction pathway from air molecules to ions and free electrons", fit: "contain" },
        ],
      },
      {
        title: "Thermal Nonequilibrium",
        text: "Implemented multi-temperature models, since a molecule's energy modes do not all reach equilibrium at the same rate in hypersonic flow.",
        images: [
          { src: "images/cfsm/energy-modes.svg", caption: "Energy modes of a diatomic molecule", fit: "contain" },
        ],
      },
      {
        title: "Wall Boundary Conditions",
        text: "Added weakly enforced Dirichlet boundary conditions to accurately predict heat flux and skin friction on coarse boundary meshes.",
        images: [
          { src: "images/cfsm/boundary-layer.svg", caption: "Structure of a laminar hypersonic boundary layer (concept, not to scale)", fit: "contain" },
        ],
      },
      {
        title: "Fluid-Structure Interaction (FSI)",
        text: "Benchmarking a hypersonic FSI framework that couples structural Kirchhoff-Love shells to the finite element flow solver.",
        images: [
          { src: "images/cfsm/fsi-concept.svg", caption: "Concept: a shock wave striking a flexible panel and making it oscillate (not to scale)", fit: "contain" },
        ],
      },
    ],
  },
  {
    id: "rocket-nozzle",
    title: "Rocket Nozzle Design & Fluid-Thermal-Structural Interaction",
    affiliation: "Western Canada Aerospace Initiative (WCAN)",
    date: "Dec 2025 – Dec 2026",
    cover: "images/nozzle/cover.jpg",
    summary:
      "A 6.2 kN liquid rocket nozzle designed by coupling compressible CFD to thermal and structural FEA.",
    overview:
      "Designed the nozzle and housing for a 6.2 kN liquid rocket engine. I predicted the heat flux with compressible CFD, then carried those loads into thermal and structural FEA, iterating to a factor of safety of 2.7 for a 6 s static fire.",
    tags: ["SolidWorks", "Pointwise", "OpenFOAM", "Femap", "Thermal FEA", "Structural FEA"],
    links: [],
    steps: [
      {
        title: "Geometry Design",
        text: "Modelled the nozzle and housing in SolidWorks, then refined the design as each round of analysis came back.",
        image: "images/nozzle/cad-section.jpg",
        fit: "contain",
      },
      {
        title: "Compressible CFD",
        text: "Built an axisymmetric structured mesh in Pointwise (y+ < 1) and ran rhoCentralFoam with k–ω SST at 6.2 MPa and 3223 K inlet conditions to predict heat flux.",
        images: [
          { src: "images/nozzle/cfd-mesh.jpg", caption: "Axisymmetric structured mesh", fit: "contain" },
          { src: "images/nozzle/cfd-mach.jpg", caption: "Mach number from compressible CFD", fit: "contain" },
        ],
      },
      {
        title: "Transient Thermal FEA",
        text: "Mapped the CFD heat flux onto a transient heat transfer model in Femap to simulate the 6 s hot fire, with convection and radiation on the outer surfaces.",
        images: [
          { src: "images/nozzle/thermal-fea.jpg", caption: "Nozzle and housing temperature [K]", fit: "contain" },
        ],
      },
      {
        title: "Static Structural FEA",
        text: "Combined the CFD pressure with the temperatures at 6 s to find the stress in the nozzle. The final design reached a factor of safety of 2.7.",
        images: [
          { src: "images/nozzle/structural-fea.jpg", caption: "Maximum principal stress [Pa]", fit: "contain" },
        ],
      },
    ],
  },
  {
    id: "uav-aerodynamics-capstone",
    title: "UAV Aerodynamic Database & Flight Model",
    affiliation: "Capstone, University of Calgary",
    date: "Sep 2023 – Apr 2024",
    cover: "images/capstone/field-uav.jpg",
    summary:
      "A CFD-built aerodynamic database for a 3 m span UAV, checked against autonomous flight data.",
    overview:
      "Built an aerodynamic derivative database for a 3 m span fixed-wing UAV from CFD, then used it to drive a 6-degree-of-freedom (6-DoF) flight model validated against real flight telemetry. Placed 3rd in the University of Calgary's 2024 Mechanical Engineering Design Competition.",
    tags: ["SolidWorks", "Pointwise", "OpenFOAM", "MATLAB & Simulink", "ArduPilot", "Flight Testing"],
    links: [],
    steps: [
      {
        title: "Geometry Design",
        text: "Started from a 3D scan of the UAV and built SolidWorks models with the control surfaces deflected for roll, yaw and pitch.",
        images: [
          { src: "images/capstone/scan.jpg", caption: "3D scan of the UAV", fit: "contain" },
          { src: "images/capstone/cad.jpg", caption: "SolidWorks model", fit: "contain" },
        ],
      },
      {
        title: "Incompressible CFD",
        text: "Ran 14 simpleFoam simulations on 5 Pointwise meshes with Spalart–Allmaras, covering cruise, roll, yaw and pitch, and verified grid convergence.",
        images: [
          { src: "images/capstone/cfd-mesh.jpg", caption: "Pointwise mesh around the UAV", fit: "contain" },
          { src: "images/capstone/streamlines.jpg", caption: "Streamlines from CFD", fit: "contain" },
        ],
      },
      {
        title: "Dynamic Flight Model",
        text: "Fed the aerodynamic coefficients and control derivatives into a 6-DoF Simulink model with its own control system, then compared its response with flight data.",
        images: [
          { src: "images/capstone/simulink-model.jpg", caption: "Control system and 6-DoF flight model in Simulink", fit: "contain" },
          { src: "images/capstone/altitude-comparison.jpg", caption: "Altitude response: flight model vs. flight data", fit: "contain" },
        ],
      },
      {
        title: "Flight Testing",
        text: "Flew the UAV autonomously along a planned waypoint route with ArduPilot, recording the telemetry used to validate the flight model.",
        images: [
          { src: "images/capstone/field-uav.jpg", caption: "UAV ready for its flight test" },
          { src: "images/capstone/field-ground-station-tall.jpg", full: "images/capstone/field-ground-station.jpg", caption: "ArduPilot ground station and radio controller" },
          { src: "images/capstone/field-flight-tall.jpg", full: "images/capstone/field-flight.jpg", caption: "UAV in flight" },
        ],
      },
    ],
  },
  {
    id: "schulich-uav",
    title: "Carbon Fiber UAV: Design, Build, Fly",
    affiliation: "Lead Mechanical Engineer, Schulich UAV",
    date: "Sep 2019 – Sep 2023",
    cover: "images/schulichuav/airdrop.jpg",
    summary:
      "A 3.5 m span carbon fiber UAV designed, built and flown by a 50-student team for AUVSI SUAS 2023.",
    overview:
      "Directed 50 students to design, build and fly a 12.5 kg, 3.5 m span UAV for the AUVSI Student Unmanned Aerial Systems (SUAS) 2023 competition. It flies autonomously, carries a camera gimbal in the nose and airdrops a 2.5 kg payload.",
    tags: ["Team Leadership", "SolidWorks", "XFLR5", "Femap", "Nastran", "Composites", "CNC Machining", "ArduPilot"],
    links: [],
    steps: [
      {
        title: "Aerodynamic & Geometry Design",
        text: "Optimized lift-to-drag in XFLR5 for a 22 m/s cruise and modelled the aircraft in SolidWorks. It proved a 20 km range, beating the 19 km requirement.",
        image: "images/schulichuav/cad.jpg",
        fit: "contain",
      },
      {
        title: "Structural Analysis",
        text: "Built a carbon fiber material model from in-house testing, then validated the wing in Femap and Nastran for cruise, dive and banking turns.",
        image: "images/schulichuav/wing-fea.jpg",
        fit: "contain",
      },
      {
        title: "Composite Manufacturing",
        text: "Made the wings, stabilizer and fuselage by wet layup over CNC-machined molds, cured under vacuum.",
        images: [
          { src: "images/schulichuav/vacuum-bag.jpg", caption: "Carbon fiber fuselage layup under vacuum" },
          { src: "images/schulichuav/wings.jpg", caption: "Carbon fiber wings and stabilizer" },
        ],
      },
      {
        title: "Flight Testing & Competition",
        text: "Flew the UAV with ArduPilot and dropped a payload in mid-flight, then competed at SUAS 2023 in St. Mary's, Maryland.",
        images: [
          { src: "images/schulichuav/taxi.jpg", caption: "UAV taxiing on the runway" },
          { src: "images/schulichuav/airdrop.jpg", caption: "Successful mid-flight payload drop" },
        ],
      },
    ],
  },
];

/* --------------------------------------------------------------------------
   TRAVELS
   id      → used in the URL: trip.html?id=<id>
   content → a list of blocks rendered top to bottom, like a blog post:
     { type: "text",    text: "..." }
     { type: "heading", text: "..." }
     { type: "image",   src: "...", caption: "...", wide: true }   // wide is optional
     { type: "gallery", images: [{ src, caption }, ...] }           // 2 or 3 photos side by side
         add shape: "4 / 3" for landscape photos or "3 / 4" for portrait ones
     { type: "video",   src: "...mp4", poster: "...jpg", caption: "...", wide: true }  // silent loop, plays like a GIF
     { type: "quote",   text: "..." }
   -------------------------------------------------------------------------- */
const TRAVELS = [
  {
    id: "malaysia-2026",
    title: "Malaysia",
    location: "",                             // optional, shown before the date
    date: "2026",
    cover: "images/travel/malaysia-2026/cover.jpg",
    summary: "Exploring family roots in Malaysia.",
    content: [
      { type: "text", text: "Two weeks of temples, wildlife and a lot of eating, from Borneo to the peninsula." },
      { type: "heading", text: "Kota Kinabalu, Sabah" },
      { type: "text", text: "The first stop was Kota Kinabalu, on the north coast of Borneo. On a river cruise at sunset I saw proboscis monkeys, which live only on this island, and one very well-camouflaged crocodile." },
      { type: "image", src: "images/travel/malaysia-2026/01-sabah-proboscis.jpg", caption: "A proboscis monkey, nose first", wide: true },
      { type: "gallery", shape: "3 / 2", images: [
        { src: "images/travel/malaysia-2026/01-sabah-river.jpg", caption: "The river just before sunset" },
        { src: "images/travel/malaysia-2026/01-sabah-crocodile.jpg", caption: "The reason nobody was swimming" },
      ] },
      { type: "image", src: "images/travel/malaysia-2026/01-sabah-monkey-silhouette.jpg", caption: "Best seat in the jungle", wide: true },
      { type: "text", text: "Back in the city, it was time to eat." },
      { type: "image", src: "images/travel/malaysia-2026/01-sabah-seafood.jpg", caption: "See hum (cockles), two kinds of fish, and fresh coconuts", wide: true },
      { type: "image", src: "images/travel/malaysia-2026/01-sabah-us.jpg", caption: "Left to right: me, my girlfriend and my brother at the market", wide: true },
      { type: "gallery", shape: "4 / 3", images: [
        { src: "images/travel/malaysia-2026/01-sabah-beef-noodles.jpg", caption: "Gu bak hoon, beef noodle soup, for breakfast" },
        { src: "images/travel/malaysia-2026/01-sabah-durian-stall.jpg", caption: "A durian stall" },
        { src: "images/travel/malaysia-2026/01-sabah-satay.jpg", caption: "Satay, by the tray" },
      ] },
      { type: "gallery", shape: "3 / 4", images: [
        { src: "images/travel/malaysia-2026/01-sabah-giant-durian.jpg", caption: "The biggest durian of the trip" },
        { src: "images/travel/malaysia-2026/01-sabah-mee-goreng.jpg", caption: "Mee goreng" },
      ] },
      { type: "heading", text: "Sibu, Sarawak" },
      { type: "text", text: "Sibu is a town on the Rajang River. I got there on Christmas Eve, with the lanterns lit at the Tua Pek Kong Temple." },
      { type: "gallery", shape: "3 / 4", images: [
        { src: "images/travel/malaysia-2026/02-sibu-temple-night.jpg", caption: "The temple on Christmas Eve" },
        { src: "images/travel/malaysia-2026/02-sibu-pagoda.jpg", caption: "The same pagoda by day" },
      ] },
      { type: "image", src: "images/travel/malaysia-2026/02-sibu-street.jpg", caption: "The street where my mother grew up", wide: true },
      { type: "image", src: "images/travel/malaysia-2026/02-sibu-brothers.jpg", caption: "With my brother at the market on Christmas morning", wide: true },
      { type: "text", text: "Christmas dinner options were at the night market: steamed pau, and roast meats in every shade of red." },
      { type: "image", src: "images/travel/malaysia-2026/02-sibu-night-market-meats.jpg", caption: "Roast meats at the night market", wide: true },
      { type: "gallery", shape: "3 / 4", images: [
        { src: "images/travel/malaysia-2026/02-sibu-fruit.jpg", caption: "Mangosteen and rambutan on Christmas morning" },
        { src: "images/travel/malaysia-2026/02-sibu-night-market-buns.jpg", caption: "Pau straight from the steamer" },
      ] },
      { type: "gallery", shape: "4 / 3", images: [
        { src: "images/travel/malaysia-2026/02-sibu-night-market.jpg", caption: "The night market" },
        { src: "images/travel/malaysia-2026/02-sibu-heritage.jpg", caption: "The story of the Chinese in Sibu" },
        { src: "images/travel/malaysia-2026/02-sibu-hokkien.jpg", caption: "The Hokkiens, whose language my mother speaks" },
      ] },
      { type: "text", text: "I went back to the temple in daylight. Its seven-storey pagoda looks out over the Rajang." },
      { type: "image", src: "images/travel/malaysia-2026/02-sibu-temple-gate.jpg", caption: "Golden lions at the temple gate", wide: true },
      { type: "gallery", shape: "3 / 2", images: [
        { src: "images/travel/malaysia-2026/02-sibu-rajang-river.jpg", caption: "The Rajang River from the temple" },
        { src: "images/travel/malaysia-2026/02-sibu-fishing.jpg", caption: "Fishing on the Rajang" },
      ] },
      { type: "gallery", shape: "3 / 4", images: [
        { src: "images/travel/malaysia-2026/02-sibu-dessert.jpg", caption: "Shaved ice, coconut milk and green cendol jelly" },
        { src: "images/travel/malaysia-2026/02-sibu-kampua.jpg", caption: "Kampua mee, Sibu's signature noodles" },
      ] },
      { type: "heading", text: "Kuching, Sarawak" },
      { type: "text", text: "Kuching is the capital of Sarawak. The first morning started with Sarawak laksa, at the same restaurant Anthony Bourdain visited on his show." },
      { type: "image", src: "images/travel/malaysia-2026/03-kuching-laksa.jpg", caption: "Sarawak laksa, popiah and kopi", wide: true },
      { type: "text", text: "The old town has a temple around every corner, all of them busy with incense and lanterns." },
      { type: "image", src: "images/travel/malaysia-2026/03-kuching-lantern-temple.jpg", caption: "A sky full of lanterns", wide: true },
      { type: "gallery", shape: "4 / 3", images: [
        { src: "images/travel/malaysia-2026/03-kuching-shophouses.jpg", caption: "Shophouses in the old town" },
        { src: "images/travel/malaysia-2026/03-kuching-altar.jpg", caption: "Inside at the altar" },
        { src: "images/travel/malaysia-2026/03-kuching-dragon-temple.jpg", caption: "More dragons than roof" },
      ] },
      { type: "image", src: "images/travel/malaysia-2026/03-kuching-crocodile.jpg", caption: "A closer look at a crocodile, this time at a crocodile farm", wide: true },
      { type: "text", text: "That afternoon I went to the orangutan sanctuary outside the city, where this one came out and posed like it had done this before." },
      { type: "image", src: "images/travel/malaysia-2026/03-kuching-orangutan.jpg", caption: "Deep in thought", wide: true },
      { type: "gallery", shape: "3 / 4", images: [
        { src: "images/travel/malaysia-2026/03-kuching-red-wine-mee-sua.jpg", caption: "Ang chow mee sua, noodles in red wine chicken soup" },
        { src: "images/travel/malaysia-2026/03-kuching-pork-noodles.jpg", caption: "Tu kha mee sua, noodles with braised pork trotter" },
      ] },
      { type: "heading", text: "Penang" },
      { type: "text", text: "I crossed over to the peninsula for New Year's Eve in George Town, where the whole street was the party." },
      { type: "image", src: "images/travel/malaysia-2026/04-penang-new-years-eve.jpg", caption: "New Year's Eve in George Town, with Santa still on duty", wide: true },
      { type: "text", text: "In the daylight, George Town is a mix of everything that makes Malaysia what it is. A mosque, a Hindu temple and a Chinese clan house are all a short walk apart, with street art in between." },
      { type: "image", src: "images/travel/malaysia-2026/04-penang-street.jpg", caption: "Lanterns and sea turtles", wide: true },
      { type: "gallery", shape: "3 / 2", images: [
        { src: "images/travel/malaysia-2026/04-penang-mosque.jpg", caption: "Kapitan Keling Mosque" },
        { src: "images/travel/malaysia-2026/04-penang-hindu-temple.jpg", caption: "A Hindu temple" },
        { src: "images/travel/malaysia-2026/04-penang-clan-house.jpg", caption: "The Cheah clan house" },
      ] },
      { type: "gallery", shape: "4 / 3", images: [
        { src: "images/travel/malaysia-2026/04-penang-mural.jpg", caption: "Me, making waves" },
        { src: "images/travel/malaysia-2026/04-penang-mahjong.jpg", caption: "A mahjong table, ready to go" },
      ] },
      { type: "text", text: "Penang takes its food as seriously as its temples." },
      { type: "gallery", shape: "3 / 4", images: [
        { src: "images/travel/malaysia-2026/04-penang-assam-laksa.jpg", caption: "Assam laksa, sour and spicy" },
        { src: "images/travel/malaysia-2026/04-penang-rojak.jpg", caption: "Rojak, with char kway teow behind" },
      ] },
      { type: "text", text: "Before leaving, I climbed up to Kek Lok Si, a huge Buddhist temple on the hillside above the city." },
      { type: "image", src: "images/travel/malaysia-2026/04-penang-kek-lok-si.jpg", caption: "Kek Lok Si", wide: true },
      { type: "gallery", shape: "3 / 2", images: [
        { src: "images/travel/malaysia-2026/04-penang-kek-lok-si-view.jpg", caption: "The view over the city" },
        { src: "images/travel/malaysia-2026/04-penang-kek-lok-si-gate.jpg", caption: "The garden gate" },
      ] },
      { type: "image", src: "images/travel/malaysia-2026/04-penang-kek-lok-si-interior.jpg", caption: "Inside, every surface is carved or painted", wide: true },
      { type: "gallery", shape: "3 / 2", images: [
        { src: "images/travel/malaysia-2026/04-penang-kek-lok-si-hall.jpg", caption: "Lanterns and incense at one of the halls" },
        { src: "images/travel/malaysia-2026/04-penang-kek-lok-si-garden.jpg", caption: "Stone lions in the garden" },
      ] },
      { type: "heading", text: "Klang and Pulau Ketam" },
      { type: "text", text: "Next was Klang, the home of bak kut teh, pork ribs simmered in herbal broth." },
      { type: "image", src: "images/travel/malaysia-2026/05-klang-bak-kut-teh.jpg", caption: "Bak kut teh, soup and dry" },
      { type: "text", text: "From there I went out to Pulau Ketam, which means Crab Island. The village is built on stilts over the mud, and lunch was exactly what the name promises." },
      { type: "image", src: "images/travel/malaysia-2026/05-ketam-stilt-houses.jpg", caption: "The fishing village at Pulau Ketam", wide: true },
      { type: "image", src: "images/travel/malaysia-2026/05-ketam-us.jpg", caption: "My girlfriend and me, with our own portable shade", wide: true },
      { type: "gallery", shape: "4 / 3", images: [
        { src: "images/travel/malaysia-2026/05-klang-wantan-mee.jpg", caption: "Wantan mee in Klang that morning" },
        { src: "images/travel/malaysia-2026/05-ketam-crab.jpg", caption: "Crab on Crab Island" },
      ] },
      { type: "text", text: "That evening my cousin taught me how to make laksa, and we finished with durian, the king of fruits." },
      { type: "gallery", shape: "3 / 4", images: [
        { src: "images/travel/malaysia-2026/05-klang-broth.jpg", caption: "The laksa, before the coconut milk" },
        { src: "images/travel/malaysia-2026/05-klang-laksa.jpg", caption: "The finished bowl" },
      ] },
      { type: "gallery", shape: "3 / 4", images: [
        { src: "images/travel/malaysia-2026/05-klang-durian.jpg", caption: "Durian, before" },
        { src: "images/travel/malaysia-2026/05-klang-eating-durian.jpg", caption: "Durian, during" },
      ] },
      { type: "heading", text: "Batu Caves, Kuala Lumpur" },
      { type: "text", text: "The trip ended at the Batu Caves, where a golden statue of Lord Murugan, over 40 metres tall, stands beside the rainbow staircase up to the caves." },
      { type: "image", src: "images/travel/malaysia-2026/06-kuala-lumpur-batu-caves.jpg", caption: "Lord Murugan and the 272 steps" },
    ],
  },
  {
    id: "silk-road-2025",
    title: "Silk Road",
    location: "",                             // optional, shown before the date
    date: "2025",
    cover: "images/placeholder.svg",
    summary: "In the footsteps of Marco Polo: Hitchhiking solo from China to Italy on the ancient Silk Road.",
    content: [
      { type: "text", text: "Story coming soon." },
      { type: "image", src: "images/placeholder.svg", caption: "", wide: true },
      { type: "gallery", images: [
        { src: "images/placeholder.svg", caption: "" },
        { src: "images/placeholder.svg", caption: "" },
      ] },
    ],
  },
  {
    id: "japan-2024",
    title: "Japan",
    location: "",                             // optional, shown before the date
    date: "2024",
    cover: "images/travel/japan-2024/cover.jpg",
    summary: "First solo trip abroad, exploring Tokyo, Kyoto and Osaka.",
    content: [
      { type: "text", text: "Three weeks in spring, from Tokyo to the temples of Kansai, up through the mountains, and back again." },
      { type: "heading", text: "Tokyo" },
      { type: "text", text: "My first evening was spent under the neon of Shinjuku. The next day went from a ceremony at Meiji Shrine in the morning to the Shibuya Crossing by lunch, which sums up Tokyo pretty well." },
      { type: "image", src: "images/travel/japan-2024/01-tokyo-shinjuku.jpg", caption: "Shinjuku, first night", wide: true },
      { type: "gallery", shape: "4 / 3", images: [
        { src: "images/travel/japan-2024/01-tokyo-meiji-shrine.jpg", caption: "Performers at Meiji Shrine" },
        { src: "images/travel/japan-2024/01-tokyo-shibuya.jpg", caption: "Shibuya Crossing" },
      ] },
      { type: "text", text: "After that it was Sensō-ji early in the morning, the arcades of Akihabara, sushi for breakfast at Tsukiji, and a life-size Gundam in Odaiba." },
      { type: "gallery", shape: "3 / 4", images: [
        { src: "images/travel/japan-2024/01-tokyo-sensoji.jpg", caption: "Under the lantern at Sensō-ji" },
        { src: "images/travel/japan-2024/01-tokyo-gundam.jpg", caption: "The Unicorn Gundam in Odaiba" },
      ] },
      { type: "gallery", shape: "4 / 3", images: [
        { src: "images/travel/japan-2024/01-tokyo-sushi.jpg", caption: "Tuna for breakfast at Tsukiji" },
        { src: "images/travel/japan-2024/01-tokyo-akihabara.jpg", caption: "Pachinko in Akihabara" },
        { src: "images/travel/japan-2024/01-tokyo-shibuya-dusk.jpg", caption: "Waiting for the light in Shibuya" },
      ] },
      { type: "image", src: "images/travel/japan-2024/01-tokyo-imperial-palace.jpg", caption: "The Imperial Palace moat at dusk", wide: true },
      { type: "heading", text: "Mount Fuji" },
      { type: "text", text: "Fuji is often hidden behind clouds, so I got up early and was at the Chureito Pagoda before 7 am. There wasn't a cloud on it. I spent the rest of the morning around Lake Kawaguchi, including a stop at the most photographed convenience store in Japan." },
      { type: "image", src: "images/travel/japan-2024/02-fuji-chureito-pagoda.jpg", caption: "Chureito Pagoda, 6:41 am", wide: true },
      { type: "gallery", shape: "4 / 3", images: [
        { src: "images/travel/japan-2024/02-fuji-lawson.jpg", caption: "The famous Lawson" },
        { src: "images/travel/japan-2024/02-fuji-lake.jpg", caption: "Fishing on Lake Kawaguchi" },
      ] },
      { type: "heading", text: "Kōyasan" },
      { type: "text", text: "Kōyasan is a temple town high in the mountains south of Osaka. Its cemetery, Okunoin, is the largest in Japan, with moss-covered graves running for two kilometres through giant cedars. Even companies have memorials here." },
      { type: "gallery", shape: "3 / 4", images: [
        { src: "images/travel/japan-2024/03-koyasan-torii.jpg", caption: "A moss-topped torii in Okunoin" },
        { src: "images/travel/japan-2024/03-koyasan-statue.jpg", caption: "A statue with a red bib" },
      ] },
      { type: "gallery", shape: "3 / 4", images: [
        { src: "images/travel/japan-2024/03-koyasan-memorial.jpg", caption: "Memorial boards for Panasonic's employees" },
        { src: "images/travel/japan-2024/03-koyasan-trail.jpg", caption: "The trail through the forest" },
      ] },
      { type: "heading", text: "Nara" },
      { type: "text", text: "I was in Nara by 8 am, and the deer were already up. They wander freely around the park and will do almost anything for a cracker." },
      { type: "image", src: "images/travel/japan-2024/04-nara-deer.jpg", caption: "The locals", wide: true },
      { type: "gallery", shape: "3 / 4", images: [
        { src: "images/travel/japan-2024/04-nara-cracker.jpg", caption: "Breakfast" },
        { src: "images/travel/japan-2024/04-nara-mochi.jpg", caption: "Mochi being made by hand" },
        { src: "images/travel/japan-2024/04-nara-great-buddha.jpg", caption: "The Great Buddha" },
      ] },
      { type: "text", text: "Tōdai-ji is one of the largest wooden buildings in the world, and the bronze Buddha inside is 15 metres tall." },
      { type: "image", src: "images/travel/japan-2024/04-nara-todaiji.jpg", caption: "Tōdai-ji", wide: true },
      { type: "gallery", shape: "4 / 3", images: [
        { src: "images/travel/japan-2024/04-nara-kofukuji.jpg", caption: "Kōfuku-ji" },
        { src: "images/travel/japan-2024/04-nara-garden.jpg", caption: "Isuien Garden" },
        { src: "images/travel/japan-2024/04-nara-naramachi.jpg", caption: "The old merchant quarter" },
      ] },
      { type: "heading", text: "Osaka" },
      { type: "text", text: "I got to Osaka that same evening, in the rain, just as the signs were lighting up in Dōtonbori. Over the next two days I saw the castle, the retro streets of Shinsekai and Super Nintendo World." },
      { type: "gallery", shape: "3 / 4", images: [
        { src: "images/travel/japan-2024/05-osaka-dotonbori.jpg", caption: "The canal in Dōtonbori" },
        { src: "images/travel/japan-2024/05-osaka-shinsekai.jpg", caption: "Shinsekai and Tsūtenkaku Tower" },
      ] },
      { type: "gallery", shape: "4 / 3", images: [
        { src: "images/travel/japan-2024/05-osaka-castle.jpg", caption: "Osaka Castle" },
        { src: "images/travel/japan-2024/05-osaka-nintendo-world.jpg", caption: "Super Nintendo World" },
      ] },
      { type: "heading", text: "Kyoto" },
      { type: "text", text: "I went to Fushimi Inari at nine at night, when the crowds are gone. Walking up through thousands of torii gates in the dark, with the city lights below, was hard to beat." },
      { type: "image", src: "images/travel/japan-2024/06-kyoto-torii-gates.jpg", caption: "Fushimi Inari after dark", wide: true },
      { type: "gallery", shape: "4 / 3", images: [
        { src: "images/travel/japan-2024/06-kyoto-fushimi-inari.jpg", caption: "The main gate" },
        { src: "images/travel/japan-2024/06-kyoto-night-view.jpg", caption: "Kyoto from the mountain" },
      ] },
      { type: "text", text: "The next day started with monkeys in Arashiyama, then the bamboo groves, a hillside of 1,200 stone figures at Otagi Nenbutsu-ji, and the Golden Pavilion in the afternoon." },
      { type: "image", src: "images/travel/japan-2024/06-kyoto-bamboo.jpg", caption: "Bamboo in Arashiyama", wide: true },
      { type: "gallery", shape: "4 / 3", images: [
        { src: "images/travel/japan-2024/06-kyoto-monkeys.jpg", caption: "Macaques in Arashiyama" },
        { src: "images/travel/japan-2024/06-kyoto-otagi.jpg", caption: "Otagi Nenbutsu-ji" },
      ] },
      { type: "image", src: "images/travel/japan-2024/06-kyoto-golden-pavilion.jpg", caption: "Kinkaku-ji, the Golden Pavilion", wide: true },
      { type: "text", text: "I finished with the old streets of Higashiyama and Gion, and a kabuki show at the Minamiza theatre." },
      { type: "gallery", shape: "3 / 4", images: [
        { src: "images/travel/japan-2024/06-kyoto-yasaka-pagoda.jpg", caption: "Yasaka Pagoda" },
        { src: "images/travel/japan-2024/06-kyoto-kabuki.jpg", caption: "Photo time at the kabuki theatre" },
      ] },
      { type: "gallery", shape: "4 / 3", images: [
        { src: "images/travel/japan-2024/06-kyoto-sannenzaka.jpg", caption: "The way down from Kiyomizu" },
        { src: "images/travel/japan-2024/06-kyoto-gion.jpg", caption: "Gion" },
        { src: "images/travel/japan-2024/06-kyoto-imperial-palace.jpg", caption: "Kyoto Imperial Palace" },
      ] },
      { type: "heading", text: "Kanazawa" },
      { type: "text", text: "By that evening I was on the other coast, in the rain, with Kanazawa's old geisha district almost to myself. The next morning was quieter still: green tea on tatami beside a garden." },
      { type: "image", src: "images/travel/japan-2024/07-kanazawa-higashi-chaya.jpg", caption: "Higashi Chaya after the rain", wide: true },
      { type: "gallery", shape: "4 / 3", images: [
        { src: "images/travel/japan-2024/07-kanazawa-tea.jpg", caption: "Tea time" },
        { src: "images/travel/japan-2024/07-kanazawa-river.jpg", caption: "The Asano River" },
      ] },
      { type: "heading", text: "Shirakawa-gō & Takayama" },
      { type: "text", text: "Shirakawa-gō is a village of thatched farmhouses in the mountains, with roofs built steep enough to shed metres of snow. I was in Takayama by sunset, and walked its wooden old town the next morning." },
      { type: "image", src: "images/travel/japan-2024/08-shirakawago-farmhouse.jpg", caption: "A gasshō-zukuri farmhouse in Shirakawa-gō", wide: true },
      { type: "gallery", shape: "4 / 3", images: [
        { src: "images/travel/japan-2024/08-shirakawago-fields.jpg", caption: "On the edge of the village" },
        { src: "images/travel/japan-2024/08-shirakawago-sun.jpg", caption: "Afternoon sun" },
      ] },
      { type: "gallery", shape: "4 / 3", images: [
        { src: "images/travel/japan-2024/08-takayama-river.jpg", caption: "Takayama at sunset" },
        { src: "images/travel/japan-2024/08-takayama-old-town.jpg", caption: "Takayama's old town" },
      ] },
      { type: "heading", text: "Back to Tokyo" },
      { type: "text", text: "I saved sumo for last. I was at the Kokugikan before 9 am for the May tournament, when the seats are nearly empty and you can hear everything." },
      { type: "image", src: "images/travel/japan-2024/09-tokyo-sumo.jpg", caption: "Morning bouts at the Kokugikan", wide: true },
    ],
  },
  {
    id: "south-america-2023",
    title: "South America",
    location: "",                             // optional, shown before the date
    date: "2023",
    cover: "images/travel/south-america-2023/cover.jpg",
    summary: "Across the Andes and Amazon: Ecuador, Peru, Bolivia, Chile, Argentina, Brazil.",
    content: [
      { type: "text", text: "Eight weeks, six countries and fifteen stops, from the equator in Ecuador to the beaches of Rio de Janeiro." },
      { type: "heading", text: "Quito, Ecuador" },
      { type: "text", text: "The trip started in the Andes, in the steep streets of Quito's old town. I stood on the equator at Mitad del Mundo, then went up the side of Pichincha to 4,309 m, where I made friends with a couple of llamas." },
      { type: "image", src: "images/travel/south-america-2023/01-quito-llamas.jpg", caption: "Meeting the locals above Quito", wide: true },
      { type: "gallery", shape: "3 / 4", images: [
        { src: "images/travel/south-america-2023/01-quito-basilica.jpg", caption: "The Basílica del Voto Nacional above the old town" },
        { src: "images/travel/south-america-2023/01-quito-street.jpg", caption: "Crossing the old town" },
      ] },
      { type: "gallery", shape: "4 / 3", images: [
        { src: "images/travel/south-america-2023/01-quito-equator.jpg", caption: "Mitad del Mundo, on the equator" },
        { src: "images/travel/south-america-2023/01-quito-altitude.jpg", caption: "4,309 m on Pichincha" },
        { src: "images/travel/south-america-2023/01-quito-dog.jpg", caption: "Someone wanted my leftovers" },
      ] },
      { type: "image", src: "images/travel/south-america-2023/01-quito-plaza.jpg", caption: "Plaza Grande", wide: true },
      { type: "heading", text: "Galápagos Islands, Ecuador" },
      { type: "text", text: "In the Galápagos the animals barely notice you. I snorkelled with sharks, sea turtles, rays and a seahorse, and found giant tortoises grazing in the fields and sea lions asleep on the pier." },
      { type: "image", src: "images/travel/south-america-2023/02-galapagos-shark.jpg", caption: "A shark cruising past off Isabela Island", wide: true },
      { type: "gallery", shape: "4 / 3", images: [
        { src: "images/travel/south-america-2023/02-galapagos-turtle.jpg", caption: "Green sea turtle" },
        { src: "images/travel/south-america-2023/02-galapagos-rays.jpg", caption: "A squadron of rays" },
        { src: "images/travel/south-america-2023/02-galapagos-seahorse.jpg", caption: "Seahorse holding on" },
      ] },
      { type: "image", src: "images/travel/south-america-2023/02-galapagos-penguin.jpg", caption: "A Galápagos penguin on the lava rocks", wide: true },
      { type: "gallery", shape: "3 / 4", images: [
        { src: "images/travel/south-america-2023/02-galapagos-tortoise.jpg", caption: "Giant tortoise on Santa Cruz" },
        { src: "images/travel/south-america-2023/02-galapagos-sea-lion.jpg", caption: "Sea lion, out cold on the pier" },
      ] },
      { type: "text", text: "On land, Isabela is all black lava and piles of marine iguanas. The last boat ride was out to Kicker Rock, a cliff that rises straight out of the ocean." },
      { type: "gallery", shape: "4 / 3", images: [
        { src: "images/travel/south-america-2023/02-galapagos-iguanas.jpg", caption: "Marine iguanas warming up" },
        { src: "images/travel/south-america-2023/02-galapagos-lava.jpg", caption: "Lava fields on Sierra Negra" },
      ] },
      { type: "image", src: "images/travel/south-america-2023/02-galapagos-kicker-rock.jpg", caption: "Leaving Kicker Rock, San Cristóbal", wide: true },
      { type: "heading", text: "Cuenca, Ecuador" },
      { type: "text", text: "Cuenca was a slower stop: cobblestone streets, a flower market beside the cathedral, and llamas grazing around the Inca ruins of Pumapungo." },
      { type: "image", src: "images/travel/south-america-2023/03-cuenca-flower-market.jpg", caption: "The flower market beside the cathedral", wide: true },
      { type: "gallery", shape: "4 / 3", images: [
        { src: "images/travel/south-america-2023/03-cuenca-mural.jpg", caption: "Stairs down to the river" },
        { src: "images/travel/south-america-2023/03-cuenca-llamas.jpg", caption: "Llamas at Pumapungo" },
      ] },
      { type: "heading", text: "Lima, Peru" },
      { type: "text", text: "Lima sits on cliffs above the Pacific, under a grey winter sky. I spent my time there on ancient pottery, colonial plazas and a lot of ceviche." },
      { type: "image", src: "images/travel/south-america-2023/04-lima-coast.jpg", caption: "The coast road from the cliffs of Miraflores", wide: true },
      { type: "gallery", shape: "3 / 4", images: [
        { src: "images/travel/south-america-2023/04-lima-pottery.jpg", caption: "Pre-Columbian portrait vessel" },
        { src: "images/travel/south-america-2023/04-lima-ceviche.jpg", caption: "Ceviche" },
      ] },
      { type: "heading", text: "Huacachina, Peru" },
      { type: "text", text: "Huacachina is a small oasis surrounded by enormous sand dunes. It's a tough climb to the top, but the view goes on forever, and the light gets better as the sun drops." },
      { type: "image", src: "images/travel/south-america-2023/05-huacachina-dunes.jpg", caption: "Late afternoon in the dunes", wide: true },
      { type: "gallery", shape: "4 / 3", images: [
        { src: "images/travel/south-america-2023/05-huacachina-oasis.jpg", caption: "The oasis from above" },
        { src: "images/travel/south-america-2023/05-huacachina-ridge.jpg", caption: "On the ridge" },
      ] },
      { type: "heading", text: "Cusco & Machu Picchu, Peru" },
      { type: "text", text: "Cusco was the capital of the Inca empire, and it's still built on their stonework. I tried cuy (guinea pig), which arrived wearing a hat." },
      { type: "gallery", shape: "4 / 3", images: [
        { src: "images/travel/south-america-2023/06-cusco-plaza.jpg", caption: "Plaza de Armas" },
        { src: "images/travel/south-america-2023/06-cusco-cuy.jpg", caption: "Cuy, dressed for dinner" },
      ] },
      { type: "text", text: "From there I hiked the last stretch of the Inca Trail, past the ruins of Wiñay Wayna, and came down to Machu Picchu in the afternoon light. I was back early the next morning to see it in the clouds." },
      { type: "image", src: "images/travel/south-america-2023/06-cusco-machu-picchu.jpg", caption: "First look at Machu Picchu", wide: true },
      { type: "gallery", shape: "3 / 4", images: [
        { src: "images/travel/south-america-2023/06-cusco-doorway.jpg", caption: "Wiñay Wayna, on the Inca Trail" },
        { src: "images/travel/south-america-2023/06-cusco-llama.jpg", caption: "Morning selfie at Machu Picchu" },
      ] },
      { type: "text", text: "Then higher still, to Rainbow Mountain and the lookout at 5,069 m." },
      { type: "image", src: "images/travel/south-america-2023/06-cusco-rainbow-mountain.jpg", caption: "Vinicunca, the Rainbow Mountain", wide: true },
      { type: "gallery", shape: "4 / 3", images: [
        { src: "images/travel/south-america-2023/06-cusco-horse.jpg", caption: "On the trail up" },
        { src: "images/travel/south-america-2023/06-cusco-red-valley.jpg", caption: "The Red Valley" },
        { src: "images/travel/south-america-2023/06-cusco-summit.jpg", caption: "5,069 m above sea level" },
      ] },
      { type: "heading", text: "La Paz, Bolivia" },
      { type: "text", text: "I crossed into Bolivia and followed Lake Titicaca toward La Paz. The reason to stop was Death Road: a day of mountain biking down a narrow gravel track cut into the cliffs, from cold, bare mountains into the jungle." },
      { type: "image", src: "images/travel/south-america-2023/07-la-paz-cliff.jpg", caption: "Bikes up on Death Road", wide: true },
      { type: "gallery", shape: "3 / 4", images: [
        { src: "images/travel/south-america-2023/07-la-paz-group.jpg", caption: "The whole group on the edge" },
        { src: "images/travel/south-america-2023/07-la-paz-ride.jpg", caption: "On the way down" },
      ] },
      { type: "gallery", shape: "4 / 3", images: [
        { src: "images/travel/south-america-2023/07-la-paz-border.jpg", caption: "Leaving Peru" },
        { src: "images/travel/south-america-2023/07-la-paz-titicaca.jpg", caption: "Lake Titicaca" },
      ] },
      { type: "heading", text: "Uyuni, Bolivia" },
      { type: "text", text: "A few days by 4x4 across a landscape that barely looks like Earth. It began at a graveyard of old steam trains, then came the salt flats: white to the horizon, with an island of giant cacti in the middle." },
      { type: "gallery", shape: "4 / 3", images: [
        { src: "images/travel/south-america-2023/08-uyuni-train.jpg", caption: "The train cemetery" },
        { src: "images/travel/south-america-2023/08-uyuni-salt-flat.jpg", caption: "Salar de Uyuni" },
      ] },
      { type: "gallery", shape: "3 / 4", images: [
        { src: "images/travel/south-america-2023/08-uyuni-cactus.jpg", caption: "Cactus island" },
        { src: "images/travel/south-america-2023/08-uyuni-sunset.jpg", caption: "Sunset on the salt" },
      ] },
      { type: "text", text: "Past the salt it was volcanoes, flamingo lagoons and a night sky full of stars." },
      { type: "gallery", shape: "4 / 3", images: [
        { src: "images/travel/south-america-2023/08-uyuni-volcano.jpg", caption: "Ollagüe volcano" },
        { src: "images/travel/south-america-2023/08-uyuni-flamingos.jpg", caption: "Flamingos at 4,000 m" },
        { src: "images/travel/south-america-2023/08-uyuni-viscacha.jpg", caption: "A viscacha in the rocks" },
      ] },
      { type: "image", src: "images/travel/south-america-2023/08-uyuni-milky-way.jpg", caption: "The Milky Way over the desert", wide: true },
      { type: "heading", text: "Atacama Desert, Chile" },
      { type: "text", text: "Over the border is the driest desert in the world. From the adobe streets of San Pedro I visited turquoise salt lagoons, the red rocks of Piedras Rojas, and a sand dune with a snowboard." },
      { type: "image", src: "images/travel/south-america-2023/09-atacama-lagoon.jpg", caption: "Salt lagoon in the Atacama", wide: true },
      { type: "gallery", shape: "4 / 3", images: [
        { src: "images/travel/south-america-2023/09-atacama-sandboard.jpg", caption: "Sandboarding" },
        { src: "images/travel/south-america-2023/09-atacama-piedras-rojas.jpg", caption: "Piedras Rojas" },
        { src: "images/travel/south-america-2023/09-atacama-san-pedro.jpg", caption: "San Pedro de Atacama" },
      ] },
      { type: "heading", text: "Santiago, Chile" },
      { type: "text", text: "Back in a big city, with the snowy Andes behind it. The Museum of Memory, with its wall of portraits of those killed or disappeared under the dictatorship, was the part that stayed with me." },
      { type: "gallery", shape: "4 / 3", images: [
        { src: "images/travel/south-america-2023/10-santiago-view.jpg", caption: "Santiago from San Cristóbal Hill" },
        { src: "images/travel/south-america-2023/10-santiago-la-moneda.jpg", caption: "La Moneda Palace" },
        { src: "images/travel/south-america-2023/10-santiago-memory.jpg", caption: "The Museum of Memory" },
      ] },
      { type: "text", text: "Then a bus straight over the mountains to Argentina." },
      { type: "image", src: "images/travel/south-america-2023/10-santiago-andes.jpg", caption: "Crossing the Andes", wide: true },
      { type: "heading", text: "Mendoza, Argentina" },
      { type: "text", text: "Mendoza was for steak, a hammock by the river, and running off a mountain with a paraglider." },
      { type: "image", src: "images/travel/south-america-2023/11-mendoza-launch.jpg", caption: "The launch site", wide: true },
      { type: "gallery", shape: "4 / 3", images: [
        { src: "images/travel/south-america-2023/11-mendoza-paragliding.jpg", caption: "Airborne" },
        { src: "images/travel/south-america-2023/11-mendoza-steak.jpg", caption: "Argentine steak" },
        { src: "images/travel/south-america-2023/11-mendoza-hammock.jpg", caption: "Recovery day" },
      ] },
      { type: "heading", text: "Buenos Aires, Argentina" },
      { type: "text", text: "The highlight of Buenos Aires was a Boca Juniors match at La Bombonera. The whole stadium sings, and it doesn't stop." },
      { type: "image", src: "images/travel/south-america-2023/12-buenos-aires-bombonera.jpg", caption: "La Bombonera", wide: true },
      { type: "gallery", shape: "3 / 4", images: [
        { src: "images/travel/south-america-2023/12-buenos-aires-jersey.jpg", caption: "Dressed for the occasion" },
        { src: "images/travel/south-america-2023/12-buenos-aires-obelisk.jpg", caption: "The Obelisk" },
      ] },
      { type: "text", text: "Away from the stadium there were the painted houses of La Boca and the Sunday market in San Telmo." },
      { type: "gallery", shape: "4 / 3", images: [
        { src: "images/travel/south-america-2023/12-buenos-aires-la-boca.jpg", caption: "La Boca" },
        { src: "images/travel/south-america-2023/12-buenos-aires-san-telmo.jpg", caption: "San Telmo market" },
        { src: "images/travel/south-america-2023/12-buenos-aires-bridge.jpg", caption: "Puente de la Mujer" },
      ] },
      { type: "heading", text: "Iguazú Falls, Argentina & Brazil" },
      { type: "text", text: "Hundreds of waterfalls in the middle of the jungle, seen from both sides of the border. There were rainbows everywhere, and coatis and monkeys along the trails." },
      { type: "image", src: "images/travel/south-america-2023/13-iguazu-rainbow.jpg", caption: "A rainbow over the falls", wide: true },
      { type: "gallery", shape: "4 / 3", images: [
        { src: "images/travel/south-america-2023/13-iguazu-falls.jpg", caption: "The falls from the Brazilian side" },
        { src: "images/travel/south-america-2023/13-iguazu-devils-throat.jpg", caption: "The Devil's Throat" },
      ] },
      { type: "gallery", shape: "4 / 3", images: [
        { src: "images/travel/south-america-2023/13-iguazu-coati.jpg", caption: "A coati sneaking up" },
        { src: "images/travel/south-america-2023/13-iguazu-monkey.jpg", caption: "A capuchin monkey" },
        { src: "images/travel/south-america-2023/13-iguazu-macaw.jpg", caption: "A macaw at the bird park" },
      ] },
      { type: "heading", text: "São Paulo, Brazil" },
      { type: "text", text: "São Paulo is enormous. I walked the old centre from the cathedral to the packed street bars, and went looking for street art after dark." },
      { type: "gallery", shape: "3 / 4", images: [
        { src: "images/travel/south-america-2023/14-sao-paulo-cathedral.jpg", caption: "São Paulo Cathedral" },
        { src: "images/travel/south-america-2023/14-sao-paulo-pele.jpg", caption: "Batman and Pelé" },
      ] },
      { type: "gallery", shape: "4 / 3", images: [
        { src: "images/travel/south-america-2023/14-sao-paulo-street.jpg", caption: "Afternoon drinks downtown" },
        { src: "images/travel/south-america-2023/14-sao-paulo-centro.jpg", caption: "The old centre" },
      ] },
      { type: "heading", text: "Rio de Janeiro, Brazil" },
      { type: "text", text: "The last stop, and a good one to end on. I saw Rio from the beach, from the feet of Christ the Redeemer, and from a hang glider over the rainforest." },
      { type: "image", src: "images/travel/south-america-2023/15-rio-hang-gliding.jpg", caption: "Hang gliding over Rio", wide: true },
      { type: "gallery", shape: "3 / 4", images: [
        { src: "images/travel/south-america-2023/15-rio-christ.jpg", caption: "Christ the Redeemer" },
        { src: "images/travel/south-america-2023/15-rio-promenade.jpg", caption: "The beach promenade" },
      ] },
      { type: "gallery", shape: "4 / 3", images: [
        { src: "images/travel/south-america-2023/15-rio-lagoon.jpg", caption: "The view from Corcovado" },
        { src: "images/travel/south-america-2023/15-rio-selaron.jpg", caption: "The Selarón Steps" },
      ] },
    ],
  },
  {
    id: "europe-2022",
    title: "Europe",
    location: "",                             // optional, shown before the date
    date: "2022",
    cover: "images/travel/europe-2022/cover.jpg",
    summary: "Iron Maiden concert in Berlin, then Amsterdam, Paris, and London.",
    content: [
      { type: "text", text: "Two weeks, four countries, and one very loud reason to start in Berlin." },
      { type: "heading", text: "Berlin, Germany" },
      { type: "text", text: "I started at Checkpoint Charlie at nine in the morning and walked the rest of Berlin's history from there: the Reichstag, the Brandenburg Gate, and what's left of the Wall." },
      { type: "image", src: "images/travel/europe-2022/01-berlin-brandenburg-gate.jpg", caption: "The Brandenburg Gate", wide: true },
      { type: "gallery", shape: "3 / 4", images: [
        { src: "images/travel/europe-2022/01-berlin-wall.jpg", caption: "The East Side Gallery" },
        { src: "images/travel/europe-2022/01-berlin-beer.jpg", caption: "Lunch, more or less" },
      ] },
      { type: "gallery", shape: "3 / 2", images: [
        { src: "images/travel/europe-2022/01-berlin-checkpoint-charlie.jpg", caption: "Checkpoint Charlie" },
        { src: "images/travel/europe-2022/01-berlin-reichstag.jpg", caption: "The Reichstag" },
        { src: "images/travel/europe-2022/01-berlin-cathedral.jpg", caption: "Berlin Cathedral and the TV Tower" },
      ] },
      { type: "text", text: "Then came the main event: Iron Maiden at the Waldbühne, an open-air amphitheatre in the woods. This is “The Clansman”, with Bruce Dickinson swinging a sword and Eddie looking on from the backdrop." },
      { type: "video", src: "images/travel/europe-2022/01-berlin-iron-maiden.mp4", poster: "images/travel/europe-2022/01-berlin-iron-maiden.jpg", caption: "Iron Maiden at the Waldbühne, July 4, 2022", wide: true },
      { type: "text", text: "The next morning was a little quieter, at the Pergamon Museum, where the blue gate of ancient Babylon stands indoors." },
      { type: "image", src: "images/travel/europe-2022/01-berlin-ishtar-gate.jpg", caption: "The Ishtar Gate", wide: true },
      { type: "heading", text: "Amsterdam, Netherlands" },
      { type: "text", text: "I was in Amsterdam by sunset that same day, just as the light turned gold along the Amstel." },
      { type: "gallery", shape: "3 / 2", images: [
        { src: "images/travel/europe-2022/02-amsterdam-amstel-hotel.jpg", caption: "Last light on the Amstel Hotel" },
        { src: "images/travel/europe-2022/02-amsterdam-canal.jpg", caption: "Houses straight out of the water" },
      ] },
      { type: "text", text: "The next few days were for the masters, Van Gogh and Rembrandt, plus raw herring, the Heineken brewery and a boat through the canals." },
      { type: "gallery", shape: "2 / 3", images: [
        { src: "images/travel/europe-2022/02-amsterdam-van-gogh.jpg", caption: "Van Gogh, by Van Gogh" },
        { src: "images/travel/europe-2022/02-amsterdam-rembrandt.jpg", caption: "Rembrandt, by Rembrandt" },
      ] },
      { type: "image", src: "images/travel/europe-2022/02-amsterdam-boat.jpg", caption: "On the Amstel", wide: true },
      { type: "gallery", shape: "3 / 2", images: [
        { src: "images/travel/europe-2022/02-amsterdam-rijksmuseum.jpg", caption: "The Rijksmuseum" },
        { src: "images/travel/europe-2022/02-amsterdam-houseboat.jpg", caption: "A houseboat with a better garden than most houses" },
        { src: "images/travel/europe-2022/02-amsterdam-heineken.jpg", caption: "Inside the Heineken brewery" },
      ] },
      { type: "gallery", shape: "3 / 4", images: [
        { src: "images/travel/europe-2022/02-amsterdam-bikes.jpg", caption: "Bikes, everywhere" },
        { src: "images/travel/europe-2022/02-amsterdam-herring.jpg", caption: "Raw herring with onions and pickles" },
      ] },
      { type: "heading", text: "London, England" },
      { type: "text", text: "My first day in London started with the Rosetta Stone and ended at Buckingham Palace, with Trafalgar Square, Churchill's War Rooms and Big Ben in between." },
      { type: "image", src: "images/travel/europe-2022/03-london-big-ben.jpg", caption: "Big Ben, 5:10 pm", wide: true },
      { type: "gallery", shape: "2 / 3", images: [
        { src: "images/travel/europe-2022/03-london-mummy.jpg", caption: "An Egyptian coffin at the British Museum" },
        { src: "images/travel/europe-2022/03-london-winged-bull.jpg", caption: "A winged bull from ancient Assyria" },
      ] },
      { type: "gallery", shape: "3 / 2", images: [
        { src: "images/travel/europe-2022/03-london-rosetta-stone.jpg", caption: "The Rosetta Stone, up close" },
        { src: "images/travel/europe-2022/03-london-trafalgar-square.jpg", caption: "Trafalgar Square" },
        { src: "images/travel/europe-2022/03-london-war-rooms.jpg", caption: "The Churchill War Rooms" },
      ] },
      { type: "gallery", shape: "3 / 2", images: [
        { src: "images/travel/europe-2022/03-london-westminster-abbey.jpg", caption: "Westminster Abbey" },
        { src: "images/travel/europe-2022/03-london-buckingham-palace.jpg", caption: "Buckingham Palace" },
      ] },
      { type: "text", text: "The second day was along the Thames, then a night at the orchestra. Not quite Iron Maiden, but close." },
      { type: "image", src: "images/travel/europe-2022/03-london-tower-bridge.jpg", caption: "Tower Bridge", wide: true },
      { type: "gallery", shape: "3 / 2", images: [
        { src: "images/travel/europe-2022/03-london-hms-belfast.jpg", caption: "HMS Belfast" },
        { src: "images/travel/europe-2022/03-london-orchestra.jpg", caption: "A night at the orchestra" },
      ] },
      { type: "heading", text: "Paris, France" },
      { type: "text", text: "Paris began above ground, along the Seine and up to the Panthéon, and finished the day far below it in the Catacombs, where the walls are made of the bones of millions of Parisians." },
      { type: "gallery", shape: "3 / 2", images: [
        { src: "images/travel/europe-2022/04-paris-seine.jpg", caption: "The Seine" },
        { src: "images/travel/europe-2022/04-paris-pantheon.jpg", caption: "The Panthéon" },
      ] },
      { type: "image", src: "images/travel/europe-2022/04-paris-catacombs.jpg", caption: "The Catacombs", wide: true },
      { type: "heading", text: "Normandy, France" },
      { type: "text", text: "I took a day to go out to Juno Beach, where Canadian troops landed on D-Day. More than 2,000 of them are buried nearby at Bény-sur-Mer, in rows of white headstones with maple leaves carved into them." },
      { type: "image", src: "images/travel/europe-2022/05-normandy-cemetery.jpg", caption: "The Canadian War Cemetery at Bény-sur-Mer", wide: true },
      { type: "gallery", shape: "3 / 2", images: [
        { src: "images/travel/europe-2022/05-normandy-memorial.jpg", caption: "The liberation memorial at Courseulles-sur-Mer" },
        { src: "images/travel/europe-2022/05-normandy-flags.jpg", caption: "The flags of Canada and France" },
      ] },
      { type: "heading", text: "Bastille Day, Paris" },
      { type: "text", text: "I was back in Paris for July 14, France's national day. I saw the Eiffel Tower in the morning, then Napoleon's tomb and the Louvre in the afternoon." },
      { type: "image", src: "images/travel/europe-2022/06-paris-louvre.jpg", caption: "The Louvre", wide: true },
      { type: "gallery", shape: "3 / 2", images: [
        { src: "images/travel/europe-2022/06-paris-mona-lisa.jpg", caption: "Everyone's view of the Mona Lisa" },
        { src: "images/travel/europe-2022/06-paris-liberty.jpg", caption: "Liberty Leading the People" },
      ] },
      { type: "gallery", shape: "2 / 3", images: [
        { src: "images/travel/europe-2022/06-paris-eiffel-tower.jpg", caption: "The Eiffel Tower by day" },
        { src: "images/travel/europe-2022/06-paris-napoleon.jpg", caption: "Napoleon's tomb" },
      ] },
      { type: "text", text: "That night there was a concert on the Champ de Mars, and then the whole tower went up in fireworks." },
      { type: "gallery", shape: "2 / 3", images: [
        { src: "images/travel/europe-2022/06-paris-tricolore.jpg", caption: "The tower in blue, white and red" },
        { src: "images/travel/europe-2022/06-paris-fireworks.jpg", caption: "Bastille Day fireworks" },
      ] },
      { type: "heading", text: "Versailles, France" },
      { type: "text", text: "The last stop was the Palace of Versailles: a hall of mirrors, gardens that run to the horizon, and at the far end, the little village built for Marie Antoinette." },
      { type: "image", src: "images/travel/europe-2022/07-versailles-orangery.jpg", caption: "The Orangery gardens", wide: true },
      { type: "image", src: "images/travel/europe-2022/07-versailles-hall-of-mirrors.jpg", caption: "The Hall of Mirrors" },
      { type: "gallery", shape: "3 / 2", images: [
        { src: "images/travel/europe-2022/07-versailles-apollo.jpg", caption: "The Apollo Fountain" },
        { src: "images/travel/europe-2022/07-versailles-hamlet.jpg", caption: "The Queen's Hamlet" },
      ] },
    ],
  },
];
