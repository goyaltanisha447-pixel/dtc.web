// DTC Marketplace — Complete Category & Service Structure

export const PRODUCT_CATEGORIES = [
  {
    id: 'building-materials', name: 'Building Materials', emoji: '🏗️',
    color: '#f59e0b', bg: '#fffbeb',
    subcategories: ['Cement','Concrete & Ready Mix','Sand & Aggregates','Bricks & Blocks','Boards & Panels','Waterproofing Materials','Adhesives & Sealants','Insulation Materials']
  },
  {
    id: 'steel-metal', name: 'Steel & Metal Products', emoji: '🔩',
    color: '#64748b', bg: '#f8fafc',
    subcategories: ['TMT Bars','Structural Steel','Steel Sheets','Pipes & Tubes','Wire Products']
  },
  {
    id: 'hand-tools', name: 'Hand Tools', emoji: '🔨',
    color: '#dc2626', bg: '#fef2f2',
    subcategories: ['Screwdrivers','Wrenches','Pliers','Hammers','Measuring Tools','Hand Saws','Chisels','Tool Kits','Clamps']
  },
  {
    id: 'power-tools', name: 'Power Tools', emoji: '⚡',
    color: '#7c3aed', bg: '#f5f3ff',
    subcategories: ['Drill Machines','Angle Grinders','Rotary Hammers','Circular Saws','Sanders','Routers','Air Compressors','Tool Accessories']
  },
  {
    id: 'welding-soldering', name: 'Welding & Soldering', emoji: '🔥',
    color: '#ea580c', bg: '#fff7ed',
    subcategories: ['Welding Machines','Welding Accessories','Gas Welding','Soldering Equipment']
  },
  {
    id: 'electrical-supplies', name: 'Electrical Supplies', emoji: '💡',
    color: '#ca8a04', bg: '#fefce8',
    subcategories: ['Wires & Cables','Switches & Sockets','Circuit Protection','Conduits','Extension Boards','Stabilizers','Doorbells & Intercom']
  },
  {
    id: 'lighting', name: 'Lighting', emoji: '🔦',
    color: '#f59e0b', bg: '#fffbeb',
    subcategories: ['Indoor Lighting','Outdoor Lighting','Decorative Lights','Emergency Lights','Fans']
  },
  {
    id: 'plumbing-sanitary', name: 'Plumbing & Sanitary', emoji: '🚿',
    color: '#0891b2', bg: '#ecfeff',
    subcategories: ['Pipes & Fittings','Taps & Faucets','Bathroom Fittings','Sanitaryware','Pumps','Valves','Drainage']
  },
  {
    id: 'water-storage', name: 'Water Storage & Treatment', emoji: '💧',
    color: '#2563eb', bg: '#eff6ff',
    subcategories: ['Water Tanks','Water Purifiers','Water Softeners','Rainwater Harvesting']
  },
  {
    id: 'paints-finishes', name: 'Paints & Finishes', emoji: '🎨',
    color: '#db2777', bg: '#fdf2f8',
    subcategories: ['Wall Paints','Wood Paints','Primers','Distempers','Polish','Painting Tools','Wallpapers']
  },
  {
    id: 'hardware-fasteners', name: 'Hardware & Fasteners', emoji: '🪛',
    color: '#92400e', bg: '#fef3c7',
    subcategories: ['Door Hardware','Furniture Hardware','Nails','Screws','Bolts','Chains','Gate Hardware']
  },
  {
    id: 'locks-security', name: 'Locks & Security', emoji: '🔒',
    color: '#1e3a8a', bg: '#eff6ff',
    subcategories: ['Door Locks','Smart Locks','Security Safes','CCTV Equipment']
  },
  {
    id: 'doors-windows', name: 'Doors, Windows & Interiors', emoji: '🚪',
    color: '#15803d', bg: '#f0fdf4',
    subcategories: ['Doors','Windows','Modular Kitchen','False Ceiling','Glass','Wall Panels']
  },
  {
    id: 'flooring-tiles', name: 'Flooring & Tiles', emoji: '🪟',
    color: '#9333ea', bg: '#faf5ff',
    subcategories: ['Tiles','Marble','Granite','Wooden Flooring','Tile Accessories']
  },
  {
    id: 'roofing-structural', name: 'Roofing & Structural', emoji: '🏠',
    color: '#7c3aed', bg: '#f5f3ff',
    subcategories: ['Roofing Sheets','Trusses','Skylights','Gutters','Steel Fabrication']
  },
  {
    id: 'ladders-scaffolding', name: 'Ladders & Scaffolding', emoji: '🪜',
    color: '#b45309', bg: '#fffbeb',
    subcategories: ['Ladders','Scaffolding','Platforms']
  },
  {
    id: 'safety-equipment', name: 'Safety Equipment', emoji: '🦺',
    color: '#dc2626', bg: '#fef2f2',
    subcategories: ['Helmets','Shoes','Gloves','Harness','Masks']
  },
  {
    id: 'fire-safety', name: 'Fire Safety', emoji: '🧯',
    color: '#ef4444', bg: '#fff1f2',
    subcategories: ['Fire Extinguishers','Smoke Detectors','Sprinklers','Fire Signage']
  },
  {
    id: 'garden-outdoor', name: 'Garden & Outdoor', emoji: '🌿',
    color: '#16a34a', bg: '#f0fdf4',
    subcategories: ['Garden Tools','Outdoor Lights','Gates','Pergolas','Irrigation']
  },
  {
    id: 'measuring-equipment', name: 'Measuring Equipment', emoji: '📏',
    color: '#0284c7', bg: '#f0f9ff',
    subcategories: ['Multimeters','Laser Levels','Moisture Meters','Measuring Tapes']
  },
  {
    id: 'storage-organization', name: 'Storage & Organization', emoji: '📦',
    color: '#92400e', bg: '#fef3c7',
    subcategories: ['Tool Cabinets','Industrial Shelving','Storage Bins','Pegboards']
  },
  {
    id: 'generators-power', name: 'Generators & Power Backup', emoji: '🔋',
    color: '#1d4ed8', bg: '#eff6ff',
    subcategories: ['Generators','UPS','Batteries']
  },
  {
    id: 'solar-energy', name: 'Solar & Renewable Energy', emoji: '☀️',
    color: '#d97706', bg: '#fffbeb',
    subcategories: ['Solar Panels','Solar Inverters','Solar Water Heaters']
  },
  {
    id: 'hvac', name: 'HVAC', emoji: '❄️',
    color: '#0891b2', bg: '#ecfeff',
    subcategories: ['Air Conditioners','Ventilation','Air Coolers','HVAC Accessories']
  },
  {
    id: 'industrial-cleaning', name: 'Industrial Cleaning', emoji: '🧹',
    color: '#0f766e', bg: '#f0fdfa',
    subcategories: ['Pressure Washers','Vacuum Systems','Floor Machines','Cleaning Chemicals']
  },
  {
    id: 'packaging-handling', name: 'Packaging & Material Handling', emoji: '🚛',
    color: '#374151', bg: '#f9fafb',
    subcategories: ['Trolleys','Hoists','Packaging Materials','Pallets']
  },
  {
    id: 'signage', name: 'Signage', emoji: '🪧',
    color: '#7c3aed', bg: '#f5f3ff',
    subcategories: ['Safety Signage','Industrial Labels','Name Boards']
  },
  {
    id: 'abrasives', name: 'Abrasives', emoji: '🔵',
    color: '#1e40af', bg: '#eff6ff',
    subcategories: ['Grinding Discs','Sandpaper','Polishing Compounds']
  },
  {
    id: 'bearings-transmission', name: 'Bearings & Power Transmission', emoji: '⚙️',
    color: '#475569', bg: '#f8fafc',
    subcategories: ['Bearings','Belts','Chains','Pulleys']
  },
];

export const HOME_APPLIANCES = [
  'Air Conditioners','Refrigerators','Washing Machines','Televisions',
  'Air Coolers','Fans','Water Heaters','Vacuum Cleaners',
  'Water Purifiers','Air Purifiers','Irons','Sewing Machines',
  'Room Heaters','Inverters','Stabilizers'
];

export const KITCHEN_CATEGORIES = [
  {
    group: 'Large Appliances',
    items: ['Microwave','OTG','Dishwasher','Chimney','Gas Stove','Induction Cooktop','Built-in Oven']
  },
  {
    group: 'Cooking Appliances',
    items: ['Mixer Grinder','Juicer','Wet Grinder','Food Processor','Blender','Hand Blender','Stand Mixer']
  },
  {
    group: 'Beverage Appliances',
    items: ['Coffee Maker','Electric Kettle','Tea Maker','Water Dispenser','Juicer']
  },
  {
    group: 'Cookware',
    items: ['Pressure Cooker','Frying Pan','Tawa','Kadai','Saucepan','Dutch Oven']
  },
  {
    group: 'Bakeware',
    items: ['Cake Mould','Baking Tray','Muffin Pan']
  },
  {
    group: 'Kitchen Tools',
    items: ['Knives','Choppers','Measuring Cups','Spatulas','Tongs','Bottle Openers']
  },
  {
    group: 'Kitchen Storage',
    items: ['Containers','Lunch Boxes','Water Bottles','Spice Racks']
  },
  {
    group: 'Dining',
    items: ['Dinner Sets','Plates','Bowls','Glasses','Cutlery']
  },
  {
    group: 'Cleaning',
    items: ['Dish Racks','Scrubbers','Sink Organizers']
  }
];

export const ELECTRICAL_AUTOMATION = [
  {
    group: 'Electrical Services',
    emoji: '⚡',
    items: ['House Wiring','Commercial Wiring','Industrial Wiring','Electrical Installation','Electrical Repair','Maintenance','Switchboard Installation','DB Installation','Earthing','Lighting Installation']
  },
  {
    group: 'Automation',
    emoji: '🤖',
    items: ['Home Automation','Office Automation','Industrial Automation','PLC','HMI','SCADA','Motor Control','Smart Energy']
  },
  {
    group: 'CCTV',
    emoji: '📷',
    items: ['CCTV Installation','IP Camera','Wireless CCTV','DVR','NVR','CCTV AMC']
  },
  {
    group: 'Smart Home',
    emoji: '🏠',
    items: ['Smart Lighting','Smart Locks','Video Door Phones','Smart Switches','Smart Plugs','Alexa Setup','Google Home Setup']
  },
  {
    group: 'Networking',
    emoji: '📶',
    items: ['LAN','Wi-Fi Installation','Fiber Cabling','Network Rack','Troubleshooting']
  }
];

export const SERVICE_CATEGORIES = [
  {
    id: 'construction',
    group: 'Construction Services',
    emoji: '🏗️',
    color: '#f59e0b',
    items: ['House Construction','Commercial Construction','Renovation','Civil Contractor','Mason','Structural Engineer']
  },
  {
    id: 'interior',
    group: 'Interior Services',
    emoji: '🛋️',
    color: '#8b5cf6',
    items: ['Interior Designer','Modular Kitchen','False Ceiling','Wardrobe Installation','Glass Work','Aluminium Work','Wallpaper Installation']
  },
  {
    id: 'home-repair',
    group: 'Home Repair Services',
    emoji: '🔧',
    color: '#3b82f6',
    items: ['Electrician','Plumber','Carpenter','Painter','Welder','Tile Installer','Flooring Expert','Waterproofing']
  },
  {
    id: 'appliance',
    group: 'Appliance Services',
    emoji: '🔌',
    color: '#10b981',
    items: ['AC Installation','AC Repair','Refrigerator Repair','Washing Machine Repair','TV Repair','Microwave Repair','Water Purifier Service','Chimney Service']
  },
  {
    id: 'smart-home',
    group: 'Smart Home Services',
    emoji: '💡',
    color: '#f59e0b',
    items: ['CCTV Installation','Home Automation','Smart Door Lock Installation','Solar Panel Installation','EV Charger Installation']
  },
  {
    id: 'cleaning',
    group: 'Cleaning & Maintenance',
    emoji: '🧹',
    color: '#06b6d4',
    items: ['Deep Cleaning','Pest Control','Tank Cleaning','Electrical AMC','Plumbing AMC','Building Maintenance']
  }
];

export const TOP_BRANDS = [
  { name: 'Havells', category: 'Electrical' },
  { name: 'Asian Paints', category: 'Paints' },
  { name: 'Astral', category: 'Plumbing' },
  { name: 'Philips', category: 'Lighting' },
  { name: 'Crabtree', category: 'Switches' },
  { name: 'Godrej', category: 'Security' },
  { name: 'Jaquar', category: 'Sanitary' },
  { name: 'Pidilite', category: 'Adhesives' },
  { name: 'UltraTech', category: 'Cement' },
  { name: 'TATA Steel', category: 'Steel' },
  { name: 'Bosch', category: 'Tools' },
  { name: 'Stanley', category: 'Tools' },
  { name: 'Luminous', category: 'Inverters' },
  { name: 'V-Guard', category: 'Electrical' },
  { name: 'Finolex', category: 'Cables' },
  { name: 'Greenply', category: 'Plywood' },
];

export const POPULAR_SERVICES = [
  { id: 'electrician', name: 'Electrician', emoji: '⚡', price: '₹299', desc: 'Wiring, switches, fuse repair', color: '#f59e0b' },
  { id: 'plumber', name: 'Plumber', emoji: '🚿', price: '₹349', desc: 'Leakage, pipe fitting, drainage', color: '#3b82f6' },
  { id: 'carpenter', name: 'Carpenter', emoji: '🪚', price: '₹399', desc: 'Furniture repair & installation', color: '#92400e' },
  { id: 'painter', name: 'Painter', emoji: '🎨', price: '₹499', desc: 'Interior & exterior painting', color: '#8b5cf6' },
  { id: 'ac-repair', name: 'AC Repair', emoji: '❄️', price: '₹449', desc: 'Service, gas refill, installation', color: '#06b6d4' },
  { id: 'cctv', name: 'CCTV Install', emoji: '📷', price: '₹799', desc: 'Camera setup & configuration', color: '#64748b' },
  { id: 'solar', name: 'Solar Install', emoji: '☀️', price: 'Quote', desc: 'Rooftop solar grid setup', color: '#d97706' },
  { id: 'cleaning', name: 'Deep Cleaning', emoji: '🧹', price: '₹999', desc: 'Full home deep cleaning', color: '#10b981' },
];

export const BULK_TARGETS = [
  { emoji: '🏗️', label: 'Construction Companies' },
  { emoji: '🏢', label: 'Builders & Developers' },
  { emoji: '👷', label: 'Contractors' },
  { emoji: '✏️', label: 'Architects' },
  { emoji: '🛋️', label: 'Interior Designers' },
  { emoji: '🏛️', label: 'Government Projects' },
  { emoji: '🏨', label: 'Hotels & Hospitality' },
  { emoji: '🏫', label: 'Schools & Colleges' },
  { emoji: '🏥', label: 'Hospitals' },
  { emoji: '🏭', label: 'Factories & Industries' },
];
