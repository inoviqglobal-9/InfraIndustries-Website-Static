/**
 * Centralized Factors & Product Catalogue Data — Kirti Industries
 * ---------------------------------------------------------------------------
 * 5 primary factor categories × 20 individual products:
 *   01 Bridges            (3 products)
 *   02 Roads & Highways   (3 products)
 *   03 Buildings          (4 products)
 *   04 Tunnels            (4 products)
 *   05 Industrial         (6 products — proposed entries, configurable)
 *
 * All product images reside under `public/images/factors/<categorySlug>/`.
 * To replace any image, overwrite the matching WebP file without editing code.
 * Do NOT add unverified specs, certifications, dimensions, ratings, or prices.
 */

export const SPECIFICATION_NOTICE =
  'Technical specifications and customized dimensions are available upon enquiry.';

export const factorsData = [
  {
    id: 'bridges',
    number: '01',
    slug: 'bridges',
    title: 'Bridges',
    icon: 'Waypoints',
    coverImage: '/images/factors/bridges/cover.webp',
    coverAlt: 'Modern bridge structure representing Kirti Industries bridge engineering components',
    description:
      'Kirti Industries provides specialized rubber and engineering components designed for modern bridge infrastructure, including expansion joint seals, elastomeric bearings, and void forming spiral tubes. These solutions support structural movement, effective load transfer, construction efficiency, and environmental protection, contributing to durable bridge systems and reliable performance under demanding traffic and weather conditions.',
    products: [
      {
        id: 'rubber-seal-expansion-joint',
        slug: 'rubber-seal-expansion-joint',
        name: 'Rubber Seal for Expansion Joint',
        image: '/images/factors/bridges/rubber-seal-expansion-joint.webp',
        alt: 'Black extruded rubber expansion joint sealing profiles positioned against a modern concrete bridge expansion joint',
        description:
          'Rubber seals for expansion joints are engineered to accommodate structural movement caused by temperature variations, traffic loads, and environmental conditions. Their flexible profiles help prevent water, dust, and debris from entering bridge joints, supporting effective sealing, reduced maintenance requirements, structural protection, and reliable performance across demanding bridge and flyover infrastructure applications.',
        applications: [
          'Highway and expressway bridge expansion joints',
          'Elevated urban flyovers and viaduct decks',
          'Railway overbridges and approach slabs',
          'Structures subject to thermal and traffic movement',
        ],
        features: [
          'Flexible extruded profile supporting joint movement',
          'Helps block ingress of water, dust, and debris',
          'Supports reduced ongoing joint maintenance requirements',
          'Engineered for demanding outdoor traffic exposure',
        ],
        isProposed: false,
      },
      {
        id: 'elastomeric-bearing',
        slug: 'elastomeric-bearing',
        name: 'Elastomeric Bearing',
        image: '/images/factors/bridges/elastomeric-bearing.webp',
        alt: 'Rectangular black laminated elastomeric bridge bearing displayed beneath a concrete bridge girder',
        description:
          'Elastomeric bearings are specialized structural components designed to transfer bridge loads while accommodating controlled rotation, vibration, and horizontal movement. Manufactured using suitable elastomeric materials and reinforcement configurations, these bearings support effective load distribution, structural flexibility, reduced stress concentration, and dependable performance in bridges, flyovers, elevated structures, and other demanding infrastructure applications.',
        applications: [
          'Concrete and steel bridge girder supports',
          'Urban flyovers and elevated viaduct piers',
          'Highway interchanges and approach spans',
          'Heavy civil structures requiring controlled movement',
        ],
        features: [
          'Transfers superstructure loads to supporting piers',
          'Accommodates controlled rotation, vibration, and shear movement',
          'Supports uniform load distribution and reduced stress concentration',
          'Configurable elastomeric and reinforcement layouts',
        ],
        isProposed: false,
      },
      {
        id: 'void-forming-spiral-tubes',
        slug: 'void-forming-spiral-tubes',
        name: 'Void Forming Spiral Tubes',
        image: '/images/factors/bridges/void-forming-spiral-tubes.webp',
        alt: 'Corrugated spiral void forming tubes with hollow interiors arranged beside precast concrete bridge components',
        description:
          'Void forming spiral tubes are engineered components used to create controlled hollow sections within concrete structures, helping optimize material consumption and structural weight. Their durable spiral construction supports dimensional stability during concrete placement, efficient installation, and consistent void formation, making them suitable for precast bridge elements and specialized civil engineering applications.',
        applications: [
          'Precast concrete bridge deck slabs and girders',
          'Hollow-core structural concrete elements',
          'Elevated roadway and viaduct construction',
          'Specialized civil engineering concrete pours',
        ],
        features: [
          'Forms controlled hollow sections within concrete members',
          'Helps optimize concrete consumption and dead weight',
          'Spiral ribbed geometry supports stability during placement',
          'Designed for convenient on-site handling and positioning',
        ],
        isProposed: false,
      },
    ],
  },
  {
    id: 'roads-highways',
    number: '02',
    slug: 'roads-highways',
    title: 'Roads & Highways',
    icon: 'Route',
    coverImage: '/images/factors/roads-highways/cover.webp',
    coverAlt: 'Modern asphalt highway corridor representing roads and highways safety infrastructure components',
    description:
      'Our roads and highways product category features engineered safety and infrastructure components designed to support modern transportation networks. Including metal crash barriers, galvanized octagonal poles, and rubber speed humps, these solutions contribute to improved traffic management, roadside protection, infrastructure durability, and safer movement across highways, expressways, urban roads, and commercial developments.',
    products: [
      {
        id: 'metal-crash-barrier',
        slug: 'metal-crash-barrier',
        name: 'Metal Crash Barrier',
        image: '/images/factors/roads-highways/metal-crash-barrier.webp',
        alt: 'Galvanized steel W-beam metal crash barriers installed along a modern asphalt expressway',
        description:
          'Metal crash barriers are engineered roadside safety systems designed to help contain errant vehicles and reduce collision severity along highways, curves, and elevated road sections. Featuring galvanized steel construction and suitable supporting components, these barriers provide corrosion resistance, structural durability, and dependable roadside protection when correctly installed according to applicable engineering requirements.',
        applications: [
          'National highways and access-controlled expressways',
          'Curved road alignments and steep highway embankments',
          'Elevated flyover edges and bridge approach sections',
          'Median separation along high-speed corridors',
        ],
        features: [
          'Helps redirect and contain errant vehicles safely',
          'Galvanized steel finish supporting corrosion resistance',
          'Compatible with engineered posts and fastening assemblies',
          'Designed for long-term roadside structural durability',
        ],
        isProposed: false,
      },
      {
        id: 'gi-octagonal-pole',
        slug: 'gi-octagonal-pole',
        name: 'GI Octagonal Pole',
        image: '/images/factors/roads-highways/gi-octagonal-pole.webp',
        alt: 'Galvanized octagonal steel poles with base plates and mounting holes beside a modern highway',
        description:
          'GI octagonal poles are galvanized steel structural components designed for street lighting, highway illumination, and suitable infrastructure mounting applications. Their tapered octagonal geometry provides structural efficiency, while protective galvanization helps resist corrosion and environmental exposure. These poles support durable installation, functional infrastructure development, and reliable outdoor performance under specified design conditions.',
        applications: [
          'Highway and expressway lighting installations',
          'Urban arterial streets and commercial campuses',
          'Industrial parks and logistics yards',
          'Parking facilities and civic outdoor lighting',
        ],
        features: [
          'Tapered octagonal geometry for efficient structural strength',
          'Galvanized protection against weather and corrosion',
          'Base plate mounting designed for stable installation',
          'Suitable for varied outdoor illumination configurations',
        ],
        isProposed: false,
      },
      {
        id: 'rubber-speed-humps',
        slug: 'rubber-speed-humps',
        name: 'Rubber Speed Humps',
        image: '/images/factors/roads-highways/rubber-speed-humps.webp',
        alt: 'Black and yellow modular rubber speed humps installed across an asphalt roadway',
        description:
          'Rubber speed humps are modular traffic calming components designed to encourage controlled vehicle speeds in residential areas, parking facilities, industrial premises, and commercial developments. Featuring durable rubber construction, textured surfaces, and contrasting visibility elements, these products support improved pedestrian safety, convenient installation, effective traffic management, and reliable performance under regular vehicle movement.',
        applications: [
          'Residential townships and gated community roads',
          'Commercial malls, offices, and parking decks',
          'Industrial plants, warehouses, and gate entries',
          'School zones and pedestrian crossing approaches',
        ],
        features: [
          'Modular interlocking segments for adaptable road widths',
          'High-contrast black and yellow visibility finish',
          'Textured anti-skid surface for tire traction',
          'Durable rubber body suited for continuous vehicle traffic',
        ],
        isProposed: false,
      },
    ],
  },
  {
    id: 'buildings',
    number: '03',
    slug: 'buildings',
    title: 'Buildings',
    icon: 'Building2',
    coverImage: '/images/factors/buildings/cover.webp',
    coverAlt: 'Modern commercial and residential building architecture representing structural sealing and waterproofing',
    description:
      'Kirti Industries offers specialized rubber sealing and waterproofing solutions designed for modern residential, commercial, and institutional construction. Our building product category includes compression seals, hydrophilic swelling rubber, waterproofing sheets, and PVC water stop seals, supporting effective moisture protection, structural joint sealing, environmental resistance, and durable performance across diverse building infrastructure applications.',
    products: [
      {
        id: 'compression-rubber-seal',
        slug: 'compression-rubber-seal',
        name: 'Compression Rubber Seal',
        image: '/images/factors/buildings/compression-rubber-seal.webp',
        alt: 'Black hollow compression rubber sealing profiles displayed against a modern building expansion joint',
        description:
          'Compression rubber seals are flexible sealing components designed to accommodate movement within structural joints while helping prevent moisture, dust, and debris penetration. Their engineered cross-sectional profiles support controlled compression, effective sealing contact, and installation flexibility, making them suitable for building expansion joints, concrete structures, and various architectural applications requiring dependable environmental protection.',
        applications: [
          'Building floor, wall, and roof expansion joints',
          'Commercial complexes and institutional facades',
          'Concrete parking decks and podium joints',
          'Precast architectural panel interfaces',
        ],
        features: [
          'Multiple hollow cross-sections supporting controlled compression',
          'Helps resist moisture, dust, and debris ingress',
          'Flexible sealing performance across joint movement',
          'Suitable for varied structural and architectural gaps',
        ],
        isProposed: false,
      },
      {
        id: 'hydrophilic-swelling-rubber',
        slug: 'hydrophilic-swelling-rubber',
        name: 'Hydrophilic Swelling Rubber',
        image: '/images/factors/buildings/hydrophilic-swelling-rubber.webp',
        alt: 'Coiled hydrophilic swelling rubber waterstop strips beside a concrete construction joint',
        description:
          'Hydrophilic swelling rubber is a specialized sealing material designed to expand upon contact with water, helping close gaps within suitable concrete construction joints. Its controlled swelling characteristics support effective water ingress prevention, installation convenience, and structural moisture protection across foundations, basements, retaining walls, and other civil engineering applications exposed to groundwater.',
        applications: [
          'Foundation and basement slab construction joints',
          'Retaining walls and underground concrete chambers',
          'Water-retaining structures and utility pits',
          'Pipe penetrations and concrete cold joints',
        ],
        features: [
          'Expands on water contact to seal micro-gaps in joints',
          'Controlled swelling behavior suitable for concrete assemblies',
          'Compact strip format for straightforward placement',
          'Supports moisture protection in groundwater-exposed zones',
        ],
        isProposed: false,
      },
      {
        id: 'waterproofing-rubber-sheet',
        slug: 'waterproofing-rubber-sheet',
        name: 'Waterproofing Rubber Sheet',
        image: '/images/factors/buildings/waterproofing-rubber-sheet.webp',
        alt: 'Rolled and unrolled waterproofing rubber membrane sheets showing surface texture and flexibility',
        description:
          'Waterproofing rubber sheets are flexible protective membranes designed to help prevent moisture penetration across suitable building surfaces and structural assemblies. Their resilient material properties support effective coverage, environmental resistance, and installation adaptability, making them suitable for foundations, roofs, basements, and other construction applications requiring dependable waterproofing protection and improved long-term structural durability.',
        applications: [
          'Building roofs, terraces, and podium decks',
          'Below-grade foundations and basement envelopes',
          'Retaining walls and damp-proof course assemblies',
          'Commercial and residential wet-area protection',
        ],
        features: [
          'Flexible sheet membrane adapting to surface contours',
          'Helps block water and moisture seepage effectively',
          'Resilient rubber construction for outdoor exposure',
          'Available in roll formats for broad area coverage',
        ],
        isProposed: false,
      },
      {
        id: 'pvc-water-stop-seal',
        slug: 'pvc-water-stop-seal',
        name: 'PVC Water Stop Seal',
        image: '/images/factors/buildings/pvc-water-stop-seal.webp',
        alt: 'Rolled ribbed PVC water stop seal profile with central expansion bulb',
        description:
          'PVC water stop seals are engineered profiles designed to restrict water movement through concrete construction and expansion joints. Their flexible geometry, ribbed surfaces, and suitable material composition support effective anchorage and sealing within concrete structures, helping protect basements, foundations, retaining walls, and water retaining structures against unwanted seepage under specified conditions.',
        applications: [
          'Basement walls, lift pits, and foundation slabs',
          'Overhead and underground water storage tanks',
          'Sewage treatment basins and retaining structures',
          'Expansion and construction joints in reinforced concrete',
        ],
        features: [
          'Ribbed flanges aiding secure mechanical anchorage in concrete',
          'Central bulb geometry accommodates slight joint movement',
          'Helps restrict seepage across construction joints',
          'Flexible extruded profile for reliable positioning',
        ],
        isProposed: false,
      },
    ],
  },
  {
    id: 'tunnels',
    number: '04',
    slug: 'tunnels',
    title: 'Tunnels',
    icon: 'TrainFrontTunnel',
    coverImage: '/images/factors/tunnels/cover.webp',
    coverAlt: 'Modern illuminated transportation tunnel interior representing underground sealing and connection systems',
    description:
      'Our tunnel infrastructure category includes specialized rubber seals and segment connection components designed for underground construction applications. Featuring tunnel segment rubber seals, connecting components, threaded sockets, and smart blocks, these solutions support effective segment assembly, water ingress protection, structural alignment, and dependable performance within demanding metro, railway, and underground infrastructure environments.',
    products: [
      {
        id: 'tunnel-segment-rubber-seal',
        slug: 'tunnel-segment-rubber-seal',
        name: 'Tunnel Segment Rubber Seal',
        image: '/images/factors/tunnels/tunnel-segment-rubber-seal.webp',
        alt: 'Black EPDM tunnel segment gasket profile with hollow cross-section geometry',
        description:
          'Tunnel segment rubber seals are precision-engineered gasket profiles designed to provide effective sealing between precast concrete tunnel lining segments. Their flexible cross-sectional geometry supports controlled compression and resistance to water ingress, helping maintain joint integrity and structural protection across metro tunnels, railway tunnels, underground passages, and other suitable segmental lining applications.',
        applications: [
          'Metro rail segmental concrete tunnel rings',
          'Mainline railway and highway bored tunnels',
          'Underground utility and stormwater tunnels',
          'Subterranean passages in groundwater conditions',
        ],
        features: [
          'Precision gasket cross-section for segment groove fit',
          'Supports controlled compression along ring and radial joints',
          'Helps resist groundwater seepage into tunnel interiors',
          'Designed for demanding underground construction environments',
        ],
        isProposed: false,
      },
      {
        id: 'segment-connecting-components',
        slug: 'segment-connecting-components',
        name: 'Segment Connecting Components',
        image: '/images/factors/tunnels/segment-connecting-components.webp',
        alt: 'Segmental concrete tunnel assembly representing segment connecting components',
        description:
          'Segment connecting components are engineered fastening elements designed to support accurate alignment and secure assembly of precast concrete tunnel segments. Their robust construction and dimensional precision contribute to effective installation, controlled connection performance, and structural continuity, making them suitable for underground infrastructure projects requiring dependable segment assembly under specified engineering conditions.',
        applications: [
          'Precast concrete tunnel lining ring assembly',
          'Longitudinal and circumferential segment joints',
          'Metro and rapid transit tunneling works',
          'Heavy underground civil engineering structures',
        ],
        features: [
          'Supports accurate alignment during segment erection',
          'Robust metallic construction for underground assembly',
          'Engineered compatibility with segmental concrete joints',
          'Contributes to consistent, repeatable installation flow',
        ],
        isProposed: false,
      },
      {
        id: 'threaded-sockets',
        slug: 'threaded-sockets',
        name: 'Threaded Sockets',
        image: '/images/factors/tunnels/threaded-sockets.webp',
        alt: 'Cylindrical metallic threaded sockets for precast concrete tunnel segment fastening',
        description:
          'Threaded sockets are precision-manufactured connection components designed to provide secure fastening interfaces within suitable precast concrete and tunnel segment assemblies. Their accurately formed internal threads support reliable engagement with compatible fasteners, installation efficiency, and controlled connection performance, contributing to effective structural assembly across underground infrastructure and specialized civil engineering construction applications.',
        applications: [
          'Cast-in anchors for precast tunnel segments',
          'Mechanical lifting and handling interfaces',
          'Fastening points for tunnel utilities and brackets',
          'Specialized precast concrete civil engineering assemblies',
        ],
        features: [
          'Accurately formed internal threads for reliable engagement',
          'Cylindrical metallic construction for cast-in integration',
          'Supports efficient assembly with compatible fasteners',
          'Designed for consistent connection repeatability',
        ],
        isProposed: false,
      },
      {
        id: 'smart-blocks-and-variants',
        slug: 'smart-blocks-and-variants',
        name: 'Smart Blocks and Variants',
        image: '/images/factors/tunnels/smart-blocks-and-variants.webp',
        alt: 'Tunnel segment construction environment representing smart blocks and connection variants',
        description:
          'Smart blocks and their variants are specialized components designed to support positioning, alignment, and connection requirements within suitable tunnel segment assemblies. Their engineered geometry and configurable dimensions allow adaptation to specific construction requirements, supporting installation efficiency, consistent component placement, and dependable assembly performance across modern underground infrastructure and precast engineering applications.',
        applications: [
          'Segmental tunnel lining positioning interfaces',
          'Underground precast concrete connection systems',
          'Automated and manual ring erection assemblies',
          'Customized civil engineering alignment requirements',
        ],
        features: [
          'Engineered block geometry supporting accurate placement',
          'Multiple variants adaptable to project requirements',
          'Facilitates consistent alignment across adjacent segments',
          'Designed for efficient underground precast workflows',
        ],
        isProposed: false,
      },
    ],
  },
  {
    id: 'industrial',
    number: '05',
    slug: 'industrial',
    title: 'Industrial',
    icon: 'Factory',
    coverImage: '/images/factors/industrial/cover.webp',
    coverAlt: 'Industrial manufacturing facility representing Kirti Industries industrial rubber components',
    description:
      'Kirti Industries presents a comprehensive industrial rubber product category designed to address diverse sealing, vibration control, and component protection requirements. Featuring extruded profiles, industrial gaskets, EPDM seals, rubber O-rings, expansion bellows, and anti-vibration pads, these solutions support manufacturing efficiency, equipment protection, and reliable performance across suitable industrial and mechanical applications.',
    isProposedCategory: true,
    proposedNotice:
      'Proposed catalogue entries — availability, manufacturing capability, and exact specifications are subject to client confirmation.',
    products: [
      {
        id: 'extruded-rubber-profiles',
        slug: 'extruded-rubber-profiles',
        name: 'Extruded Rubber Profiles',
        image: '/images/factors/industrial/extruded-rubber-profiles.webp',
        alt: 'Multiple black extruded rubber profiles with standard and custom cross-sectional shapes',
        description:
          'Extruded rubber profiles are versatile sealing and protective components designed for diverse industrial, construction, and mechanical applications. Available in suitable standard and customized cross-sectional geometries, these profiles support effective sealing, cushioning, edge protection, and environmental resistance, helping address specific dimensional requirements and contributing to dependable performance across various equipment and structural assemblies.',
        applications: [
          'Industrial enclosures, doors, and control panels',
          'Machinery edge protection and cushioning trims',
          'Structural joints and glazing interfaces',
          'Custom OEM mechanical and equipment assemblies',
        ],
        features: [
          'Supports D, U, hollow, and custom cross-sectional shapes',
          'Provides sealing, cushioning, and edge protection',
          'Adaptable to project-specific dimensional requirements',
          'Resilient elastomer performance across industrial settings',
        ],
        isProposed: true,
      },
      {
        id: 'industrial-rubber-gaskets',
        slug: 'industrial-rubber-gaskets',
        name: 'Industrial Rubber Gaskets',
        image: '/images/factors/industrial/industrial-rubber-gaskets.webp',
        alt: 'Black industrial rubber gaskets in circular and custom shapes with fastening holes',
        description:
          'Industrial rubber gaskets are specialized sealing components designed to create effective interfaces between compatible mechanical surfaces and assemblies. Manufactured in suitable material grades and dimensional configurations, these gaskets help control leakage, accommodate surface irregularities, and support equipment protection across industrial machinery, pipelines, manufacturing systems, and other applications requiring dependable sealing performance.',
        applications: [
          'Flanged pipelines and industrial process connections',
          'Machinery covers, housings, and access hatches',
          'HVAC ducts and mechanical equipment assemblies',
          'General manufacturing sealing interfaces',
        ],
        features: [
          'Available in circular, rectangular, and custom shapes',
          'Accommodates minor surface irregularities between flanges',
          'Helps control fluid, dust, and air leakage',
          'Configurable hole patterns upon enquiry',
        ],
        isProposed: true,
      },
      {
        id: 'epdm-rubber-seals',
        slug: 'epdm-rubber-seals',
        name: 'EPDM Rubber Seals',
        image: '/images/factors/industrial/epdm-rubber-seals.webp',
        alt: 'Black EPDM rubber sealing strips and extruded cross-sections',
        description:
          'EPDM rubber seals are engineered sealing components valued for their resistance to weathering, ozone exposure, and suitable environmental conditions. Their flexible material properties support effective sealing, controlled compression, and dimensional adaptability, making them appropriate for construction assemblies, industrial enclosures, infrastructure joints, and other compatible applications requiring durable environmental protection and reliable performance.',
        applications: [
          'Outdoor industrial cabinets and electrical enclosures',
          'Architectural curtain-wall and window sealing',
          'Infrastructure expansion and weatherproofing joints',
          'General equipment exposed to ozone and weathering',
        ],
        features: [
          'Valued for resistance to weathering and ozone exposure',
          'Flexible compression for reliable sealing contact',
          'Consistent matte finish extruded profile geometry',
          'Adaptable to indoor and outdoor service settings',
        ],
        isProposed: true,
      },
      {
        id: 'rubber-o-rings',
        slug: 'rubber-o-rings',
        name: 'Rubber O-Rings',
        image: '/images/factors/industrial/rubber-o-rings.webp',
        alt: 'Black rubber O-rings in multiple diameters and thicknesses',
        description:
          'Rubber O-rings are circular sealing components designed to prevent leakage between compatible mechanical surfaces under specified operating conditions. Available in different dimensions and suitable elastomeric materials, these components support effective sealing, convenient installation, and equipment reliability across hydraulic systems, pneumatic assemblies, industrial machinery, and other mechanical applications requiring controlled fluid or air containment.',
        applications: [
          'Hydraulic and pneumatic component interfaces',
          'Pumps, valves, and mechanical fluid systems',
          'Industrial machinery shafts and housing grooves',
          'Static and dynamic sealing assemblies as specified',
        ],
        features: [
          'Simple, space-efficient circular cross-section design',
          'Helps contain fluids and air across mating surfaces',
          'Multiple diameters and thicknesses configurable on enquiry',
          'Straightforward seating and maintenance replacement',
        ],
        isProposed: true,
      },
      {
        id: 'rubber-expansion-bellows',
        slug: 'rubber-expansion-bellows',
        name: 'Rubber Expansion Bellows',
        image: '/images/factors/industrial/rubber-expansion-bellows.webp',
        alt: 'Flexible black corrugated rubber expansion bellows with metallic mounting flanges beside industrial piping',
        description:
          'Rubber expansion bellows are flexible components designed to accommodate controlled movement, vibration, and dimensional variations within suitable mechanical and piping assemblies. Their engineered flexible geometry supports stress reduction, connection adaptability, and equipment protection, contributing to dependable operational performance across industrial systems where movement compensation and vibration isolation are important engineering requirements.',
        applications: [
          'Industrial water and utility piping networks',
          'Pump discharge and suction isolation connections',
          'HVAC plant room mechanical piping runs',
          'Systems requiring movement and vibration compensation',
        ],
        features: [
          'Corrugated elastomeric arch absorbs minor movement',
          'Helps reduce vibration transfer along piping runs',
          'Flanged end interfaces for mechanical installation',
          'Supports stress reduction on connected equipment',
        ],
        isProposed: true,
      },
      {
        id: 'anti-vibration-rubber-pads',
        slug: 'anti-vibration-rubber-pads',
        name: 'Anti-Vibration Rubber Pads',
        image: '/images/factors/industrial/anti-vibration-rubber-pads.webp',
        alt: 'Heavy-duty black ribbed anti-vibration rubber pads beneath a steel industrial machinery base',
        description:
          'Anti-vibration rubber pads are resilient support components designed to help reduce vibration transmission between industrial equipment and supporting surfaces. Their suitable material composition and textured geometry support stable equipment placement, cushioning, and controlled vibration isolation, contributing to machinery protection, improved operational comfort, and dependable performance across compatible manufacturing and mechanical installation environments.',
        applications: [
          'Industrial generators, compressors, and pumps',
          'HVAC condensers and rooftop mechanical units',
          'Workshop machine tools and heavy manufacturing bases',
          'Floor-mounted equipment requiring vibration dampening',
        ],
        features: [
          'Textured gripping surface helps minimize equipment creep',
          'Resilient rubber construction absorbs operational vibration',
          'Supports stable load placement and surface cushioning',
          'Configurable pad dimensions for machinery footprints',
        ],
        isProposed: true,
      },
    ],
  },
];

export const totalFactorCategories = factorsData.length;

export const totalFactorProducts = factorsData.reduce(
  (sum, category) => sum + category.products.length,
  0
);

export const getFactorBySlug = (slug) =>
  factorsData.find((category) => category.slug === slug);

export const getProductBySlugs = (categorySlug, productSlug) => {
  const category = getFactorBySlug(categorySlug);
  if (!category) return { category: null, product: null };
  const product = category.products.find((p) => p.slug === productSlug) || null;
  return { category, product };
};
