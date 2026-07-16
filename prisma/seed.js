const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const categoriesData = [
  // Division 1: DTC (12 Categories)
  {
    id: "building-hardware",
    name: "Building Hardware",
    icon: "fa-toolbox",
    division: "dtc",
    subcategories: [
      { id: "sub-hdw-handles", name: "Door Handles & Pulls" },
      { id: "sub-hdw-locks", name: "Door Locks & Knobs" },
      { id: "sub-hdw-closers", name: "Door Closers" },
      { id: "sub-hdw-hinges", name: "Hinges" },
      { id: "sub-hdw-bolts", name: "Tower Bolts" },
      { id: "sub-hdw-cabinet", name: "Cabinet Hardware" },
      { id: "sub-hdw-brackets", name: "Brackets" }
    ]
  },
  {
    id: "lighting",
    name: "Lighting Solutions",
    icon: "fa-lightbulb",
    division: "dtc",
    subcategories: [
      { id: "sub-lit-pendants", name: "Pendant Lights & Chandeliers" },
      { id: "sub-lit-fixtures", name: "Decorative Fixtures" },
      { id: "sub-lit-downlights", name: "LED Downlights" },
      { id: "sub-lit-smart", name: "Smart Lighting" },
      { id: "sub-lit-outdoor", name: "Outdoor Lights" }
    ]
  },
  {
    id: "pipes",
    name: "PVC & CPVC Pipes & Fittings",
    icon: "fa-faucet",
    division: "dtc",
    subcategories: [
      { id: "sub-pipe-pvc", name: "PVC Pipes" },
      { id: "sub-pipe-cpvc", name: "CPVC Pipes" },
      { id: "sub-pipe-pvcf", name: "PVC Fittings" },
      { id: "sub-pipe-cpvcf", name: "CPVC Fittings" },
      { id: "sub-pipe-valves", name: "Industrial Valves" }
    ]
  },
  {
    id: "switchgear",
    name: "Electrical Accessories & Switchgear",
    icon: "fa-toggle-on",
    division: "dtc",
    subcategories: [
      { id: "sub-swg-switches", name: "Switches" },
      { id: "sub-swg-sockets", name: "Sockets" },
      { id: "sub-swg-mcbs", name: "MCBs" },
      { id: "sub-swg-distrib", name: "Distribution Accessories" },
      { id: "sub-swg-plates", name: "Switch Plates" },
      { id: "sub-swg-boxes", name: "Switch Boxes" }
    ]
  },
  {
    id: "wires",
    name: "Wires & Cables",
    icon: "fa-bolt",
    division: "dtc",
    subcategories: [
      { id: "sub-wire-house", name: "House Wiring Wires" },
      { id: "sub-wire-industrial", name: "Industrial Cables" },
      { id: "sub-wire-armored", name: "Armored Cables" }
    ]
  },
  {
    id: "wood",
    name: "Wood & Boards",
    icon: "fa-tree",
    division: "dtc",
    subcategories: [
      { id: "sub-wood-ply", name: "Plywood" },
      { id: "sub-wood-block", name: "Block Boards" },
      { id: "sub-wood-mdf", name: "MDF" },
      { id: "sub-wood-particle", name: "Particle Boards" },
      { id: "sub-wood-laminates", name: "Laminates" },
      { id: "sub-wood-doors", name: "Doors" }
    ]
  },
  {
    id: "steel",
    name: "Steel & Metal Products",
    icon: "fa-cubes",
    division: "dtc",
    subcategories: [
      { id: "sub-stl-pipes", name: "Steel Pipes" },
      { id: "sub-stl-tubes", name: "Steel Tubes" },
      { id: "sub-stl-rods", name: "Steel Rods" },
      { id: "sub-stl-sheets", name: "Metallic Sheets" }
    ]
  },
  {
    id: "cctv",
    name: "CCTV & Surveillance",
    icon: "fa-video",
    division: "dtc",
    subcategories: [
      { id: "sub-cctv-dome", name: "Dome Cameras" },
      { id: "sub-cctv-bullet", name: "Bullet Cameras" },
      { id: "sub-cctv-dvrs", name: "DVRs" },
      { id: "sub-cctv-nvrs", name: "NVRs" },
      { id: "sub-cctv-access", name: "CCTV Accessories" }
    ]
  },
  {
    id: "appliances",
    name: "Home Appliances",
    icon: "fa-tv",
    division: "dtc",
    subcategories: [
      { id: "sub-app-fridge", name: "Refrigerators" },
      { id: "sub-app-washing", name: "Washing Machines" },
      { id: "sub-app-tvs", name: "Televisions" },
      { id: "sub-app-ovens", name: "Microwaves" },
      { id: "sub-app-chimneys", name: "Chimneys" }
    ]
  },
  {
    id: "power",
    name: "Power Solutions",
    icon: "fa-car-battery",
    division: "dtc",
    subcategories: [
      { id: "sub-pwr-inverters", name: "Inverters" },
      { id: "sub-pwr-ups", name: "UPS" },
      { id: "sub-pwr-tubular", name: "Tubular Batteries" },
      { id: "sub-pwr-lithium", name: "Lithium Batteries" },
      { id: "sub-pwr-stabilizers", name: "Stabilizers" }
    ]
  },
  {
    id: "safety",
    name: "Safety & Security",
    icon: "fa-key",
    division: "dtc",
    subcategories: [
      { id: "sub-sft-digital", name: "Digital Door Locks" },
      { id: "sub-sft-mag", name: "Magnetic Locks" },
      { id: "sub-sft-mortise", name: "Mortise Locks" },
      { id: "sub-sft-padlocks", name: "Cylinder Padlocks" }
    ]
  },
  {
    id: "lockers",
    name: "Digital Lockers",
    icon: "fa-vault",
    division: "dtc",
    subcategories: [
      { id: "sub-lck-safes", name: "Electronic Safes" },
      { id: "sub-lck-counting", name: "Cash Counting Machines" },
      { id: "sub-lck-fireproof", name: "Fireproof Lockers" }
    ]
  },

  // Division 2: CVR ENERSOL (7 Categories)
  {
    id: "solar",
    name: "Solar & Renewable Energy",
    icon: "fa-solar-panel",
    division: "cvr",
    subcategories: [
      { id: "sub-slr-ongrid", name: "Rooftop Solar On-Grid" },
      { id: "sub-slr-hybrid", name: "Rooftop Solar Hybrid" },
      { id: "sub-slr-offgrid", name: "Rooftop Solar Off-Grid" },
      { id: "sub-slr-amc", name: "Solar AMC Services" }
    ]
  },
  {
    id: "heat-pump",
    name: "Heat Pump Systems",
    icon: "fa-temperature-arrow-up",
    division: "cvr",
    subcategories: [
      { id: "sub-hp-space", name: "Space Heating Pumps" },
      { id: "sub-hp-water", name: "Water Heating Pumps" },
      { id: "sub-hp-comm", name: "Commercial Inverter Pumps" }
    ]
  },
  {
    id: "ev-charger",
    name: "EV Chargers",
    icon: "fa-charging-station",
    division: "cvr",
    subcategories: [
      { id: "sub-ev-ac", name: "AC EV Chargers" },
      { id: "sub-ev-dc", name: "DC EV Chargers" },
      { id: "sub-ev-smart", name: "Smart Load Chargers" }
    ]
  },
  {
    id: "distribution",
    name: "Electrical Distribution & Installation",
    icon: "fa-square-poll-vertical",
    division: "cvr",
    subcategories: [
      { id: "sub-dst-db", name: "DB Dressing" },
      { id: "sub-dst-earth", name: "Earthing Systems" },
      { id: "sub-dst-surge", name: "Surge Protection Installs" }
    ]
  },
  {
    id: "automation",
    name: "Smart Home Automation",
    icon: "fa-house-signal",
    division: "cvr",
    subcategories: [
      { id: "sub-aut-light", name: "Smart Lighting Panels" },
      { id: "sub-aut-switch", name: "Smart Touch Switches" },
      { id: "sub-aut-energy", name: "Energy Monitoring Automation" }
    ]
  },
  {
    id: "water-pump",
    name: "Water Pump Systems",
    icon: "fa-faucet-drip",
    division: "cvr",
    subcategories: [
      { id: "sub-pmp-booster", name: "Pressure Booster Pumps" },
      { id: "sub-pmp-subm", name: "Submersible Pumps" },
      { id: "sub-pmp-ctrl", name: "Automatic Water Controllers" }
    ]
  },
  {
    id: "safety-services",
    name: "Electrical & Safety Services",
    icon: "fa-user-shield",
    division: "cvr",
    subcategories: [
      { id: "sub-svs-audit", name: "Safety Audits" },
      { id: "sub-svs-maint", name: "Maintenance Services" },
      { id: "sub-svs-diag", name: "Fault Diagnostics" }
    ]
  },
  {
    id: "groceries",
    name: "Groceries & Staples",
    icon: "fa-wheat-awn",
    division: "dtc",
    subcategories: [
      { id: "sub-groc-flours", name: "Atta, Flours & Sooji" },
      { id: "sub-groc-pulses", name: "Pulses & Dals" },
      { id: "sub-groc-sugar", name: "Sugar & Sweeteners" }
    ]
  }
];

const productsData = [
  // Building Hardware
  {
    id: "hdw-door-01",
    name: "Premium Brass Mortise Door Handle Set",
    price: 2800,
    discountPrice: 2450,
    stock: 12,
    unit: "set",
    brand: "Dorma",
    images: "/images/brass-handle.jpg",
    specs: JSON.stringify({ "Material": "Solid Brass", "Finish": "Antique Gold", "Lock Cylinder": "Double Key Compatibility", "Warranty": "2 Years" }),
    vendor: "DTC",
    listingType: "PRODUCT",
    subcategoryId: "sub-hdw-handles"
  },
  {
    id: "hdw-door-02",
    name: "Dorma TS68 Premium Door Closer",
    price: 1850,
    discountPrice: 1699,
    stock: 2, // Stock Urgency Alert
    unit: "pc",
    brand: "Dorma",
    images: "/images/door-closer.jpg",
    specs: JSON.stringify({ "Closing Force": "EN 2/3/4 Adjustable", "Suitable Width": "Up to 1100mm", "Fire Rated": "Yes (EN 1154)", "Finish": "Silver Paint" }),
    vendor: "DTC",
    listingType: "PRODUCT",
    subcategoryId: "sub-hdw-closers"
  },
  {
    id: "hdw-hinge-01",
    name: "Stainless Steel Ball Bearing Butt Hinge (4x3x3mm)",
    price: 380,
    discountPrice: 320,
    stock: 120,
    unit: "pair",
    brand: "DTC",
    images: "/images/butt-hinge.jpg",
    specs: JSON.stringify({ "Material": "Grade 304 Stainless Steel", "Weight Capacity": "80kg per 3 hinges", "Bearings": "Two ball bearings", "Rust-proof": "Yes" }),
    vendor: "DTC",
    listingType: "PRODUCT",
    subcategoryId: "sub-hdw-hinges"
  },

  // Lighting
  {
    id: "lit-chan-01",
    name: "Tri-Ring Smart LED Pendant Chandelier",
    price: 14500,
    discountPrice: 12800,
    stock: 5,
    unit: "pc",
    brand: "Philips",
    images: "/images/smart-chandelier.jpg",
    specs: JSON.stringify({ "Wattage": "60W", "Color Temp": "3000K-6500K Smart Switchable", "Remote Control": "Yes (WiFi + App)", "Material": "Aluminum & Acrylic" }),
    vendor: "DTC",
    listingType: "PRODUCT",
    subcategoryId: "sub-lit-pendants"
  },
  {
    id: "lit-down-01",
    name: "Philips 12W Round LED Downlight Panel",
    price: 450,
    discountPrice: 380,
    stock: 200,
    unit: "pc",
    brand: "Philips",
    images: "/images/philips-downlight.jpg",
    specs: JSON.stringify({ "Luminous Flux": "960 lm", "Cutout Size": "4 inches", "Input Voltage": "220-240V", "Lifetime": "20,000 Hours" }),
    vendor: "DTC",
    listingType: "PRODUCT",
    subcategoryId: "sub-lit-downlights"
  },

  // Pipes
  {
    id: "pip-ast-01",
    name: "Astral CPVC Pro Pipe SDR 11 (1 Inch, 3m)",
    price: 490,
    discountPrice: 420,
    stock: 80,
    unit: "meters",
    brand: "Astral",
    images: "/images/astral-pipe.jpg",
    specs: JSON.stringify({ "Class": "SDR 11 CPVC", "Temp Limit": "Up to 82°C", "Length": "3 meters standard", "Standards": "IS 15778" }),
    vendor: "DTC",
    listingType: "PRODUCT",
    subcategoryId: "sub-pipe-cpvc"
  },
  {
    id: "pip-ash-01",
    name: "Ashirvad PVC Agri Pipe (2 Inch, 6m)",
    price: 880,
    discountPrice: 790,
    stock: 50,
    unit: "meters",
    brand: "Ashirvad",
    images: "/images/ashirvad-pipe.jpg",
    specs: JSON.stringify({ "Material": "Unplasticized PVC (uPVC)", "Pressure Rating": "4 kg/cm²", "Length": "6 meters standard", "Standard": "IS 4985" }),
    vendor: "DTC",
    listingType: "PRODUCT",
    subcategoryId: "sub-pipe-pvc"
  },

  // Switchgear
  {
    id: "swg-mcb-01",
    name: "Havells 16A Single Pole C-Curve MCB",
    price: 240,
    discountPrice: 195,
    stock: 150,
    unit: "pc",
    brand: "Havells",
    images: "/images/havells-mcb.jpg",
    specs: JSON.stringify({ "Rated Current": "16A", "Breaking Capacity": "10kA", "Tripping Curve": "C Curve", "Standard": "IS/IEC 60898-1" }),
    vendor: "DTC",
    listingType: "PRODUCT",
    subcategoryId: "sub-swg-mcbs"
  },
  {
    id: "swg-sw-01",
    name: "Havells Crabtree Athena modular Switch 6A",
    price: 65,
    discountPrice: 52,
    stock: 400,
    unit: "pc",
    brand: "Havells",
    images: "/images/modular-switch.jpg",
    specs: JSON.stringify({ "Current Rating": "6A", "Modular Size": "1 Module", "Material": "Polycarbonate", "Finish": "Glossy White" }),
    vendor: "DTC",
    listingType: "PRODUCT",
    subcategoryId: "sub-swg-switches"
  },

  // Wires
  {
    id: "wir-hav-01",
    name: "Havells Life Line FR Wires (1.5 Sq mm, 90m)",
    price: 2150,
    discountPrice: 1950,
    stock: 90,
    unit: "coil",
    brand: "Havells",
    images: "/images/havells-wires.jpg",
    specs: JSON.stringify({ "Conductor": "100% Pure Copper", "Insulation": "Flame Retardant PVC", "Wire Diameter": "1.5 Sq mm", "Length": "90 meters coil" }),
    vendor: "DTC",
    listingType: "PRODUCT",
    subcategoryId: "sub-wire-house"
  },

  // Wood
  {
    id: "wd-ply-01",
    name: "Greenply MR Moisture Resistant Plywood (18mm)",
    price: 4200,
    discountPrice: 3850,
    stock: 45,
    unit: "sheet",
    brand: "Greenply",
    images: "/images/greenply-plywood.jpg",
    specs: JSON.stringify({ "Thickness": "18mm", "Size": "8x4 Feet", "Grade": "Moisture Resistant (MR) IS 303", "Borer & Termite Proof": "Yes" }),
    vendor: "DTC",
    listingType: "PRODUCT",
    subcategoryId: "sub-wood-ply"
  },
  {
    id: "wd-door-01",
    name: "Premium Solid Teak Wood Main Door",
    price: 24000,
    discountPrice: 21500,
    stock: 6,
    unit: "pc",
    brand: "DTC Wood",
    images: "/images/teak-door.jpg",
    specs: JSON.stringify({ "Material": "Solid Teak Wood", "Thickness": "38mm", "Finish": "Natural Polish", "Size": "82x36 inches" }),
    vendor: "DTC",
    listingType: "PRODUCT",
    subcategoryId: "sub-wood-doors"
  },
  {
    id: "wd-door-02",
    name: "Modern Flush Veneer Door (82x36 inches)",
    price: 8500,
    discountPrice: 7600,
    stock: 15,
    unit: "pc",
    brand: "DTC Wood",
    images: "/images/flush-door.jpg",
    specs: JSON.stringify({ "Core Material": "Solid Wood Filler", "Face Veneer": "Natural Teak Veneer", "Thickness": "35mm", "Finish": "Unfinished (Ready to Polish)" }),
    vendor: "DTC",
    listingType: "PRODUCT",
    subcategoryId: "sub-wood-doors"
  },

  // Steel
  {
    id: "stl-pipe-01",
    name: "Tata Structura Hollow Steel Pipe (50x50mm)",
    price: 1800,
    discountPrice: 1650,
    stock: 35,
    unit: "pc",
    brand: "Tata Structura",
    images: "/images/steel-pipe.jpg",
    specs: JSON.stringify({ "Dimensions": "50mm x 50mm Square", "Thickness": "3.2mm", "Length": "6 meters standard", "Grade": "YST 310 Steel" }),
    vendor: "DTC",
    listingType: "PRODUCT",
    subcategoryId: "sub-stl-pipes"
  },

  // CCTV
  {
    id: "cctv-cam-01",
    name: "Dahua 4MP Full-Color Starlight Dome Camera",
    price: 3600,
    discountPrice: 3100,
    stock: 25,
    unit: "pc",
    brand: "Dahua",
    images: "/images/dahua-cctv.jpg",
    specs: JSON.stringify({ "Resolution": "4 Megapixels", "Night Vision": "Full-Color Starlight (Warm LED)", "Weatherproof": "IP67 Classification", "Audio": "Built-in Mic" }),
    vendor: "DTC",
    listingType: "PRODUCT",
    subcategoryId: "sub-cctv-dome"
  },

  // Appliances
  {
    id: "app-ref-01",
    name: "Samsung 253L Smart Convertible Refrigerator",
    price: 28500,
    discountPrice: 25900,
    stock: 8,
    unit: "pc",
    brand: "Samsung",
    images: "/images/samsung-fridge.jpg",
    specs: JSON.stringify({ "Capacity": "253 Litres", "Energy Star Rating": "3 Star", "Compressor": "Digital Inverter", "Cooling Technology": "Twin Cooling Plus" }),
    vendor: "DTC",
    listingType: "PRODUCT",
    subcategoryId: "sub-app-fridge"
  },

  // Power
  {
    id: "pwr-inv-01",
    name: "Luminous Zelio+ 1100 Pure Sine Wave Inverter",
    price: 7800,
    discountPrice: 6990,
    stock: 15,
    unit: "pc",
    brand: "Luminous",
    images: "/images/luminous-inverter.jpg",
    specs: JSON.stringify({ "Capacity": "900 VA / 12V", "Wave Type": "Pure Sine Wave", "Display": "LED Status & Backup Time Calculator", "Protections": "Short circuit, Overload" }),
    vendor: "DTC",
    listingType: "PRODUCT",
    subcategoryId: "sub-pwr-inverters"
  },

  // Safety
  {
    id: "sft-lck-01",
    name: "Yale YDM4109+ Smart Bio Digital Lock",
    price: 23500,
    discountPrice: 21900,
    stock: 4, // Stock Urgency Alert
    unit: "pc",
    brand: "Yale",
    images: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=500&q=80",
    specs: JSON.stringify({ "Access Methods": "Fingerprint, Pin Code, Mechanical Key", "Cylinder Lock": "Mortise Lock Mechanism", "Low Battery Warning": "Yes", "Intrusion Alarm": "Yes" }),
    vendor: "DTC",
    listingType: "PRODUCT",
    subcategoryId: "sub-sft-digital"
  },

  // Lockers
  {
    id: "lck-safe-01",
    name: "Godrej Security Solutions Forte Pro 15L Safe",
    price: 8500,
    discountPrice: 7490,
    stock: 14,
    unit: "pc",
    brand: "Godrej",
    images: "/images/godrej-safe.jpg",
    specs: JSON.stringify({ "Capacity": "15 Litres", "Locking Mechanism": "Digital Keypad Password (3-6 Digits)", "Override Key": "Mechanical Emergency Key", "Security Bolts": "Solid Steel Bolts" }),
    vendor: "DTC",
    listingType: "PRODUCT",
    subcategoryId: "sub-lck-safes"
  },

  // --- CVR ENERSOL SERVICES SEED ---
  // Solar
  {
    id: "slr-cvr-01",
    name: "CVR Enersol 3kW On-Grid Rooftop Solar Setup",
    price: 185000,
    discountPrice: 175000,
    stock: 999, // Service items default stock count
    unit: "system",
    brand: "CVR Enersol",
    images: "/images/solar-setup.jpg",
    specs: JSON.stringify({ "Solar Panels": "Mono PERC Half-Cut Panels", "Inverter": "Grid-tie Smart Inverter with Mobile App", "Net Metering Support": "Yes (Included)", "Structure": "Galvanized High-wind Structure" }),
    vendor: "CVR_ENERSOL",
    listingType: "SERVICE",
    subcategoryId: "sub-slr-ongrid"
  },
  {
    id: "slr-cvr-02",
    name: "CVR Solar Annual Maintenance Contract (AMC)",
    price: 5500,
    discountPrice: 4800,
    stock: 999,
    unit: "annual",
    brand: "CVR Enersol",
    images: "/images/solar-amc.jpg",
    specs: JSON.stringify({ "Visits Included": "4 Quarterly Preventive Audits", "Services": "Panel cleaning, Inverter health diagnostics, wiring checks", "Priority Support": "24 Hour response time" }),
    vendor: "CVR_ENERSOL",
    listingType: "SERVICE",
    subcategoryId: "sub-slr-amc"
  },

  // Heat Pump
  {
    id: "hp-cvr-01",
    name: "CVR 300L Energy-Saver Heat Pump Water Heater",
    price: 88000,
    discountPrice: 82000,
    stock: 999,
    unit: "unit",
    brand: "CVR Enersol",
    images: "/images/heat-pump.jpg",
    specs: JSON.stringify({ "Tank Capacity": "300 Litres", "Energy Saving": "Up to 70% vs standard heater", "Max Temp": "60°C", "Control Panel": "Smart LCD Wall Panel" }),
    vendor: "CVR_ENERSOL",
    listingType: "SERVICE",
    subcategoryId: "sub-hp-water"
  },

  // EV Charger
  {
    id: "ev-cvr-01",
    name: "CVR 7.2kW AC Smart Home EV Charging Station",
    price: 38000,
    discountPrice: 34500,
    stock: 999,
    unit: "unit",
    brand: "CVR Enersol",
    images: "/images/ev-charger.jpg",
    specs: JSON.stringify({ "Charging Speed": "7.2kW (32A)", "Connector Type": "IEC 62196-2 Type 2", "Smart Features": "RFID Authorization & WiFi App scheduler", "Safety": "Over/Under voltage and Earth leakage protection" }),
    vendor: "CVR_ENERSOL",
    listingType: "SERVICE",
    subcategoryId: "sub-ev-ac"
  },

  // Distribution
  {
    id: "dst-cvr-01",
    name: "CVR Commercial DB Dressing & Load Balancing",
    price: 12000,
    discountPrice: 10500,
    stock: 999,
    unit: "service",
    brand: "CVR Enersol",
    images: "/images/db-dressing.jpg",
    specs: JSON.stringify({ "Scope": "DB panel dressing, phase load alignment, wiring checkup", "Diagnostic Tools": "Thermal Camera Infrared Imaging", "Deliverable": "Certified Electrical Safety report" }),
    vendor: "CVR_ENERSOL",
    listingType: "SERVICE",
    subcategoryId: "sub-dst-db"
  },

  // Automation
  {
    id: "aut-cvr-01",
    name: "CVR Crabtree Smart Modular Home Automation System",
    price: 45000,
    discountPrice: 41000,
    stock: 999,
    unit: "flat",
    brand: "CVR Enersol",
    images: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=500&q=80",
    specs: JSON.stringify({ "Channels": "8 Smart Switched channels", "Compatibility": "Alexa, Google Assistant, Crabtree App", "Installation": "Retrofit inside existing switch boxes", "Energy Tracking": "Real-time load monitor" }),
    vendor: "CVR_ENERSOL",
    listingType: "SERVICE",
    subcategoryId: "sub-aut-switch"
  },

  // Water Pump
  {
    id: "pmp-cvr-01",
    name: "CVR Smart Water Pressure Booster Pump Setup",
    price: 18500,
    discountPrice: 16800,
    stock: 999,
    unit: "system",
    brand: "CVR Enersol",
    images: "/images/water-pump.jpg",
    specs: JSON.stringify({ "Motor Rating": "0.5 HP Heavy Duty", "Controller": "Automatic digital pressure switch", "Ideal For": "booster flow to showers & taps", "Dry Run Protection": "Yes" }),
    vendor: "CVR_ENERSOL",
    listingType: "SERVICE",
    subcategoryId: "sub-pmp-booster"
  },

  // Safety Service
  {
    id: "svs-cvr-01",
    name: "CVR Comprehensive Home Electrical Safety Audit",
    price: 3500,
    discountPrice: 2900,
    stock: 999,
    unit: "audit",
    brand: "CVR Enersol",
    images: "/images/safety-audit.jpg",
    specs: JSON.stringify({ "Parameters Tested": "Earthing resistance value, insulation test, circuit load test", "Equipment Used": "Earth Megger & Fluke Multimeter", "Certified Report": "Provided inside 24 Hours" }),
    vendor: "CVR_ENERSOL",
    listingType: "SERVICE",
    subcategoryId: "sub-svs-audit"
  },

  // Groceries & Staples
  {
    id: "groc-flour-01",
    name: "Shalimar Premium Maida (50 kg)",
    price: 1850,
    discountPrice: 1750,
    stock: 80,
    unit: "bag",
    brand: "Shalimar",
    images: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80",
    specs: JSON.stringify({ "Weight": "50 kg", "Type": "Refined Wheat Flour (Maida)", "Shelf Life": "3 Months", "Best For": "Bakery, Parotas, Sweets" }),
    vendor: "DTC",
    listingType: "PRODUCT",
    subcategoryId: "sub-groc-flours"
  },
  {
    id: "groc-flour-02",
    name: "Shalimar Chakki Atta (50 kg)",
    price: 2150,
    discountPrice: 1990,
    stock: 95,
    unit: "bag",
    brand: "Shalimar",
    images: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80",
    specs: JSON.stringify({ "Weight": "50 kg", "Type": "Whole Wheat Atta", "Milling Process": "Stone Ground (Chakki)", "Fiber Content": "High" }),
    vendor: "DTC",
    listingType: "PRODUCT",
    subcategoryId: "sub-groc-flours"
  },
  {
    id: "groc-flour-03",
    name: "Shalimar R Atta (50 kg)",
    price: 2050,
    discountPrice: 1899,
    stock: 75,
    unit: "bag",
    brand: "Shalimar",
    images: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80",
    specs: JSON.stringify({ "Weight": "50 kg", "Type": "R Atta", "Milling Process": "Roller Mill Ground", "Shelf Life": "3 Months" }),
    vendor: "DTC",
    listingType: "PRODUCT",
    subcategoryId: "sub-groc-flours"
  },
  {
    id: "groc-flour-04",
    name: "Shalimar Premium Sooji (50 kg)",
    price: 1950,
    discountPrice: 1850,
    stock: 60,
    unit: "bag",
    brand: "Shalimar",
    images: "https://images.unsplash.com/photo-1574316071802-0d684efa7bf5?auto=format&fit=crop&w=600&q=80",
    specs: JSON.stringify({ "Weight": "50 kg", "Type": "Sooji / Semolina", "Texture": "Granular", "Shelf Life": "3 Months" }),
    vendor: "DTC",
    listingType: "PRODUCT",
    subcategoryId: "sub-groc-flours"
  },
  {
    id: "groc-pulse-01",
    name: "Shalimar Chana Dal (50 kg)",
    price: 4200,
    discountPrice: 3950,
    stock: 50,
    unit: "bag",
    brand: "Shalimar",
    images: "https://images.unsplash.com/photo-1547050605-2f87fa9778a8?auto=format&fit=crop&w=600&q=80",
    specs: JSON.stringify({ "Weight": "50 kg", "Pulse Type": "Chana Dal / Split Bengal Gram", "Admixture": "Max 1%", "Moisture": "Max 12%" }),
    vendor: "DTC",
    listingType: "PRODUCT",
    subcategoryId: "sub-groc-pulses"
  },
  {
    id: "groc-pulse-02",
    name: "Platinum VIP Moong Dal (50 kg)",
    price: 5400,
    discountPrice: 5150,
    stock: 45,
    unit: "bag",
    brand: "Platinum",
    images: "https://images.unsplash.com/photo-1547050605-2f87fa9778a8?auto=format&fit=crop&w=600&q=80",
    specs: JSON.stringify({ "Weight": "50 kg", "Pulse Type": "Moong Dal / Split Green Gram (Yellow)", "Quality": "VIP Grade / Double Polish" }),
    vendor: "DTC",
    listingType: "PRODUCT",
    subcategoryId: "sub-groc-pulses"
  },
  {
    id: "groc-pulse-03",
    name: "Ruby Kanaksri Pulses Mix (50 kg)",
    price: 4600,
    discountPrice: 4350,
    stock: 40,
    unit: "bag",
    brand: "Ruby",
    images: "https://images.unsplash.com/photo-1547050605-2f87fa9778a8?auto=format&fit=crop&w=600&q=80",
    specs: JSON.stringify({ "Weight": "50 kg", "Pulse Type": "Mixed Premium Pulses", "Brand Grade": "Kanaksri Premium" }),
    vendor: "DTC",
    listingType: "PRODUCT",
    subcategoryId: "sub-groc-pulses"
  },
  {
    id: "groc-pulse-04",
    name: "Shreya Gold Premium Toor Dal (50 kg)",
    price: 6200,
    discountPrice: 5990,
    stock: 35,
    unit: "bag",
    brand: "Shreya Gold",
    images: "https://images.unsplash.com/photo-1547050605-2f87fa9778a8?auto=format&fit=crop&w=600&q=80",
    specs: JSON.stringify({ "Weight": "50 kg", "Pulse Type": "Toor Dal / Split Pigeon Pea", "Polish": "Oily / Premium Quality" }),
    vendor: "DTC",
    listingType: "PRODUCT",
    subcategoryId: "sub-groc-pulses"
  },
  {
    id: "groc-pulse-05",
    name: "Vishnu Gold Premium Toor Dal (50 kg)",
    price: 6100,
    discountPrice: 5850,
    stock: 30,
    unit: "bag",
    brand: "Vishnu Gold",
    images: "https://images.unsplash.com/photo-1547050605-2f87fa9778a8?auto=format&fit=crop&w=600&q=80",
    specs: JSON.stringify({ "Weight": "50 kg", "Pulse Type": "Toor Dal / Split Pigeon Pea", "Polish": "Unpolished / Premium Natural" }),
    vendor: "DTC",
    listingType: "PRODUCT",
    subcategoryId: "sub-groc-pulses"
  },
  {
    id: "groc-pulse-06",
    name: "Kohinoor Premium Masoor Dal (50 kg)",
    price: 5100,
    discountPrice: 4850,
    stock: 55,
    unit: "bag",
    brand: "Kohinoor",
    images: "https://images.unsplash.com/photo-1547050605-2f87fa9778a8?auto=format&fit=crop&w=600&q=80",
    specs: JSON.stringify({ "Weight": "50 kg", "Pulse Type": "Masoor Dal / Split Red Lentil", "Grade": "Bold Grade" }),
    vendor: "DTC",
    listingType: "PRODUCT",
    subcategoryId: "sub-groc-pulses"
  },
  {
    id: "groc-pulse-07",
    name: "JB Putana Roasted Gram (50 kg)",
    price: 3800,
    discountPrice: 3500,
    stock: 50,
    unit: "bag",
    brand: "JB",
    images: "https://images.unsplash.com/photo-1547050605-2f87fa9778a8?auto=format&fit=crop&w=600&q=80",
    specs: JSON.stringify({ "Weight": "50 kg", "Item Type": "Roasted Gram (Putana / Dalia)", "Texture": "Crisp / Roasted" }),
    vendor: "DTC",
    listingType: "PRODUCT",
    subcategoryId: "sub-groc-pulses"
  },
  {
    id: "groc-flour-05",
    name: "Silver Coin Bullet Idly Rawa (50 kg)",
    price: 1750,
    discountPrice: 1650,
    stock: 65,
    unit: "bag",
    brand: "Silver Coin",
    images: "https://images.unsplash.com/photo-1574316071802-0d684efa7bf5?auto=format&fit=crop&w=600&q=80",
    specs: JSON.stringify({ "Weight": "50 kg", "Item Type": "Idly Rawa", "Brand Quality": "Bullet Grade" }),
    vendor: "DTC",
    listingType: "PRODUCT",
    subcategoryId: "sub-groc-flours"
  },
  {
    id: "groc-sugar-01",
    name: "Nirma Sugar 30 Premium (50 kg)",
    price: 2100,
    discountPrice: 1999,
    stock: 100,
    unit: "bag",
    brand: "Nirma",
    images: "https://images.unsplash.com/photo-1581781862730-56487ab05555?auto=format&fit=crop&w=600&q=80",
    specs: JSON.stringify({ "Weight": "50 kg", "Sugar Grade": "M-30 Premium Crystal", "Color": "Pure White" }),
    vendor: "DTC",
    listingType: "PRODUCT",
    subcategoryId: "sub-groc-sugar"
  },
  {
    id: "groc-sugar-02",
    name: "Tulasi Sugar 30 Premium (50 kg)",
    price: 2150,
    discountPrice: 2050,
    stock: 110,
    unit: "bag",
    brand: "Tulasi",
    images: "https://images.unsplash.com/photo-1581781862730-56487ab05555?auto=format&fit=crop&w=600&q=80",
    specs: JSON.stringify({ "Weight": "50 kg", "Sugar Grade": "M-30 Premium Crystal", "Moisture": "Nil" }),
    vendor: "DTC",
    listingType: "PRODUCT",
    subcategoryId: "sub-groc-sugar"
  },
  {
    id: "groc-sugar-03",
    name: "Lohita Sugar 30 Premium (50 kg)",
    price: 2120,
    discountPrice: 2020,
    stock: 105,
    unit: "bag",
    brand: "Lohita",
    images: "https://images.unsplash.com/photo-1581781862730-56487ab05555?auto=format&fit=crop&w=600&q=80",
    specs: JSON.stringify({ "Weight": "50 kg", "Sugar Grade": "S-30 Premium Small Crystal" }),
    vendor: "DTC",
    listingType: "PRODUCT",
    subcategoryId: "sub-groc-sugar"
  }
];

async function main() {
  console.log("Cleaning database tables...");
  await prisma.review.deleteMany();
  await prisma.product.deleteMany();
  await prisma.subcategory.deleteMany();
  await prisma.category.deleteMany();
  await prisma.order.deleteMany();
  await prisma.serviceRequest.deleteMany();

  console.log("Seeding categories and subcategories...");
  for (const cat of categoriesData) {
    await prisma.category.create({
      data: {
        id: cat.id,
        name: cat.name,
        icon: cat.icon,
        division: cat.division,
        subcategories: {
          create: cat.subcategories
        }
      }
    });
  }

  console.log("Seeding 25+ products and service parameters...");
  for (const prod of productsData) {
    await prisma.product.create({
      data: {
        id: prod.id,
        name: prod.name,
        slug: prod.id, // Keep slug simple matching ID
        price: prod.price,
        discountPrice: prod.discountPrice,
        stock: prod.stock,
        unit: prod.unit,
        brand: prod.brand,
        images: prod.images,
        specs: prod.specs,
        vendor: prod.vendor,
        listingType: prod.listingType,
        subcategoryId: prod.subcategoryId
      }
    });

    // Seed 2-3 verified reviews per product with diverse reviewers
    const reviewPool = [
      { name: "Ramesh Kumar (Contractor)", rating: 5, comment: "Excellent premium quality. Used this for a commercial project in Hyderabad. Very satisfied with the build and finish." },
      { name: "Suresh Reddy", rating: 4, comment: "Good value for money. Delivery was on time and packaging was secure. Would order again for my next project." },
      { name: "Priya Sharma", rating: 5, comment: "Amazing product! Exactly as described. The quality exceeded my expectations. Highly recommend to everyone." },
      { name: "Venkat Rao (Builder)", rating: 4, comment: "Decent quality for the price point. We ordered in bulk for a residential complex and it worked perfectly." },
      { name: "Anjali Devi", rating: 5, comment: "Superb finish and durability. Installed at our home 6 months ago and still looks brand new. Great customer service too!" },
      { name: "Mohammed Irfan", rating: 3, comment: "Product is okay but the delivery took longer than expected. Quality is acceptable for the price range." },
      { name: "Lakshmi Narayana", rating: 5, comment: "Top-notch quality! I've been buying from DTC for years. Their products never disappoint. Best in Secunderabad." },
      { name: "Rajesh Goud (Electrician)", rating: 4, comment: "Professional grade material. Perfect for commercial installations. I recommend this to all my clients." },
    ];

    const reviewImages = [
      "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=150&q=80",
      "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=150&q=80",
      "",
    ];

    // Pick 2-3 random reviews per product
    const numReviews = 2 + Math.floor(Math.random() * 2); // 2 or 3
    const shuffled = [...reviewPool].sort(() => 0.5 - Math.random());
    for (let ri = 0; ri < numReviews; ri++) {
      const rev = shuffled[ri % shuffled.length];
      await prisma.review.create({
        data: {
          productId: prod.id,
          customerName: rev.name,
          rating: rev.rating,
          comment: rev.comment,
          images: reviewImages[ri % reviewImages.length],
          verifiedPurchase: true
        }
      });
    }
  }

  console.log("Seeding mock orders list...");
  const orderId = "DTC-178204";
  await prisma.order.create({
    data: {
      id: orderId,
      items: JSON.stringify([{ id: "hdw-door-01", name: "Premium Brass Mortise Door Handle Set", price: 2450, quantity: 2 }]),
      customerName: "Rajesh Goud",
      customerPhone: "9876543210",
      customerEmail: "rajesh@gmail.com",
      address: "Plot 42, Green Fields Colony, Madhapur, Hyderabad, 500081",
      paymentStatus: "SUCCESS",
      paymentId: "pay_test_mcb91023",
      gstClaimed: true,
      gstCompany: "Ramesh Infra Projects",
      gstNumber: "36DYCPS9656B1Z2",
      orderStatus: "SHIPPED"
    }
  });

  console.log("Seeding mock service requests list...");
  await prisma.serviceRequest.create({
    data: {
      name: "Venkat Reddy",
      phone: "8899887766",
      pincode: "500072",
      serviceType: "Rooftop Solar On-Grid",
      propertyDetails: "3 BHK Individual Villa, 1800 Sq Ft terrace area",
      budgetRange: "₹2,00,000 - ₹5,00,000",
      preferredDate: "2026-07-01",
      status: "CONTACTED"
    }
  });

  console.log("Database seeded successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
