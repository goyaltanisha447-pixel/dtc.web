// 19 Detailed Categories database with Division flags and Icons
const CATEGORIES_DB = [
    // Division 1: DTC Construction & Home Essentials (Categories 1-12)
    {
        id: "building-hardware",
        name: "Building Hardware",
        division: "dtc",
        subcategories: "Door Handles & Pulls, Door Locks & Knobs, Door Closers, Hinges, Tower Bolts, Cabinet Hardware, Brackets",
        icon: "fa-toolbox"
    },
    {
        id: "lighting",
        name: "Lighting Solutions",
        division: "dtc",
        subcategories: "Pendant Lights & Chandeliers, Decorative Fixtures, LED Downlights, Smart Lighting, Outdoor Lights",
        icon: "fa-lightbulb"
    },
    {
        id: "pipes",
        name: "PVC & CPVC Pipes & Fittings",
        division: "dtc",
        subcategories: "Pipes, Elbows, Tees, Couplings, Industrial Valves",
        icon: "fa-faucet"
    },
    {
        id: "switchgear",
        name: "Electrical Accessories & Switchgear",
        division: "dtc",
        subcategories: "Switches & Sockets, MCBs & Distribution Accessories, Switch Plates & Boxes",
        icon: "fa-toggle-on"
    },
    {
        id: "wires",
        name: "Wires & Cables",
        division: "dtc",
        subcategories: "House Wiring Cables, Industrial Armor Cables",
        icon: "fa-bolt"
    },
    {
        id: "wood",
        name: "Wood & Boards",
        division: "dtc",
        subcategories: "Plywood, Block Board, MDF, Particle Board, Laminates & Doors",
        icon: "fa-tree"
    },
    {
        id: "steel",
        name: "Steel & Metal Products",
        division: "dtc",
        subcategories: "Steel Pipes & Tubes, Rods & Sections, Metallic Sheets",
        icon: "fa-cubes"
    },
    {
        id: "cctv",
        name: "CCTV & Surveillance",
        division: "dtc",
        subcategories: "Bullet & Dome Cameras, DVRs & NVRs, Monitors & Accessories",
        icon: "fa-video"
    },
    {
        id: "appliances",
        name: "Home Appliances",
        division: "dtc",
        subcategories: "Refrigerators, Washing Machines, TVs, Microwaves, Kitchen Chimneys",
        icon: "fa-tv"
    },
    {
        id: "power",
        name: "Power Solutions",
        division: "dtc",
        subcategories: "Inverters & UPS, Batteries (Lithium & Tubular), Voltage Stabilizers",
        icon: "fa-car-battery"
    },
    {
        id: "safety",
        name: "Safety & Security",
        division: "dtc",
        subcategories: "Digital Door Locks, Magnetic Locks, Mortise Locks, Cylinder Padlocks",
        icon: "fa-key"
    },
    {
        id: "lockers",
        name: "Digital Lockers",
        division: "dtc",
        subcategories: "Electronic Safes, Lockers, Cash Counting Machines",
        icon: "fa-vault"
    },

    // Division 2: CVR Enersol Smart Energy & Services (Categories 13-19)
    {
        id: "solar",
        name: "Solar & Renewable Energy",
        division: "cvr",
        subcategories: "Rooftop Solar Systems (On-Grid/Hybrid/Off-Grid), Net Metering, Solar AMC Support",
        icon: "fa-solar-panel"
    },
    {
        id: "heat-pump",
        name: "Heat Pump Systems",
        division: "cvr",
        subcategories: "Space Heating, Water Heating Inverters",
        icon: "fa-temperature-arrow-up"
    },
    {
        id: "ev-charger",
        name: "EV Chargers",
        division: "cvr",
        subcategories: "AC Home Chargers, Smart Load Management Chargers",
        icon: "fa-charging-station"
    },
    {
        id: "distribution",
        name: "Electrical Distribution & Installation",
        division: "cvr",
        subcategories: "MCB/DB Installation, Surge Protection & Earthing, Professional Wiring",
        icon: "fa-square-poll-vertical"
    },
    {
        id: "automation",
        name: "Smart Home Automation",
        division: "cvr",
        subcategories: "Smart Switches, App & Voice Control Panels, Live Energy Monitoring",
        icon: "fa-house-signal"
    },
    {
        id: "water-pump",
        name: "Water Pump Systems",
        division: "cvr",
        subcategories: "Pump Installation, Pressure Pump Systems, Automatic Inflow Controllers",
        icon: "fa-faucet-drip"
    },
    {
        id: "safety-services",
        name: "Electrical & Safety Services",
        division: "cvr",
        subcategories: "Electrical Safety Audit, Periodic Maintenance, Fault Diagnosis & 24/7 Support",
        icon: "fa-user-shield"
    }
];

// Complete 19-Category Products Database with Brands, Finishes, Prices, Stocks & Bundle recommendations
const PRODUCTS_DB = [
    // 1. Building Hardware
    {
        id: "hdw-door-01",
        name: "Premium Brass Mortise Door Handle Set",
        category: "building-hardware",
        division: "dtc",
        brand: "Dorma",
        price: 2800,
        finish: "Polished Brass",
        stock: 12,
        bundleItems: ["hdw-door-02", "sft-lck-01"],
        image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=500&q=80",
        specs: ["Solid brass construction", "Antique bronze premium lacquer", "Double key cylinder lock compatibility", "Tested for 200,000 opening cycles"],
        description: "Elegant and heavy-duty brass door handle set designed to give entrance doors a premium antique look while assuring robust security."
    },
    {
        id: "hdw-door-02",
        name: "Dorma TS68 Door Closer",
        category: "building-hardware",
        division: "dtc",
        brand: "Dorma",
        price: 1850,
        finish: "Silver",
        stock: 2, // Low stock alert simulation!
        bundleItems: ["hdw-door-01"],
        image: "https://images.unsplash.com/photo-1508962914676-134849a727f0?auto=format&fit=crop&w=500&q=80",
        specs: ["Adjustable closing speed", "Suitable for standard doors up to 1100mm", "Non-handed design for left/right doors", "Tested to EN 1154 fire safety standards"],
        description: "Heavy-duty automatic door closer with dual speed valves for smooth door operation in commercial and residential entries."
    },
    // 2. Lighting Solutions
    {
        id: "lit-chan-01",
        name: "Tri-Ring Smart LED Pendant Chandelier",
        category: "lighting",
        division: "dtc",
        brand: "Philips",
        price: 14500,
        finish: "Chrome",
        stock: 5,
        bundleItems: ["swg-mcb-01"],
        image: "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?auto=format&fit=crop&w=500&q=80",
        specs: ["Adjustable warm, natural and cool LED color", "Height-adjustable steel hanging wire", "High brightness 60W power rating", "Dimmable via smart remote control"],
        description: "Stunning modern geometric rings light decoration, ideal for living rooms, duplex entries, and dining halls."
    },
    // 3. PVC & CPVC Pipes & Fittings
    {
        id: "pipe-cpvc-01",
        name: "Ashirvad FlowGuard CPVC SDR 11 Pipe",
        category: "pipes",
        division: "dtc",
        brand: "Ashirvad",
        price: 380,
        finish: "White",
        stock: 120,
        bundleItems: [],
        image: "https://images.unsplash.com/photo-1542013936693-8848e574047a?auto=format&fit=crop&w=500&q=80",
        specs: ["Lead-free CPVC compound material", "Size: 1 inch, Length: 3 meters", "Suitable for hot & cold potable water distribution", "Withstands temperatures up to 82°C"],
        description: "High-grade CPVC pipes offering rust-proof plumbing, chemical resistance, and heavy pressure rating for home water distribution."
    },
    // 4. Electrical Accessories & Switchgear
    {
        id: "swg-mcb-01",
        name: "Havells 16A Single Pole C-Curve MCB",
        category: "switchgear",
        division: "dtc",
        brand: "Havells",
        price: 180,
        finish: "White",
        stock: 45,
        bundleItems: ["cbl-wir-01"],
        image: "https://images.unsplash.com/photo-1606166325683-e6deb697d30e?auto=format&fit=crop&w=500&q=80",
        specs: ["Short circuit breaking capacity: 10kA", "Trip type: Magnetic & Thermal overload protection", "Flame retardant thermoplastic housing", "IS/IEC 60898-1 certified safety standards"],
        description: "Reliable circuit protection accessory safeguarding domestic appliances and circuits against overload and power surges."
    },
    // 5. Wires & Cables
    {
        id: "cbl-wir-01",
        name: "Finolex 1.5 sq mm FR PVC Copper Wire Coil",
        category: "wires",
        division: "dtc",
        brand: "Finolex",
        price: 1450,
        finish: "Copper",
        stock: 8,
        bundleItems: ["swg-mcb-01"],
        image: "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?auto=format&fit=crop&w=500&q=80",
        specs: ["Flame Retardant (FR) insulation properties", "100% pure electrolytic grade copper", "Length: 90 meters standard coil", "Anti-rodent and anti-termite additives"],
        description: "Highly safe and durable copper wiring cable designed for general household power circuits and electrical switchboards."
    },
    // 6. Wood & Boards
    {
        id: "ply-wood-01",
        name: "Greenply 18mm MR Grade Hardwood Plywood",
        category: "wood",
        division: "dtc",
        brand: "Greenply",
        price: 3600,
        finish: "Woodgrain",
        stock: 22,
        bundleItems: [],
        image: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=500&q=80",
        specs: ["Moisture Resistant (MR) grade wood board", "Sourced from selected hardwood timber veneers", "Borer & termite resistance protection", "Complies with IS 303 quality specifications"],
        description: "Top-quality commercial plywood panel ideal for building interior kitchen cabinets, office partitionings, and beds."
    },
    // 7. Steel & Metal Products
    {
        id: "stl-pipe-01",
        name: "Tata Structura Galvanized MS Pipe (2 inch)",
        category: "steel",
        division: "dtc",
        brand: "Tata",
        price: 2400,
        finish: "Steel",
        stock: 1, // Low stock alert simulation!
        bundleItems: [],
        image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=500&q=80",
        specs: ["Galvanized Mild Steel for rust prevention", "Diameter: 2 inches, Wall thickness: 3.2mm", "High structural load strength capabilities", "Ideal for structural columns and window grills"],
        description: "Heavy structural hollow steel pipe, galvanized to prevent weather rusting, perfect for shed frames and structural frameworks."
    },
    // 8. CCTV & Surveillance
    {
        id: "cam-cctv-01",
        name: "CP Plus 4MP Smart IP Night Vision Camera",
        category: "cctv",
        division: "dtc",
        brand: "CP Plus",
        price: 2450,
        finish: "White",
        stock: 30,
        bundleItems: ["lck-safe-01"],
        image: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=500&q=80",
        specs: ["4 Megapixel ultra HD sensor resolution", "Full color starlight night vision mode", "Built-in microphone for audio monitoring", "IP67 weather resistant classification"],
        description: "High-definition security camera designed for indoor or outdoor installations, featuring intelligent motion alarm triggers."
    },
    // 9. Home Appliances
    {
        id: "apl-ref-01",
        name: "Samsung 324L Double Door Convertible Refrigerator",
        category: "appliances",
        division: "dtc",
        brand: "Samsung",
        price: 34000,
        finish: "Chrome",
        stock: 6,
        bundleItems: ["pwr-inv-01"],
        image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=500&q=80",
        specs: ["Twin Cooling Plus airflow system", "Digital Inverter compressor (5 star rating)", "5-in-1 convertible configurations", "Runs on home inverter setup"],
        description: "Premium double door refrigerator offering custom cooling settings and high energy efficiency for residential kitchens."
    },
    // 10. Power Solutions
    {
        id: "pwr-inv-01",
        name: "Luminous Zelio+ 1100 Home Pure Sine UPS",
        category: "power",
        division: "dtc",
        brand: "Luminous",
        price: 6800,
        finish: "Grey",
        stock: 14,
        bundleItems: ["apl-ref-01"],
        image: "https://images.unsplash.com/photo-1563206767-5b18f218e8de?auto=format&fit=crop&w=500&q=80",
        specs: ["Pure Sine Wave technology power output", "Back-up time calculator in hours & minutes", "Supports tubular/flat-plate batteries", "Protects sensitive high-load equipment"],
        description: "Smart and reliable digital home inverter delivering constant electricity bypass during grid power cuts."
    },
    // 11. Safety & Security
    {
        id: "sft-lck-01",
        name: "Yale J20 Biometric Smart Digital Lock",
        category: "safety",
        division: "dtc",
        brand: "Yale",
        price: 18500,
        finish: "Matte Black",
        stock: 9,
        bundleItems: ["hdw-door-01", "lck-safe-01"],
        image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=500&q=80",
        specs: ["Fingerprint verification (up to 100 scans)", "Pin code & mechanical emergency override key", "Intrusion damage sensor alarms", "Low battery warning system"],
        description: "State-of-the-art secure lock for modern houses, removing physical keys in favor of smart biometric access control."
    },
    // 12. Digital Lockers
    {
        id: "lck-safe-01",
        name: "Godrej Forte Pro 15L Electronic Safe",
        category: "lockers",
        division: "dtc",
        brand: "Godrej",
        price: 8400,
        finish: "Matte Black",
        stock: 15,
        bundleItems: ["sft-lck-01"],
        image: "https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&w=500&q=80",
        specs: ["15 Litres premium security volume", "Digital keypad password input (3-6 digits)", "Incorrect code warning freeze mode", "Solid steel dual locking bolts"],
        description: "Compact and reliable steel electronic locker for securing office cash flow, jewelry, and legal property documents."
    },

    // 13. Solar & Renewable Energy (CVR Enersol)
    {
        id: "sol-rooftop-01",
        name: "CVR Enersol 5kW On-Grid Rooftop Solar System",
        category: "solar",
        division: "cvr",
        brand: "CVR Enersol",
        price: 245000,
        finish: "White",
        stock: 10,
        bundleItems: [],
        image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=500&q=80",
        specs: ["Mono PERC half-cut high efficiency panels", "Grid tie solar inverter with mobile monitoring app", "Includes mounting structure & earthing lightning arrestor", "Assistance in Net Metering board approvals"],
        description: "Professional solar installation by CVR Enersol designed to lower home electricity bills by converting sunlight to direct power."
    },
    // 14. Heat Pump Systems (CVR Enersol)
    {
        id: "hp-heater-01",
        name: "CVR Enersol Space & Water Inverter Heat Pump",
        category: "heat-pump",
        division: "cvr",
        brand: "CVR Enersol",
        price: 95000,
        finish: "Grey",
        stock: 3,
        bundleItems: [],
        image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=500&q=80",
        specs: ["Uses heat-exchanger air technology", "Saves up to 70% energy compared to electric heaters", "Output temperature up to 60°C", "Intelligent digital control scheduler panel"],
        description: "Energy-efficient space heating and domestic water heating system that absorbs environmental air warmth to heat water."
    },
    // 15. EV Chargers (CVR Enersol)
    {
        id: "ev-charger-01",
        name: "CVR Enersol 7.2kW AC Smart Home EV Charger",
        category: "ev-charger",
        division: "cvr",
        brand: "CVR Enersol",
        price: 45000,
        finish: "White",
        stock: 15,
        bundleItems: [],
        image: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=500&q=80",
        specs: ["Compatible with all major Indian electric cars", "Smart Load Management to prevent home main trip", "Waterproof IP65 case protection", "Wi-Fi and RFID card validation access"],
        description: "Fast AC charging station for domestic garages, installed by certified CVR Enersol engineers with safety breakers."
    },
    // 16. Electrical Distribution & Installation (CVR Enersol)
    {
        id: "dist-db-01",
        name: "CVR Enersol Complete Distribution Board Installation",
        category: "distribution",
        division: "cvr",
        brand: "CVR Enersol",
        price: 25000,
        finish: "Grey",
        stock: 20,
        bundleItems: [],
        image: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=500&q=80",
        specs: ["Professional DB dressing & wiring services", "Includes surge protective devices (SPD) installation", "Chemical copper plate earthing setup", "Complete load balancing diagnostics report"],
        description: "Turnkey electrical installation service by CVR Enersol, structuring home circuits to prevent voltage spikes."
    },
    // 17. Smart Home Automation (CVR Enersol)
    {
        id: "auto-smart-01",
        name: "CVR Enersol Touch Switch & Automation Hub",
        category: "automation",
        division: "cvr",
        brand: "CVR Enersol",
        price: 35000,
        finish: "Chrome",
        stock: 8,
        bundleItems: [],
        image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=500&q=80",
        specs: ["Retrofit modular glass touch switches", "Voice compatibility (Alexa & Google Assistant)", "Scheduling routines and scenewise lighting controls", "Real-time energy consumption dashboards"],
        description: "Smart automation controller replacing standard manual boards to govern lights, appliances, and curtains via mobile app."
    },
    // 18. Water Pump Systems (CVR Enersol)
    {
        id: "pump-water-01",
        name: "CVR Enersol 1.5HP Booster Pressure Pump System",
        category: "water-pump",
        division: "cvr",
        brand: "CVR Enersol",
        price: 18500,
        finish: "Grey",
        stock: 12,
        bundleItems: [],
        image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=500&q=80",
        specs: ["Heavy duty pressure booster pump motor", "Automatic digital pressure switch controller", "Keeps uniform water pressure across bathroom showerheads", "Thermal overload protection mechanisms"],
        description: "High-pressure automatic pump system ideal for multi-storey residential flats to ensure steady shower outflow pressure."
    },
    // 19. Electrical & Safety Services (CVR Enersol)
    {
        id: "srv-audit-01",
        name: "CVR Enersol Electrical Safety Audit & Diagnostic Service",
        category: "safety-services",
        division: "cvr",
        brand: "CVR Enersol",
        price: 12000,
        finish: "Grey",
        stock: 50,
        bundleItems: [],
        image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=500&q=80",
        specs: ["Thermal imaging inspection of electrical panels", "Earth resistance values measurement tests", "Identification of leakage and overload hotspots", "Official certified electrical report provided"],
        description: "Comprehensive home checkup by professional auditors to verify safety standards and diagnose wiring fault risks."
    }
];

// App State Management
let cart = JSON.parse(localStorage.getItem("dtc_cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("dtc_wishlist")) || [];
let activeDivision = "dtc"; // default division
let activeCategory = "all"; // default category pill

// DOM Elements
const categoriesShowcaseGrid = document.getElementById("categories-showcase-grid");
const productsGrid = document.getElementById("products-grid");
const searchInput = document.getElementById("search-input");
const categoryPills = document.getElementById("category-pills");
const resultsCount = document.getElementById("results-count");
const floatingCartBtn = document.getElementById("floating-cart-btn");
const cartBadge = document.getElementById("cart-badge");
const inquirySidebar = document.getElementById("inquiry-sidebar");
const sidebarClose = document.getElementById("sidebar-close");
const cartItemsList = document.getElementById("cart-items-list");
const cartEmpty = document.getElementById("cart-empty");
const inquiryForm = document.getElementById("inquiry-form");
const sidebarTrigger = document.getElementById("sidebar-trigger");

// Advanced Filter Elements
const advPanel = document.getElementById("advanced-filters-panel");
const filterToggleBtn = document.getElementById("filter-toggle-btn");
const brandSelect = document.getElementById("filter-brand");
const finishSelect = document.getElementById("filter-finish");
const priceSelect = document.getElementById("filter-price");
const stockCheckbox = document.getElementById("filter-stock");

// Modal Elements
const modalOverlay = document.getElementById("modal-overlay");
const modalClose = document.getElementById("modal-close");
const modalImg = document.getElementById("modal-img");
const modalCat = document.getElementById("modal-cat");
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-desc");
const modalFeaturesList = document.getElementById("modal-features-list");
const bundleSection = document.getElementById("bought-together-section");
const bundleItemsRow = document.getElementById("bundle-items-row");

// In-cart sub-forms
const cvrServicePanel = document.getElementById("cvr-service-panel");
const gstFormFields = document.getElementById("gst-form-fields");
const gstToggle = document.getElementById("gst-toggle");

// Initialize App
document.addEventListener("DOMContentLoaded", () => {
    checkSession();
    renderDivisionCategories();
    renderCategoryPills();
    renderSubnavLinks();
    setupAdvancedFilterOptions();
    renderProducts();
    setupSidebarEvents();
    setupModalEvents();
    setupContactForm();
    setupLocalOrders();
    updateStockWarnings();
    updateCartUI();
    
    // Header styling on scroll
    window.addEventListener("scroll", () => {
        const header = document.querySelector("header");
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });

    // Close autocomplete on click outside
    document.addEventListener("click", (e) => {
        const results = document.getElementById("search-autocomplete-results");
        const searchBox = document.querySelector(".header-search-box");
        if (results && searchBox && !searchBox.contains(e.target)) {
            results.classList.remove("open");
        }
    });
});

// Setup dynamic options in Advanced Filters dropdown
function setupAdvancedFilterOptions() {
    const brands = [...new Set(PRODUCTS_DB.map(p => p.brand))].sort();
    const finishes = [...new Set(PRODUCTS_DB.map(p => p.finish))].sort();

    brandSelect.innerHTML = `<option value="all">All Brands</option>`;
    brands.forEach(b => {
        brandSelect.innerHTML += `<option value="${b}">${b}</option>`;
    });

    finishSelect.innerHTML = `<option value="all">All Finishes</option>`;
    finishes.forEach(f => {
        finishSelect.innerHTML += `<option value="${f}">${f}</option>`;
    });
}

window.toggleAdvancedFilters = function() {
    advPanel.classList.toggle("open");
    filterToggleBtn.classList.toggle("active");
};

// Switch Division: 'dtc' or 'cvr'
window.switchDivision = function(div) {
    activeDivision = div;
    
    // Update tab button styles
    const tabDtc = document.getElementById("tab-dtc");
    const tabCvr = document.getElementById("tab-cvr");
    const compareSlider = document.getElementById("solar-compare-slider");
    
    if (div === "dtc") {
        tabDtc.classList.add("active");
        tabCvr.classList.remove("active");
        compareSlider.style.display = "none";
    } else {
        tabCvr.classList.add("active");
        tabDtc.classList.remove("active");
        compareSlider.style.display = "block"; // Show before/after solar slider
    }
    
    // Reset filters
    activeCategory = "all";
    
    // Render dynamic components
    renderDivisionCategories();
    renderCategoryPills();
    renderSubnavLinks();
    if (window.triggerCatalogLoad) {
        window.triggerCatalogLoad();
    } else {
        renderProducts();
    }
};

// Before/After comparison slider control logic
window.adjustBeforeAfterSlider = function(val) {
    const afterImg = document.getElementById("after-img-clip");
    const sliderLine = document.getElementById("slider-bar-line");
    const sliderBadge = document.getElementById("slider-handle-badge");

    afterImg.style.width = `${val}%`;
    sliderLine.style.left = `${val}%`;
    sliderBadge.style.left = `${val}%`;
};

// Service pincode checker
window.checkPincode = function() {
    const pin = document.getElementById("pincode-input").value.trim();
    const resMsg = document.getElementById("pincode-result");

    if (pin.length !== 6 || isNaN(pin)) {
        resMsg.className = "pincode-result-message error";
        resMsg.textContent = "Please enter a valid 6-digit pin code.";
        return;
    }

    // Hyderabad codes start with 500
    if (pin.startsWith("500")) {
        resMsg.className = "pincode-result-message success";
        resMsg.textContent = `✓ Hyderabad Region (${pin}) - CVR Installation services available.`;
    } else {
        resMsg.className = "pincode-result-message error";
        resMsg.textContent = `✗ Outside Hyderabad (${pin}) - Installations unavailable, hardware shipping only.`;
    }
};

// Render Category Showcase cards based on active division
function renderDivisionCategories() {
    categoriesShowcaseGrid.innerHTML = "";
    
    const filtered = CATEGORIES_DB.filter(cat => cat.division === activeDivision);
    
    filtered.forEach(cat => {
        const card = document.createElement("div");
        card.className = `category-card glass-effect ${activeDivision === 'cvr' ? 'cvr-card' : ''}`;
        card.innerHTML = `
            <div class="cat-top">
                <i class="fas ${cat.icon} cat-icon-lg"></i>
                <i class="fas fa-arrow-right cat-arrow"></i>
            </div>
            <div class="cat-bottom">
                <h3 class="cat-name-lg">${cat.name}</h3>
                <span class="cat-subcategories">${cat.subcategories}</span>
            </div>
        `;
        
        card.addEventListener("click", () => {
            document.getElementById("catalog").scrollIntoView();
            selectCategoryPill(cat.id);
        });
        
        categoriesShowcaseGrid.appendChild(card);
    });
}

// Render dynamic Category Pills in filter bar
function renderCategoryPills() {
    categoryPills.innerHTML = "";
    
    // All Pill
    const allPill = document.createElement("button");
    allPill.className = `pill ${activeCategory === "all" ? "active" : ""}`;
    if (activeCategory === "all" && activeDivision === "cvr") {
        allPill.classList.add("cvr-pill");
    }
    allPill.textContent = "Show All";
    allPill.addEventListener("click", () => {
        activeCategory = "all";
        updatePillsUI();
        if (window.triggerCatalogLoad) {
            window.triggerCatalogLoad();
        } else {
            renderProducts();
        }
    });
    categoryPills.appendChild(allPill);
    
    // Division specific category pills
    const filtered = CATEGORIES_DB.filter(cat => cat.division === activeDivision);
    filtered.forEach(cat => {
        const pill = document.createElement("button");
        pill.className = `pill ${activeCategory === cat.id ? "active" : ""}`;
        if (activeCategory === cat.id && activeDivision === "cvr") {
            pill.classList.add("cvr-pill");
        }
        pill.setAttribute("data-cat-id", cat.id);
        pill.textContent = cat.name;
        
        pill.addEventListener("click", () => {
            activeCategory = cat.id;
            updatePillsUI();
            if (window.triggerCatalogLoad) {
                window.triggerCatalogLoad();
            } else {
                renderProducts();
            }
        });
        
        categoryPills.appendChild(pill);
    });
}

function updatePillsUI() {
    const pills = categoryPills.querySelectorAll(".pill");
    pills.forEach(pill => {
        pill.classList.remove("active");
        pill.classList.remove("cvr-pill");
    });
    
    // Find active pill
    if (activeCategory === "all") {
        if (pills.length > 0) {
            pills[0].classList.add("active");
            if (activeDivision === "cvr") {
                pills[0].classList.add("cvr-pill");
            }
        }
    } else {
        const activeBtn = Array.from(pills).find(p => p.getAttribute("data-cat-id") === activeCategory);
        if (activeBtn) {
            activeBtn.classList.add("active");
            if (activeDivision === "cvr") {
                activeBtn.classList.add("cvr-pill");
            }
        }
    }

    // Sync subnav links active states
    const subnavLinks = document.querySelectorAll(".subnav-link");
    subnavLinks.forEach(link => {
        if (link.getAttribute("data-cat-id") === activeCategory) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }
    });
}

// Set filter from department card click
function selectCategoryPill(categoryId) {
    activeCategory = categoryId;
    updatePillsUI();
    renderProducts();
}

// Render Products Grid based on search, category filter & advanced faceted selectors
function renderProducts() {
    productsGrid.innerHTML = "";
    const query = searchInput.value.toLowerCase().trim();
    
    // Get advanced filter states
    const selBrand = brandSelect.value;
    const selFinish = finishSelect.value;
    const selPrice = priceSelect.value;
    const stockOnly = stockCheckbox.checked;

    const filtered = PRODUCTS_DB.filter(product => {
        // Division match
        const matchesDivision = product.division === activeDivision;
        // Category pill match
        const matchesCategory = activeCategory === "all" || product.category === activeCategory;
        
        // Advanced faceted match
        const matchesBrand = selBrand === "all" || product.brand === selBrand;
        const matchesFinish = selFinish === "all" || product.finish === selFinish;
        
        let matchesPrice = true;
        if (selPrice !== "all") {
            matchesPrice = product.price <= parseInt(selPrice);
        }
        
        const matchesStock = !stockOnly || product.stock > 0;

        // Search match (Name, specs, description, brand, finish)
        const matchesSearch = product.name.toLowerCase().includes(query) || 
                              product.brand.toLowerCase().includes(query) || 
                              product.finish.toLowerCase().includes(query) || 
                              product.description.toLowerCase().includes(query) ||
                              product.specs.some(s => s.toLowerCase().includes(query));

        return matchesDivision && matchesCategory && matchesBrand && matchesFinish && matchesPrice && matchesStock && matchesSearch;
    });

    // Apply sorting selection
    const sortVal = document.getElementById("sort-selector")?.value || "default";
    if (sortVal === "price-low") {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortVal === "price-high") {
        filtered.sort((a, b) => b.price - a.price);
    } else if (sortVal === "name-asc") {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    resultsCount.textContent = `Showing ${filtered.length} products`;

    if (filtered.length === 0) {
        productsGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 4rem 2rem; color: var(--text-muted);">
                <i class="fas fa-search" style="font-size: 3rem; margin-bottom: 1.5rem; opacity: 0.15;"></i>
                <h3>No Matching Products</h3>
                <p>Try clearing your advanced filters or refining your search.</p>
            </div>
        `;
        return;
    }

    filtered.forEach(product => {
        const inCart = cart.some(item => item.id === product.id);
        const inWishlist = wishlist.includes(product.id);
        const card = document.createElement("div");
        card.className = `product-card glass-effect ${product.division === 'cvr' ? 'cvr-card' : ''}`;
        
        const catObj = CATEGORIES_DB.find(c => c.id === product.category);
        const catName = catObj ? catObj.name : "Category";
        
        // Show low stock warning label on cards
        let stockLabel = "";
        if (product.stock === 0) {
            stockLabel = `<span style="color: var(--accent-red); font-size: 0.7rem; font-weight:700; display:block; margin-bottom:0.5rem;"><i class="fas fa-ban"></i> Out of Stock</span>`;
        } else if (product.stock < 3) {
            stockLabel = `<span style="color: var(--accent-gold); font-size: 0.7rem; font-weight:700; display:block; margin-bottom:0.5rem;"><i class="fas fa-triangle-exclamation"></i> Only ${product.stock} Left (Low Stock)</span>`;
        }
        
        card.innerHTML = `
            <div class="prod-img-wrap">
                <span class="prod-badge ${product.division === 'cvr' ? 'cvr-badge' : ''}">${catName}</span>
                <img class="prod-img" src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <div class="prod-info">
                <span class="prod-cat">${catName} | Brand: ${product.brand}</span>
                <h4 class="prod-name">${product.name}</h4>
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 0.5rem;">
                    <span style="font-size: 1.1rem; color: #fff; font-weight: 700;">₹${product.price.toLocaleString()}</span>
                    <span style="font-size:0.75rem; color: var(--text-muted);">${product.finish}</span>
                </div>
                ${stockLabel}
                <ul class="prod-specs">
                    ${product.specs.slice(0, 2).map(spec => `<li>${spec}</li>`).join("")}
                </ul>
                <div class="prod-action">
                    <button class="btn-add-quote ${inCart ? 'added' : ''}" data-id="${product.id}" ${product.stock === 0 ? 'disabled style="opacity:0.5; cursor:not-allowed;"' : ''}>
                        <i class="fas ${inCart ? 'fa-check' : 'fa-plus'}"></i>
                        <span>${product.stock === 0 ? 'Out of Stock' : (inCart ? 'Inquiry Added' : 'Add to Inquiry')}</span>
                    </button>
                    <button class="btn-view-details" data-id="${product.id}" title="View Details">
                        <i class="fas fa-expand-alt"></i>
                    </button>
                    <button class="btn-wishlist ${inWishlist ? 'active' : ''}" data-id="${product.id}" title="${inWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}">
                        <i class="fa${inWishlist ? 's' : 'r'} fa-heart"></i>
                    </button>
                </div>
                
                <!-- Quick WhatsApp shortcut on listing -->
                <button onclick="askProductWhatsApp('${product.id}')" style="margin-top: 0.5rem; width:100%; border:1px solid rgba(16,185,129,0.15); background:rgba(16,185,129,0.03); color:var(--accent-green); padding:0.4rem; font-size:0.75rem; border-radius:4px; font-weight:700; cursor:pointer; display:flex; align-items:center; justify-content:center; gap:0.4rem;">
                    <i class="fab fa-whatsapp"></i> Ask about this product
                </button>
            </div>
        `;

        // Event listener for adding to cart
        card.querySelector(".btn-add-quote").addEventListener("click", (e) => {
            const btn = e.currentTarget;
            if (btn.classList.contains("added")) {
                removeFromCart(product.id);
            } else {
                addToCart(product);
            }
        });

        // Event listener for opening detail modal
        card.querySelector(".btn-view-details").addEventListener("click", () => {
            openProductModal(product);
        });

        // Event listener for toggling wishlist
        card.querySelector(".btn-wishlist").addEventListener("click", (e) => {
            toggleWishlist(product.id, e);
        });

        productsGrid.appendChild(card);
    });
}

// Quick WhatsApp ask shortcut per item
window.askProductWhatsApp = function(productId) {
    const prod = PRODUCTS_DB.find(p => p.id === productId);
    if (!prod) return;

    const businessPhone = "8121611555";
    const text = encodeURIComponent(
        `*Product Query - Disha Trading Company*\n\n` +
        `Hi Bablu Sharma, I have an inquiry about this product:\n` +
        `• Name: ${prod.name}\n` +
        `• ID: ${prod.id}\n` +
        `• Brand: ${prod.brand}\n` +
        `• Price: ₹${prod.price.toLocaleString()}\n\n` +
        `Could you please verify availability and bulk discount structures?`
    );
    window.open(`https://wa.me/91${businessPhone}?text=${text}`, "_blank");
};

// Search bar input typing
searchInput.addEventListener("input", renderProducts);

function addToCart(product) {
    const existing = cart.find(item => item.id === product.id);
    if (!existing) {
        cart.push({ ...product, quantity: 1 });
        updateCartUI();
        renderProducts();
        showToast(`Added ${product.name} to Inquiry List ✓`, "success");
    } else {
        if (existing.quantity >= product.stock) {
            showToast(`Sorry, only ${product.stock} items are currently in stock.`, "error");
        } else {
            existing.quantity += 1;
            updateCartUI();
            showToast(`Increased quantity of ${product.name} in Cart`, "success");
        }
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
    renderProducts(); // Refresh buttons state
}

function changeQuantity(productId, delta) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        // Stock cap check
        if (delta > 0 && item.quantity >= item.stock) {
            showToast(`Sorry, only ${item.stock} items are currently in stock.`, "error");
            return;
        }
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartUI();
        }
    }
}

function updateCartUI() {
    localStorage.setItem("dtc_cart", JSON.stringify(cart));
    const totalItems = cart.reduce((acc, curr) => acc + curr.quantity, 0);
    cartBadge.textContent = totalItems;
    
    if (totalItems > 0) {
        cartBadge.style.display = "flex";
        cartEmpty.style.display = "none";
        cartItemsList.style.display = "flex";
        document.getElementById("inquiry-form-container").style.display = "block";
    } else {
        cartBadge.style.display = "none";
        cartEmpty.style.display = "flex";
        cartItemsList.style.display = "none";
        document.getElementById("inquiry-form-container").style.display = "none";
    }

    // Toggle CVR Service panel inside cart dynamically if CVR service items are added
    const containsCvr = cart.some(item => item.division === "cvr");
    if (containsCvr) {
        cvrServicePanel.style.display = "block";
    } else {
        cvrServicePanel.style.display = "none";
    }

    // Populate item elements with dynamic price totals and discount tiers
    cartItemsList.innerHTML = "";
    let subtotal = 0;
    let totalDiscount = 0;

    cart.forEach(item => {
        // Pricing Discount Tiers: 10+ items = 10% off, 50+ items = 20% off
        let rate = item.price;
        let lineDiscount = 0;
        let tierLabel = "";

        if (item.quantity >= 50) {
            rate = item.price * 0.8;
            lineDiscount = item.price * 0.2 * item.quantity;
            tierLabel = `<span class="savings-label-badge">20% Contractor Discount</span>`;
        } else if (item.quantity >= 10) {
            rate = item.price * 0.9;
            lineDiscount = item.price * 0.1 * item.quantity;
            tierLabel = `<span class="savings-label-badge">10% B2B Discount</span>`;
        }

        const lineCost = rate * item.quantity;
        subtotal += lineCost;
        totalDiscount += lineDiscount;

        const itemEl = document.createElement("div");
        itemEl.className = "cart-item";
        
        const catObj = CATEGORIES_DB.find(c => c.id === item.category);
        const catName = catObj ? catObj.name : "Category";
        
        itemEl.innerHTML = `
            <img class="cart-item-img" src="${item.image}" alt="${item.name}">
            <div class="cart-item-info">
                <h5 class="cart-item-name">${item.name}</h5>
                <span class="cart-item-cat">${catName} | Brand: ${item.brand}</span>
                <div style="font-size:0.8rem; color:#fff; font-weight:700; margin-top:0.25rem;">
                    ₹${lineCost.toLocaleString()} ${tierLabel}
                </div>
                <div class="cart-item-qty">
                    <button class="qty-btn minus" data-id="${item.id}">-</button>
                    <span class="qty-val">${item.quantity}</span>
                    <button class="qty-btn plus" data-id="${item.id}">+</button>
                </div>
            </div>
            <button class="cart-item-remove" data-id="${item.id}">
                <i class="fas fa-trash-alt"></i>
            </button>
        `;

        itemEl.querySelector(".qty-btn.minus").addEventListener("click", () => changeQuantity(item.id, -1));
        itemEl.querySelector(".qty-btn.plus").addEventListener("click", () => changeQuantity(item.id, 1));
        itemEl.querySelector(".cart-item-remove").addEventListener("click", () => removeFromCart(item.id));

        cartItemsList.appendChild(itemEl);
    });

    // Update Checkout Price Footer
    document.getElementById("inq-total-val").textContent = `₹${subtotal.toLocaleString()}`;
    const savingsEl = document.getElementById("savings-total-val");
    if (totalDiscount > 0) {
        savingsEl.textContent = `Total Saved: ₹${totalDiscount.toLocaleString()}`;
        savingsEl.style.display = "block";
    } else {
        savingsEl.style.display = "none";
    }
}

// GST Toggle fields callback
window.toggleGstForm = function(checked) {
    if (checked) {
        gstFormFields.classList.add("active");
    } else {
        gstFormFields.classList.remove("active");
    }
};

// Sidebar Drawer toggles
function setupSidebarEvents() {
    const toggleSidebar = () => inquirySidebar.classList.toggle("open");

    floatingCartBtn.addEventListener("click", toggleSidebar);
    sidebarClose.addEventListener("click", toggleSidebar);
    if (sidebarTrigger) sidebarTrigger.addEventListener("click", toggleSidebar);

    // Form Submissions (WhatsApp default flow)
    inquiryForm.addEventListener("submit", (e) => {
        e.preventDefault();
        submitQuoteInquiry("whatsapp");
    });
}

// Razorpay test simulation triggers
window.triggerRazorpayPayment = function() {
    const name = document.getElementById("inq-name").value.trim();
    const phone = document.getElementById("inq-phone").value.trim();

    if (!name || !phone) {
        alert("Please provide your name and contact number before triggering checkout.");
        return;
    }

    const totalVal = document.getElementById("inq-total-val").textContent;
    document.getElementById("pay-sim-amount").textContent = totalVal;
    
    // Toggle modal overlay
    const payOverlay = document.getElementById("pay-simulator");
    const progressFill = document.getElementById("pay-sim-progress");
    const statusText = document.getElementById("pay-sim-status");
    const checkIcon = document.getElementById("pay-sim-success-icon");

    // Reset status elements
    progressFill.style.width = "0%";
    statusText.textContent = "Connecting to Razorpay secure gateway...";
    checkIcon.classList.remove("show");

    payOverlay.classList.add("open");

    // Animate progress bar filling
    setTimeout(() => {
        progressFill.style.width = "100%";
        statusText.textContent = "Verifying transaction credentials...";
    }, 100);

    // Prompt payment success after 2.5 seconds
    setTimeout(() => {
        statusText.textContent = "Payment Verified Successfully! Processing Order...";
        checkIcon.classList.add("show");
        
        setTimeout(() => {
            payOverlay.classList.remove("open");
            submitCheckoutOrder("Razorpay Secure Gate");
        }, 1200);
    }, 2800);
};

// Submit Guest Checkout immediately
window.submitGuestCheckout = function() {
    const name = document.getElementById("inq-name").value.trim();
    const phone = document.getElementById("inq-phone").value.trim();

    if (!name || !phone) {
        alert("Please fill in your name and contact phone number.");
        return;
    }
    
    submitCheckoutOrder("Guest checkout");
};

// Submit orders & save to localStorage.inquiries
function submitCheckoutOrder(channel) {
    const name = document.getElementById("inq-name").value.trim();
    const phone = document.getElementById("inq-phone").value.trim();
    const message = document.getElementById("inq-message").value.trim();
    
    // GST Details
    const gstCheck = document.getElementById("gst-toggle").checked;
    const gstCompany = gstCheck ? document.getElementById("gst-company").value.trim() : "N/A";
    const gstNo = gstCheck ? document.getElementById("gst-number").value.trim() : "N/A";

    // CVR Service Details
    const isCvr = cart.some(item => item.division === "cvr");
    const roofSize = isCvr ? document.getElementById("cvr-roof-size").value : "N/A";
    const budgetVal = isCvr ? document.getElementById("cvr-budget").value : "N/A";

    const totalVal = document.getElementById("inq-total-val").textContent;

    // Generate unique order ID
    const orderId = "DTC-" + Math.floor(100000 + Math.random() * 900000);

    // Build order object
    const newOrder = {
        id: orderId,
        date: new Date().toLocaleString("en-IN"),
        customer: name,
        phone: phone,
        channel: channel,
        total: totalVal,
        message: message,
        gstClaimed: gstCheck,
        gstCompany: gstCompany,
        gstNumber: gstNo,
        isCvrOrder: isCvr,
        roofArea: roofSize,
        budget: budgetVal,
        items: cart.map(item => `${item.name} (Qty: ${item.quantity})`)
    };

    // Push into localStorage
    let orders = JSON.parse(localStorage.getItem("inquiries")) || [];
    orders.push(newOrder);
    localStorage.setItem("inquiries", JSON.stringify(orders));

    // Simulated Stock Deduction
    cart.forEach(cartItem => {
        const dbItem = PRODUCTS_DB.find(p => p.id === cartItem.id);
        if (dbItem) {
            dbItem.stock = Math.max(0, dbItem.stock - cartItem.quantity);
        }
    });

    updateStockWarnings();

    alert(`Inquiry Registered successfully!\n\nInquiry ID: ${orderId}\n\nUse this ID under "Track Order" in your profile menu to follow the order status.\n\nProprietor Bablu Sharma will contact you shortly.`);
    
    // Clear cart & close drawer
    cart = [];
    updateCartUI();
    renderProducts();
    inquirySidebar.classList.remove("open");
}

// Base configuration of local mock orders
function setupLocalOrders() {
    let orders = localStorage.getItem("inquiries");
    if (!orders) {
        // Initial seed data
        const mockSeed = [
            {
                date: "20-Jun-2026, 11:30 AM",
                customer: "RK Builders Hyderabad",
                phone: "9123456789",
                channel: "Razorpay Gateway",
                total: "₹36,800",
                message: "Urgent shipping required to Jubilee Hills.",
                gstClaimed: true,
                gstCompany: "RK Construction Ltd",
                gstNumber: "36DYCPS9656B1Z2",
                isCvrOrder: false,
                items: ["Godrej Forte Pro Safe (Qty: 2)", "Dorma TS68 Door Closer (Qty: 10)"]
            },
            {
                date: "21-Jun-2026, 04:15 PM",
                customer: "Vardhan Tech Solutions",
                phone: "8885551234",
                channel: "WhatsApp Inquiry",
                total: "₹2,45,000",
                message: "Need quote validation for 5kW Solar Install.",
                gstClaimed: false,
                gstCompany: "N/A",
                gstNumber: "N/A",
                isCvrOrder: true,
                roofArea: "1800 Sq Ft",
                budget: "2L-5L",
                items: ["CVR Enersol 5kW Solar Rooftop Grid (Qty: 1)"]
            }
        ];
        localStorage.setItem("inquiries", JSON.stringify(mockSeed));
    }
}

// Compile Low Stock counters
function updateStockWarnings() {
    const lowStockList = PRODUCTS_DB.filter(p => p.stock < 3);
    document.getElementById("stock-alert-count").textContent = lowStockList.length;
}

// Compile WhatsApp Redirect from Cart Submit form
function submitQuoteInquiry(channel) {
    const name = document.getElementById("inq-name").value.trim();
    const phone = document.getElementById("inq-phone").value.trim();
    const message = document.getElementById("inq-message").value.trim();

    if (!name || !phone) {
        alert("Please provide details before forwarding.");
        return;
    }

    let itemsText = cart.map((item, index) => {
        const catObj = CATEGORIES_DB.find(c => c.id === item.category);
        const catName = catObj ? catObj.name : "Category";
        return `${index + 1}. ${item.name} (Qty: ${item.quantity}) - Cat: ${catName}`;
    }).join("\n");

    const totalVal = document.getElementById("inq-total-val").textContent;

    const businessPhone = "8121611555";
    const textMessage = encodeURIComponent(
        `*New B2B Quote Request - Disha Trading / CVR Enersol*\n\n` +
        `*Customer Details:*\n` +
        `• Name: ${name}\n` +
        `• Phone: ${phone}\n\n` +
        `*Requested Items:*\n${itemsText}\n\n` +
        `*Estimated Value:* ${totalVal}\n` +
        `*Additional Requirements:*\n${message || "N/A"}`
    );
    window.open(`https://wa.me/91${businessPhone}?text=${textMessage}`, "_blank");
    
    // Log inquiry to admin dashboard locally
    submitCheckoutOrder("WhatsApp Redirection");
}

// Setup Product Detail Modal
function setupModalEvents() {
    const closeModal = () => modalOverlay.classList.remove("open");
    modalClose.addEventListener("click", closeModal);
    modalOverlay.addEventListener("click", (e) => {
        if (e.target === modalOverlay) closeModal();
    });
}

window.openProductModal = function(product) {
    // Log product visit for recently viewed strip
    if (window.logProductVisit) {
        window.logProductVisit(product.id);
    }

    modalImg.src = product.image;
    modalImg.alt = product.name;
    
    const catObj = CATEGORIES_DB.find(c => c.id === product.category);
    const catName = catObj ? catObj.name : "Category";
    const divisionText = product.division === 'cvr' ? 'CVR Enersol Division' : 'DTC Division';
    modalCat.textContent = `${catName} | ${divisionText}`;
    
    modalTitle.textContent = product.name;
    modalDesc.textContent = product.description;
    
    // Clear delivery estimate
    const estResult = document.getElementById("modal-delivery-estimate-result");
    if (estResult) {
        estResult.style.display = "none";
        estResult.textContent = "";
    }
    const pinVal = document.getElementById("modal-pincode-est");
    if (pinVal) pinVal.value = "";

    // Set stock urgency label
    const stockStatus = document.getElementById("modal-stock-status");
    if (stockStatus) {
        if (product.stock === 0) {
            stockStatus.innerHTML = `<span style="color:var(--accent-coral);"><i class="fas fa-circle-xmark"></i> Out of Stock</span>`;
        } else if (product.stock < 5) {
            stockStatus.innerHTML = `<span style="color:var(--accent-coral);"><i class="fas fa-fire-flame-curved"></i> Only ${product.stock} left in stock!</span>`;
        } else {
            stockStatus.innerHTML = `<span style="color:var(--accent-teal);"><i class="fas fa-circle-check"></i> In Stock (${product.stock} available)</span>`;
        }
    }

    // Build Specifications Table
    const specsTable = document.getElementById("modal-specs-table");
    if (specsTable) {
        specsTable.innerHTML = "";
        
        // Render rows of technical specs
        product.specs.forEach((spec, idx) => {
            const tr = document.createElement("tr");
            const splitSpec = spec.split(":");
            let key = `Parameter ${idx + 1}`;
            let val = spec;
            if (splitSpec.length > 1) {
                key = splitSpec[0].trim();
                val = splitSpec.slice(1).join(":").trim();
            }
            tr.innerHTML = `<th>${key}</th><td>${val}</td>`;
            specsTable.appendChild(tr);
        });
    }

    // Render dynamic customer reviews
    const reviewsList = document.getElementById("modal-reviews-list");
    if (reviewsList && window.getProductReviews) {
        reviewsList.innerHTML = "";
        const reviews = window.getProductReviews(product.id);
        reviews.forEach(r => {
            const item = document.createElement("div");
            item.className = "review-item";
            item.innerHTML = `
                <div class="review-header">
                    <span class="review-user"><i class="fas fa-user-circle" style="color:var(--accent-teal);"></i> ${r.user}</span>
                    <span class="review-rating">${"★".repeat(r.rating)}${"☆".repeat(5 - r.rating)}</span>
                </div>
                <p class="review-comment">"${r.comment}"</p>
                <div class="review-images">
                    <img src="${r.image}" alt="Review Installation Photo">
                </div>
            `;
            reviewsList.appendChild(item);
        });
    }

    // Populate Frequently Bought Together recommendations
    bundleItemsRow.innerHTML = "";
    if (product.bundleItems && product.bundleItems.length > 0) {
        bundleSection.style.display = "block";
        
        product.bundleItems.forEach(itemId => {
            const bundleProd = PRODUCTS_DB.find(p => p.id === itemId);
            if (bundleProd) {
                const itemCard = document.createElement("div");
                itemCard.className = "bundle-item-card";
                itemCard.innerHTML = `
                    <img src="${bundleProd.image}" alt="${bundleProd.name}">
                    <div class="bundle-item-info">
                        <span class="bundle-item-name">${bundleProd.name}</span>
                        <span class="bundle-item-price">₹${bundleProd.price.toLocaleString()}</span>
                    </div>
                    <button class="btn-add-bundle-item" title="Quick Add to Cart" onclick="addToCartById('${bundleProd.id}')">
                        <i class="fas fa-cart-plus"></i>
                    </button>
                `;
                bundleItemsRow.appendChild(itemCard);
            }
        });
    } else {
        bundleSection.style.display = "none";
    }

    modalOverlay.classList.add("open");
};

// Quick add helper for bundles
window.addToCartById = function(productId) {
    const prod = PRODUCTS_DB.find(p => p.id === productId);
    if (prod) {
        addToCart(prod);
        showToast(`Added bundle item: ${prod.name} to inquiry list.`, "success");
    }
};

// Setup Quick Contact Form
function setupContactForm() {
    const contactForm = document.getElementById("quick-contact-form");
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("c-name").value.trim();
            const phone = document.getElementById("c-phone").value.trim();
            const email = document.getElementById("c-email").value.trim();
            const message = document.getElementById("c-message").value.trim();

            if (!name || !phone) {
                alert("Please fill in your name and phone number.");
                return;
            }

            const businessPhone = "8121611555";
            const textMessage = encodeURIComponent(
                `*Quick Contact Form - Disha Trading Company*\n\n` +
                `• Name: ${name}\n` +
                `• Phone: ${phone}\n` +
                `• Email: ${email || "Not Provided"}\n` +
                `• Message: ${message || "N/A"}`
            );
            window.open(`https://wa.me/91${businessPhone}?text=${textMessage}`, "_blank");
        });
    }
}

// Session and Auth Management
// Session and Auth Management
window.checkSession = function() {
    const portal = localStorage.getItem("dtc_portal");
    const role = sessionStorage.getItem("dtc_role");
    
    const loginGate = document.getElementById("login-gate-overlay");
    const portalSelectCard = document.getElementById("portal-select-card");
    const adminLoginCard = document.getElementById("admin-login-card");
    
    const customerApp = document.getElementById("customer-app-wrapper");
    const adminApp = document.getElementById("admin-app-wrapper");
    const navLogout = document.getElementById("nav-logout");

    if (portal === "customer") {
        // Customer mode bypasses login form, automatically login user session if not set
        if (!role) {
            sessionStorage.setItem("dtc_role", "user");
        }
        if (loginGate) loginGate.style.display = "none";
        if (customerApp) customerApp.style.display = "block";
        if (adminApp) adminApp.style.display = "none";
        if (navLogout) navLogout.style.display = "block";
        updateProfileHeaderUI();
        updateWishlistUI();
    } else if (portal === "admin") {
        if (role === "admin") {
            // Already logged in as admin
            if (loginGate) loginGate.style.display = "none";
            if (customerApp) customerApp.style.display = "none";
            if (adminApp) adminApp.style.display = "block";
            if (navLogout) navLogout.style.display = "none";
            populateAdminDashboard();
        } else {
            // Admin portal chosen but session not validated yet -> show admin passcode box directly
            if (loginGate) loginGate.style.display = "flex";
            if (portalSelectCard) portalSelectCard.style.display = "none";
            if (adminLoginCard) adminLoginCard.style.display = "block";
            if (customerApp) customerApp.style.display = "none";
            if (adminApp) adminApp.style.display = "none";
            if (navLogout) navLogout.style.display = "none";
        }
    } else {
        // No portal choice saved -> show first selector card
        if (loginGate) loginGate.style.display = "flex";
        if (portalSelectCard) portalSelectCard.style.display = "block";
        if (adminLoginCard) adminLoginCard.style.display = "none";
        if (customerApp) customerApp.style.display = "none";
        if (adminApp) adminApp.style.display = "none";
        if (navLogout) navLogout.style.display = "none";
    }
};

window.selectPortalRole = function(portal) {
    const portalSelectCard = document.getElementById("portal-select-card");
    const adminLoginCard = document.getElementById("admin-login-card");

    if (portal === "customer") {
        localStorage.setItem("dtc_portal", "customer");
        sessionStorage.setItem("dtc_role", "user");
        triggerSplashLoader("customer-app-wrapper");
    } else if (portal === "admin") {
        localStorage.setItem("dtc_portal", "admin");
        if (portalSelectCard) portalSelectCard.style.display = "none";
        if (adminLoginCard) adminLoginCard.style.display = "block";
    }
};

window.goBackToPortalSelect = function() {
    const portalSelectCard = document.getElementById("portal-select-card");
    const adminLoginCard = document.getElementById("admin-login-card");
    const errorEl = document.getElementById("login-error-msg");

    localStorage.removeItem("dtc_portal");
    sessionStorage.removeItem("dtc_role");

    if (portalSelectCard) portalSelectCard.style.display = "block";
    if (adminLoginCard) adminLoginCard.style.display = "none";
    if (errorEl) errorEl.style.display = "none";
    
    // Clear admin password input
    const passEl = document.getElementById("login-password");
    if (passEl) passEl.value = "";
};

window.handleLoginSubmit = function(event) {
    if (event) event.preventDefault();
    const userEl = document.getElementById("login-username");
    const passEl = document.getElementById("login-password");
    const errorEl = document.getElementById("login-error-msg");

    if (!userEl || !passEl) return;

    const username = userEl.value.trim();
    const password = passEl.value.trim();

    if (username === "admin" && password === "admin123") {
        sessionStorage.setItem("dtc_role", "admin");
        if (errorEl) errorEl.style.display = "none";
        triggerSplashLoader("admin-app-wrapper");
    } else {
        if (errorEl) errorEl.style.display = "block";
    }
};

window.loginGuest = function() {
    localStorage.setItem("dtc_portal", "customer");
    sessionStorage.setItem("dtc_role", "guest");
    const errorEl = document.getElementById("login-error-msg");
    if (errorEl) errorEl.style.display = "none";
    triggerSplashLoader("customer-app-wrapper");
};

window.triggerSplashLoader = function(targetWrapperId) {
    const splashOverlay = document.getElementById("splash-loader-overlay");
    const loginGate = document.getElementById("login-gate-overlay");
    const loadingText = document.getElementById("splash-loading-text");

    if (!splashOverlay) return;

    // Show splash loader
    splashOverlay.style.display = "flex";
    if (loginGate) loginGate.style.display = "none";
    if (loadingText) loadingText.textContent = "Configuring gateway...";

    // Step-wise loading text animations
    setTimeout(() => {
        if (loadingText) loadingText.textContent = "Synchronizing secure database...";
    }, 800);

    setTimeout(() => {
        if (loadingText) loadingText.textContent = "Decrypting permissions...";
    }, 1600);

    // After 2.5 seconds, complete loading and transition
    setTimeout(() => {
        splashOverlay.style.display = "none";
        
        // Clear login password input
        const passEl = document.getElementById("login-password");
        if (passEl) passEl.value = "";

        // Verify session role and show proper page wrapper
        checkSession();
    }, 2500);
};

window.logoutUser = function(event) {
    if (event) event.preventDefault();
    
    localStorage.removeItem("dtc_portal");
    sessionStorage.removeItem("dtc_role");
    
    // Clear login inputs
    const passEl = document.getElementById("login-password");
    if (passEl) passEl.value = "";
    
    const errorEl = document.getElementById("login-error-msg");
    if (errorEl) errorEl.style.display = "none";
    
    checkSession();
};

window.switchAdminSection = function(sectionId) {
    const sections = document.querySelectorAll(".admin-section");
    sections.forEach(s => s.classList.remove("active"));

    const menuItems = document.querySelectorAll(".admin-menu-item");
    menuItems.forEach(item => item.classList.remove("active"));

    document.getElementById(`sec-${sectionId}`).classList.add("active");
    
    // Activate sidebar button
    let menuBtn;
    if (sectionId === "dtc-orders") menuBtn = document.getElementById("menu-dtc-orders");
    if (sectionId === "cvr-requests") menuBtn = document.getElementById("menu-cvr-requests");
    if (sectionId === "stock") menuBtn = document.getElementById("menu-stock");
    if (sectionId === "amc") menuBtn = document.getElementById("menu-amc");
    
    if (menuBtn) menuBtn.classList.add("active");
};

// Compile submitted local orders & stock warnings inside Dashboard
function populateAdminDashboard() {
    const orders = JSON.parse(localStorage.getItem("inquiries")) || [];
    
    // 1. DTC Orders
    const dtcTableBody = document.getElementById("table-dtc-body");
    dtcTableBody.innerHTML = "";
    
    const dtcOrders = orders.filter(o => !o.isCvrOrder);
    if (dtcOrders.length === 0) {
        dtcTableBody.innerHTML = `<tr><td colspan="6" style="text-align:center;">No hardware orders logged yet.</td></tr>`;
    } else {
        dtcOrders.forEach(o => {
            dtcTableBody.innerHTML += `
                <tr>
                    <td>${o.date}</td>
                    <td><strong>${o.customer}</strong></td>
                    <td>${o.phone}</td>
                    <td>${o.items.join("<br>")}</td>
                    <td>
                        ${o.gstClaimed ? `<span style="color:var(--accent-gold); font-weight:700;">Yes (${o.gstCompany} / ${o.gstNumber})</span>` : `No`}
                    </td>
                    <td style="color:#fff; font-weight:700;">${o.total}</td>
                </tr>
            `;
        });
    }

    // 2. CVR Requests
    const cvrTableBody = document.getElementById("table-cvr-body");
    cvrTableBody.innerHTML = "";

    const cvrOrders = orders.filter(o => o.isCvrOrder);
    if (cvrOrders.length === 0) {
        cvrTableBody.innerHTML = `<tr><td colspan="6" style="text-align:center;">No service quote requests logged yet.</td></tr>`;
    } else {
        cvrOrders.forEach(o => {
            cvrTableBody.innerHTML += `
                <tr>
                    <td>${o.date}</td>
                    <td><strong>${o.customer} (${o.phone})</strong></td>
                    <td>${o.roofArea || "N/A"} Sq Ft</td>
                    <td>Hyderabad Region</td>
                    <td style="color: var(--accent-green); font-weight:700;">${o.budget === "unspecified" ? "Open" : o.budget}</td>
                    <td>${o.items.join("<br>")}</td>
                </tr>
            `;
        });
    }

    // 3. Low Stock Alerts
    const stockTableBody = document.getElementById("table-stock-body");
    stockTableBody.innerHTML = "";
    
    const lowStockProducts = PRODUCTS_DB.filter(p => p.stock < 3);
    if (lowStockProducts.length === 0) {
        stockTableBody.innerHTML = `<tr><td colspan="5" style="text-align:center; color: var(--accent-green);">All products are fully stocked.</td></tr>`;
    } else {
        lowStockProducts.forEach(p => {
            const isDanger = p.stock === 0;
            stockTableBody.innerHTML += `
                <tr class="admin-alert-row">
                    <td><code>${p.id}</code></td>
                    <td><strong>${p.name}</strong></td>
                    <td>${CATEGORIES_DB.find(c => c.id === p.category).name}</td>
                    <td style="font-weight:700; color: ${isDanger ? 'var(--accent-red)' : 'var(--accent-gold)'};">${p.stock} units</td>
                    <td>
                        <span class="admin-stock-badge ${isDanger ? 'danger' : 'warning'}">
                            ${isDanger ? 'OUT OF STOCK' : 'LOW STOCK ALERT'}
                        </span>
                    </td>
                </tr>
            `;
        });
    }
}

// Reset localStorage orders
window.resetMockOrders = function() {
    if (confirm("Are you sure you want to clear all submitted orders and reset to defaults?")) {
        localStorage.removeItem("inquiries");
        setupLocalOrders();
        populateAdminDashboard();
        alert("Inquiries database reset to mock seed defaults.");
    }
};

// Header Search Box Sync & Autocomplete Suggestions
window.handleHeaderSearch = function(val) {
    const catSearch = document.getElementById("search-input");
    if (catSearch) {
        catSearch.value = val;
    }
    renderProducts();
    
    const autocompleteBox = document.getElementById("search-autocomplete-results");
    if (!autocompleteBox) return;
    
    const query = val.toLowerCase().trim();
    if (query.length < 2) {
        autocompleteBox.innerHTML = "";
        autocompleteBox.classList.remove("open");
        return;
    }
    
    // Scan products and categories matching the query
    const matchedProducts = PRODUCTS_DB.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.brand.toLowerCase().includes(query) ||
        p.division.toLowerCase().includes(query)
    ).slice(0, 5); // limit to 5 suggestions
    
    if (matchedProducts.length === 0) {
        autocompleteBox.innerHTML = `<div style="padding:0.75rem; font-size:0.8rem; color:var(--text-muted); text-align:center;">No direct matches found</div>`;
        autocompleteBox.classList.add("open");
        return;
    }
    
    autocompleteBox.innerHTML = "";
    matchedProducts.forEach(p => {
        const item = document.createElement("div");
        item.className = "autocomplete-item";
        
        const catObj = CATEGORIES_DB.find(c => c.id === p.category);
        const catName = catObj ? catObj.name : "Category";
        
        item.innerHTML = `
            <img src="${p.image}" alt="${p.name}">
            <div class="item-info">
                <span class="item-name">${p.name}</span>
                <span class="item-cat">${catName}</span>
            </div>
            <span class="item-price">₹${p.price.toLocaleString()}</span>
        `;
        item.addEventListener("click", () => {
            // Open details modal immediately
            window.openProductModal(p);
            autocompleteBox.classList.remove("open");
            document.getElementById("header-search-input").value = p.name;
        });
        autocompleteBox.appendChild(item);
    });
    autocompleteBox.classList.add("open");
    
    const catalogSection = document.getElementById("catalog");
    if (catalogSection && val.trim().length > 0) {
        catalogSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
};

// User Profile Trigger & Dropdown Menu
window.toggleProfileDropdown = function(event) {
    if (event) event.stopPropagation();
    const dropdown = document.getElementById("profile-dropdown-menu");
    if (dropdown) dropdown.classList.toggle("open");
};

window.closeProfileDropdown = function() {
    const dropdown = document.getElementById("profile-dropdown-menu");
    if (dropdown) dropdown.classList.remove("open");
};

// Auto close dropdowns when clicking anywhere outside
document.addEventListener("click", () => {
    closeProfileDropdown();
});

// Profile settings display UI updater
function updateProfileHeaderUI() {
    const role = sessionStorage.getItem("dtc_role");
    const email = localStorage.getItem("settings_email") || (role === "guest" ? "guest@Dishatrading.com" : "contractor@Dishatrading.com");
    
    const userNameEl = document.getElementById("profile-user-name");
    const displayEmailEl = document.getElementById("dropdown-user-display");
    const badgeEl = document.getElementById("dropdown-role-badge");
    
    if (userNameEl) {
        userNameEl.textContent = role === "guest" ? "Guest" : "Contractor";
    }
    if (displayEmailEl) {
        displayEmailEl.textContent = email;
    }
    if (badgeEl) {
        badgeEl.textContent = role === "guest" ? "Guest Role" : "User Role";
    }
}

// Settings Overlay Management
window.openSettingsModal = function(event) {
    if (event) event.preventDefault();
    closeProfileDropdown();
    
    const modal = document.getElementById("settings-modal-overlay");
    if (modal) modal.classList.add("open");
    
    const email = localStorage.getItem("settings_email") || (sessionStorage.getItem("dtc_role") === "guest" ? "guest@Dishatrading.com" : "contractor@Dishatrading.com");
    const phone = localStorage.getItem("settings_phone") || "+91 81216 11555";
    
    const emailInput = document.getElementById("settings-user-email");
    const phoneInput = document.getElementById("settings-user-phone");
    
    if (emailInput) emailInput.value = email;
    if (phoneInput) phoneInput.value = phone;
};

window.closeSettingsModal = function() {
    const modal = document.getElementById("settings-modal-overlay");
    if (modal) modal.classList.remove("open");
};

window.saveSettings = function() {
    const emailInput = document.getElementById("settings-user-email");
    const phoneInput = document.getElementById("settings-user-phone");
    
    if (!emailInput || !phoneInput) return;
    
    const email = emailInput.value.trim();
    const phone = phoneInput.value.trim();
    
    if (!email) {
        alert("Please enter a valid email address.");
        return;
    }
    
    localStorage.setItem("settings_email", email);
    localStorage.setItem("settings_phone", phone);
    
    updateProfileHeaderUI();
    closeSettingsModal();
    alert("Settings saved successfully!");
};

// Wishlist Operations
window.toggleWishlist = function(productId, event) {
    if (event) event.stopPropagation();
    
    const index = wishlist.indexOf(productId);
    if (index === -1) {
        wishlist.push(productId);
    } else {
        wishlist.splice(index, 1);
    }
    
    localStorage.setItem("dtc_wishlist", JSON.stringify(wishlist));
    updateWishlistUI();
    renderProducts();
};

function updateWishlistUI() {
    const badge = document.getElementById("wishlist-badge");
    const count = wishlist.length;
    
    if (badge) {
        badge.textContent = count;
        badge.style.display = count > 0 ? "inline-block" : "none";
    }
}

window.openWishlistModal = function(event) {
    if (event) event.preventDefault();
    closeProfileDropdown();
    
    const modal = document.getElementById("wishlist-modal-overlay");
    const container = document.getElementById("wishlist-items-container");
    const emptyState = document.getElementById("wishlist-empty-state");
    
    if (!modal || !container || !emptyState) return;
    
    container.innerHTML = "";
    
    if (wishlist.length === 0) {
        container.style.display = "none";
        emptyState.style.display = "block";
    } else {
        container.style.display = "flex";
        emptyState.style.display = "none";
        
        wishlist.forEach(itemId => {
            const product = PRODUCTS_DB.find(p => p.id === itemId);
            if (product) {
                const row = document.createElement("div");
                row.className = "wishlist-item-row";
                row.style.cssText = "display:flex; align-items:center; justify-content:space-between; gap:1rem; padding:0.6rem 0.8rem; border:1px solid var(--card-border); border-radius:var(--border-radius-sm); background:var(--primary-bg);";
                
                row.innerHTML = `
                    <div style="display:flex; align-items:center; gap:0.75rem; flex:1;">
                        <img src="${product.image}" alt="${product.name}" style="width:45px; height:45px; border-radius:4px; object-fit:cover;">
                        <div style="display:flex; flex-direction:column; gap:0.15rem; max-width:260px;">
                            <strong style="font-size:0.8rem; color:var(--text-main); font-family:'Outfit'; line-height:1.2; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${product.name}</strong>
                            <span style="font-size:0.75rem; color:var(--accent-teal); font-weight:700;">₹${product.price.toLocaleString()}</span>
                        </div>
                    </div>
                    <div style="display:flex; gap:0.4rem;">
                        <button onclick="addWishlistItemToInquiry('${product.id}')" style="background:var(--accent-teal); border:none; color:#fff; padding:0.4rem 0.6rem; border-radius:4px; cursor:pointer; font-size:0.8rem;" title="Add to Inquiry"><i class="fas fa-cart-plus"></i></button>
                        <button onclick="toggleWishlist('${product.id}', event); openWishlistModal();" style="background:transparent; border:1px solid var(--card-border); color:var(--accent-coral); padding:0.4rem 0.6rem; border-radius:4px; cursor:pointer; font-size:0.8rem;" title="Remove"><i class="fas fa-trash-alt"></i></button>
                    </div>
                `;
                container.appendChild(row);
            }
        });
    }
    
    modal.classList.add("open");
};

window.closeWishlistModal = function() {
    const modal = document.getElementById("wishlist-modal-overlay");
    if (modal) modal.classList.remove("open");
};

window.addWishlistItemToInquiry = function(productId) {
    const product = PRODUCTS_DB.find(p => p.id === productId);
    if (product) {
        addToCart(product);
    }
};

/* --- 1. TOAST NOTIFICATION ENGINE --- */
window.showToast = function(message, type = "success") {
    const container = document.getElementById("toast-container");
    if (!container) return;
    
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    
    const icon = type === "success" ? "fa-circle-check" : "fa-circle-exclamation";
    toast.innerHTML = `<i class="fas ${icon}"></i> <span>${message}</span>`;
    
    container.appendChild(toast);
    
    // Auto remove after 3.5 seconds
    setTimeout(() => {
        toast.classList.add("fade-out");
        toast.addEventListener("animationend", () => {
            toast.remove();
        });
    }, 3500);
};

/* --- 2. SEEDED CUSTOMER REVIEWS --- */
window.getProductReviews = function(productId) {
    // Generate reviews dynamically based on product properties
    const prod = PRODUCTS_DB.find(p => p.id === productId);
    const brand = prod ? prod.brand : "DTC";
    
    return [
        {
            user: "Ramesh Kumar (Verified Contractor)",
            rating: 5,
            comment: `Superb build quality from ${brand}. Installed this on a recent luxury flat interior in Jubilee Hills. Clients are fully satisfied.`,
            image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=150&q=80"
        },
        {
            user: "Srinivas Rao (Hyderabad Homeowner)",
            rating: 4,
            comment: `Heavy-duty material. Fits perfectly. DTC provided exceptional GST bills and tax compliance assistance. Proprietor Bablu Sharma is extremely helpful.`,
            image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=150&q=80"
        }
    ];
};

/* --- 3. PINCODE ESTIMATOR --- */
window.calculateModalEstimate = function() {
    const pincode = document.getElementById("modal-pincode-est").value.trim();
    const resultBox = document.getElementById("modal-delivery-estimate-result");
    
    if (pincode.length !== 6 || isNaN(pincode)) {
        showToast("Please enter a valid 6-digit pincode.", "error");
        return;
    }
    
    if (pincode.startsWith("500")) {
        const targetDate = new Date();
        targetDate.setDate(targetDate.getDate() + 2);
        const options = { weekday: 'long', month: 'short', day: 'numeric' };
        const dateStr = targetDate.toLocaleDateString('en-US', options);
        resultBox.textContent = `✓ Hyderabad Region: Express delivery by ${dateStr} (2 Days Free Shipping)`;
        resultBox.style.display = "block";
        resultBox.style.color = "var(--accent-teal)";
    } else {
        const targetDate = new Date();
        targetDate.setDate(targetDate.getDate() + 5);
        const options = { weekday: 'long', month: 'short', day: 'numeric' };
        const dateStr = targetDate.toLocaleDateString('en-US', options);
        resultBox.textContent = `✓ National Shipping: Delivery estimate by ${dateStr} (4-5 Days standard transit)`;
        resultBox.style.display = "block";
        resultBox.style.color = "var(--accent-coral)";
    }
};

/* --- 4. RECENTLY VIEWED PRODUCTS STRIP --- */
window.logProductVisit = function(productId) {
    let recent = JSON.parse(sessionStorage.getItem("dtc_recent")) || [];
    recent = recent.filter(id => id !== productId);
    recent.unshift(productId);
    recent = recent.slice(0, 6); // keep up to 6 items
    sessionStorage.setItem("dtc_recent", JSON.stringify(recent));
    window.renderRecentlyViewed();
};

window.renderRecentlyViewed = function() {
    const box = document.getElementById("recently-viewed-box");
    const rail = document.getElementById("recently-viewed-rail");
    if (!box || !rail) return;
    
    const recentIds = JSON.parse(sessionStorage.getItem("dtc_recent")) || [];
    if (recentIds.length === 0) {
        box.style.display = "none";
        return;
    }
    
    rail.innerHTML = "";
    recentIds.forEach(id => {
        const prod = PRODUCTS_DB.find(p => p.id === id);
        if (prod) {
            const card = document.createElement("div");
            card.className = "recent-view-card";
            card.innerHTML = `
                <img src="${prod.image}" alt="${prod.name}">
                <span>${prod.name}</span>
                <strong>₹${prod.price.toLocaleString()}</strong>
            `;
            card.addEventListener("click", () => window.openProductModal(prod));
            rail.appendChild(card);
        }
    });
    box.style.display = "block";
};

/* --- 5. ORDER TRACKING ENGINE --- */
window.openTrackingModal = function() {
    const modal = document.getElementById("tracking-modal-overlay");
    if (modal) modal.classList.add("open");
};

window.closeTrackingModal = function() {
    const modal = document.getElementById("tracking-modal-overlay");
    if (modal) modal.classList.remove("open");
};

window.trackInquiry = function() {
    const idInput = document.getElementById("tracking-inquiry-id").value.trim().toUpperCase();
    const resultsArea = document.getElementById("tracking-results-area");
    const timeline = document.getElementById("tracking-timeline");
    if (!resultsArea || !timeline) return;
    
    if (idInput.length === 0) {
        showToast("Please enter an Inquiry ID", "error");
        return;
    }
    
    const orders = JSON.parse(localStorage.getItem("inquiries")) || [];
    const matched = orders.find(o => o.id === idInput || (o.id && o.id.includes(idInput)));
    
    if (!matched) {
        showToast("No active inquiry found with that ID.", "error");
        resultsArea.style.display = "none";
        return;
    }
    
    // Build tracking steps
    const trackingSteps = [
        { title: "Inquiry Placed", desc: `Logged on ${matched.date}. Received in sales queue.`, date: "Completed", active: true },
        { title: "GST & Pricing Check", desc: "GSTIN compliance input credit verified.", date: "Completed", active: true },
        { title: "Stock Packed", desc: "Secured from Secunderabad showroom stocks.", date: "Completed", active: true },
        { title: "Dispatched", desc: "Delivery truck dispatched. Out for shipping.", date: "In Transit", active: true },
        { title: "Delivered", desc: "Handed over to site supervisor.", date: "Pending", active: false }
    ];
    
    timeline.innerHTML = "";
    trackingSteps.forEach(step => {
        const node = document.createElement("div");
        node.className = `timeline-node ${step.active ? "active" : ""}`;
        node.innerHTML = `
            <div style="flex:1;">
                <div class="node-title">${step.title}</div>
                <div class="node-desc">${step.desc}</div>
            </div>
            <span style="font-size:0.7rem; color:var(--text-muted); font-weight:700;">${step.date}</span>
        `;
        timeline.appendChild(node);
    });
    
    resultsArea.style.display = "block";
};

/* --- 6. CATEGORIES SUBNAV LINK RENDER --- */
window.renderSubnavLinks = function() {
    const container = document.getElementById("subnav-links-container");
    if (!container) return;
    container.innerHTML = "";
    
    const filtered = CATEGORIES_DB.filter(cat => cat.division === activeDivision).slice(0, 8);
    
    filtered.forEach(cat => {
        const link = document.createElement("a");
        link.href = "#";
        link.className = "subnav-link";
        if (activeCategory === cat.id) {
            link.classList.add("active");
        }
        link.setAttribute("data-cat-id", cat.id);
        link.innerHTML = `<i class="fas ${cat.icon}" style="margin-right: 5px; font-size: 0.85em; opacity: 0.8;"></i> ${cat.name}`;
        link.addEventListener("click", (e) => {
            e.preventDefault();
            window.selectSubnavCategory(cat.id, cat.division);
        });
        container.appendChild(link);
    });
};

window.selectSubnavCategory = function(catId, division) {
    if (activeDivision !== division) {
        window.switchDivision(division);
    }
    activeCategory = catId;
    updatePillsUI();
    renderProducts();
    
    // Sync subnav links active states
    const subnavLinks = document.querySelectorAll(".subnav-link");
    subnavLinks.forEach(link => {
        if (link.getAttribute("data-cat-id") === activeCategory) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }
    });

    const catalog = document.getElementById("catalog");
    if (catalog) {
        catalog.scrollIntoView({ behavior: "smooth" });
    }
};

window.openAllCategoriesMenu = function() {
    const el = document.getElementById("categories");
    if (el) {
        el.scrollIntoView({ behavior: "smooth" });
    }
};

/* --- 7. CUSTOMER CARE SUPPORT CHATBOT --- */
window.toggleChatbot = function() {
    const windowEl = document.getElementById("chat-window");
    if (windowEl) {
        windowEl.classList.toggle("open");
    }
};

window.askChatbotQuestion = function(text) {
    const input = document.getElementById("chat-input-field");
    if (input) {
        input.value = text;
        window.sendChatMessage();
    }
};

window.sendChatMessage = function() {
    const input = document.getElementById("chat-input-field");
    const container = document.getElementById("chat-messages");
    if (!input || !container) return;
    
    const text = input.value.trim();
    if (text.length === 0) return;
    
    // Add user message to chat
    const userMsg = document.createElement("div");
    userMsg.className = "chat-message user";
    userMsg.innerHTML = `<p>${text}</p>`;
    container.appendChild(userMsg);
    
    input.value = "";
    container.scrollTop = container.scrollHeight;
    
    // Process response after 750ms
    setTimeout(() => {
        const botMsg = document.createElement("div");
        botMsg.className = "chat-message bot";
        
        const lower = text.toLowerCase();
        let reply = "";
        let matchedProds = [];
        
        // Scan for keyword product requests
        if (lower.includes("handle") || lower.includes("pull") || lower.includes("closer") || lower.includes("hinge") || lower.includes("hardware") || lower.includes("bracket")) {
            matchedProds = PRODUCTS_DB.filter(p => p.category === "building-hardware");
            reply = "Here are the Building Hardware products in our showroom catalog. Click a card to view details or add directly to inquiry:";
        } else if (lower.includes("pipe") || lower.includes("valve") || lower.includes("fitting") || lower.includes("pvc") || lower.includes("cpvc")) {
            matchedProds = PRODUCTS_DB.filter(p => p.category === "pipes");
            reply = "We offer industrial-grade PVC and CPVC pipes & fittings by Astral and Ashirvad. Check these matches:";
        } else if (lower.includes("solar") || lower.includes("panel") || lower.includes("renewable")) {
            matchedProds = PRODUCTS_DB.filter(p => p.category === "solar");
            reply = "CVR Enersol provides premium Solar Rooftops and services. See our solar catalog:";
        } else if (lower.includes("safe") || lower.includes("locker") || lower.includes("vault")) {
            matchedProds = PRODUCTS_DB.filter(p => p.category === "lockers" || p.category === "safety");
            reply = "We secure your valuables with digital lockers and electronic safes. Check these items:";
        } else if (lower.includes("camera") || lower.includes("cctv") || lower.includes("surveillance") || lower.includes("video")) {
            matchedProds = PRODUCTS_DB.filter(p => p.category === "cctv");
            reply = "Keep your site secure with our starlight starlight night-vision security cameras. See options:";
        } else if (lower.includes("wire") || lower.includes("cable") || lower.includes("switch") || lower.includes("switchgear") || lower.includes("mcb")) {
            matchedProds = PRODUCTS_DB.filter(p => p.category === "wires" || p.category === "switchgear");
            reply = "Explore our certified modular switches, switchgears, and copper electrical cables:";
        } else if (lower.includes("location") || lower.includes("where") || lower.includes("store") || lower.includes("address")) {
            reply = "Our corporate showroom is located in Secunderabad, Hyderabad, serving all Telangana regions. We can dispatch hardware products nationwide, while CVR installation services cover the Hyderabad metropolitan limits.";
        } else if (lower.includes("contact") || lower.includes("phone") || lower.includes("number") || lower.includes("call") || lower.includes("bablu") || lower.includes("sharma")) {
            reply = "You can contact proprietor Bablu Sharma directly at **+91 81216 11555** or email us at **contact@Dishatrading.com**. You can also send your cart inquiry directly to him via the WhatsApp checkout buttons!";
        } else if (lower.includes("discount") || lower.includes("b2b") || lower.includes("bulk") || lower.includes("wholesale") || lower.includes("contractor")) {
            reply = "Yes, we support bulk ordering! We offer a **10% wholesale discount** on quantities of 10+, and a **20% contractor discount** on quantities of 50+. Simply add items to your quote, claim B2B GSTIN input tax credits, and submit the inquiry list!";
        } else if (lower.includes("solar energy") || lower.includes("heat pump") || lower.includes("cvr enersol")) {
            reply = "CVR Enersol is our smart energy division. We handle solar panels, space/water heat pumps, smart grids, and EV chargers. Feel free to request details or check your pincode serviceability in our checklist tool!";
        } else {
            // General query -> search across all product names
            const matches = PRODUCTS_DB.filter(p => p.name.toLowerCase().includes(lower) || p.brand.toLowerCase().includes(lower));
            if (matches.length > 0) {
                matchedProds = matches;
                reply = "I found these matching products in our showroom catalog. Click to view or add to your cart inquiry:";
            } else {
                reply = "Thank you for writing. I represent DTC Customer Care. Feel free to ask about our building hardware catalog, GST invoice compatibility, bulk contractor discounts, or CVR solar setup services. You can also search for items like 'handle', 'safe', or 'solar'!";
            }
        }
        
        botMsg.innerHTML = `<p>${reply}</p>`;
        
        // Append clickable product cards inside the bot conversation
        if (matchedProds.length > 0) {
            const listContainer = document.createElement("div");
            listContainer.style.cssText = "display:flex; flex-direction:column; gap:0.6rem; width:100%; margin-top:0.5rem; max-height:220px; overflow-y:auto; padding-right:5px;";
            
            matchedProds.forEach(p => {
                const itemDiv = document.createElement("div");
                itemDiv.style.cssText = "display:flex; flex-direction:column; gap:0.4rem; padding:0.5rem; background:#f8fafc; border:1px solid var(--card-border); border-radius:var(--border-radius-sm);";
                
                itemDiv.innerHTML = `
                    <div style="display:flex; align-items:center; gap:0.5rem; cursor:pointer;" onclick="window.openProductModalById('${p.id}')">
                        <img src="${p.image}" alt="${p.name}" style="width:36px; height:36px; border-radius:4px; object-fit:cover;">
                        <div style="flex:1; overflow:hidden; display:flex; flex-direction:column; text-align:left;">
                            <strong style="font-size:0.75rem; color:var(--text-main); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; font-family:'Outfit';">${p.name}</strong>
                            <span style="font-size:0.7rem; color:var(--accent-teal); font-weight:700;">₹${p.price.toLocaleString()}</span>
                        </div>
                        <i class="fas fa-chevron-right" style="font-size:0.75rem; color:var(--text-muted);"></i>
                    </div>
                    <button type="button" style="width:100%; padding:0.35rem; font-size:0.7rem; border:none; border-radius:4px; background:var(--accent-teal); color:#fff; font-weight:700; cursor:pointer; display:flex; align-items:center; justify-content:center; gap:0.25rem;" onclick="window.addChatbotItemToCart('${p.id}')">
                        <i class="fas fa-cart-plus"></i>
                        <span>Add to Inquiry</span>
                    </button>
                `;
                listContainer.appendChild(itemDiv);
            });
            botMsg.appendChild(listContainer);
        }
        
        container.appendChild(botMsg);
        container.scrollTop = container.scrollHeight;
    }, 750);
};

/* --- 8. SIMULATED SKELETON LOADERS --- */
window.triggerCatalogLoad = function() {
    productsGrid.innerHTML = "";
    for (let i = 0; i < 6; i++) {
        const skel = document.createElement("div");
        skel.className = "skeleton-card";
        skel.innerHTML = `
            <div class="skeleton-img"></div>
            <div class="skeleton-line" style="width: 80%; margin-top: 0.5rem;"></div>
            <div class="skeleton-line" style="width: 50%; margin-top: 0.25rem;"></div>
            <div class="skeleton-line" style="width: 30%; height: 20px; margin-top: 0.75rem;"></div>
        `;
        productsGrid.appendChild(skel);
    }
    
    // Defer rendering actual products for 450ms for realistic API transition
    setTimeout(() => {
        renderProducts();
    }, 450);
};
