/**
 * AdivasiKala Frontend Application Logic (PS-02)
 * Full-featured tribal marketplace client with dual-mode (API + Netlify static offline fallback)
 */

const API_BASE = "";

// Initial Seed Data for Netlify & Offline Execution
const SEED_ARTISANS = [
  {
    id: "ART-001",
    name: "Mangal Singh Jhankar",
    name_hindi: "मंगल सिंह झनकार",
    village: "Kondagaon Shilpgram",
    district: "Kondagaon (Bastar)",
    craft_specialty: "Dhokra Bell Metal Casting",
    experience_years: 28,
    phone: "+91 94252 87102",
    upi_id: "mangal.bastar@sbi",
    bank_account: "SBIN0004128",
    wallet_balance: 14250.0,
    credit_score: 785,
    story: "Master craftsman belonging to the Ghadwa tribal community. Practicing the 4,000-year-old lost-wax hollow casting technique passed down through 5 generations.",
    photo_url: "https://images.unsplash.com/photo-1506863530036-1efeddceb993?w=500&auto=format&fit=crop&q=60",
    badge: "National Merit Awardee 2018"
  },
  {
    id: "ART-002",
    name: "Sunita Bai Netam",
    name_hindi: "सुनीता बाई नेताम",
    village: "Chilphi Ghati",
    district: "Kawardha (Kabirdham)",
    craft_specialty: "Terracotta & Ritual Clay Art",
    experience_years: 19,
    phone: "+91 98263 11490",
    upi_id: "sunita.netam@pnb",
    bank_account: "PUNB0182900",
    wallet_balance: 8900.0,
    credit_score: 740,
    story: "Traditional clay artisan specializing in votive elephants, earthen horse lamps, and natural herbal dye coated pottery reflecting Baiga and Gond tribal mythologies.",
    photo_url: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&auto=format&fit=crop&q=60",
    badge: "State Shilp Guru Nominee"
  },
  {
    id: "ART-003",
    name: "Ramsingh Ghadwa",
    name_hindi: "रामसिंह घड़वा",
    village: "Nagarnar",
    district: "Bastar",
    craft_specialty: "Loha Shilp (Bastar Wrought Iron)",
    experience_years: 24,
    phone: "+91 91310 94821",
    upi_id: "ramsingh.iron@axis",
    bank_account: "UTIB0001928",
    wallet_balance: 19800.0,
    credit_score: 790,
    story: "Pioneering wrought iron artisan shaping discarded railway scrap and iron ore through charcoal hearth hammering into intricate tribal musicians and wildlife silhouettes.",
    photo_url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=60",
    badge: "TRIFED Master Artisan"
  },
  {
    id: "ART-004",
    name: "Kalyani Kerketta",
    name_hindi: "कल्याणी केरकेट्टा",
    village: "Mainpat Tibetan & Tribal Cluster",
    district: "Surguja",
    craft_specialty: "Bamboo Craft & Tribal Weaving",
    experience_years: 14,
    phone: "+91 97554 33281",
    upi_id: "kalyani.surguja@cgb",
    bank_account: "CRGB0008123",
    wallet_balance: 11300.0,
    credit_score: 725,
    story: "Oraon tribal artisan turning wild bamboo harvested sustainably from northern Surguja forests into high-strength geometric lampshades, fruit baskets, and tribal partition screens.",
    photo_url: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&auto=format&fit=crop&q=60",
    badge: "Surguja Gramin SHG Head"
  }
];

const SEED_PRODUCTS = [
  {
    id: "PRD-001",
    artisan_id: "ART-001",
    artisan_name: "Mangal Singh Jhankar",
    artisan_village: "Kondagaon Shilpgram",
    artisan_district: "Kondagaon (Bastar)",
    artisan_photo: "https://images.unsplash.com/photo-1506863530036-1efeddceb993?w=500&auto=format&fit=crop&q=60",
    artisan_badge: "National Merit Awardee 2018",
    title: "Bastar Dhokra Sacred Nandi Bull (Lost-Wax Bronze)",
    title_hindi: "बस्तर ढोकरा पवित्र नंदी बैल (कांस्य धातु)",
    category: "Bell Metal",
    craft_type: "Dhokra",
    description: "Handcrafted sacred Nandi bull created with authentic lost-wax brass and bronze hollow casting. Features traditional geometric spiral wirework distinctive to Bastar's Ghadwa community.",
    material: "Bronze, Brass Alloy, Beeswax, Clay Core",
    dimensions: "22 x 12 x 18 cm",
    weight_kg: 2.4,
    making_days: 5,
    raw_material_cost: 1200.0,
    artisan_labor_cost: 4200.0,
    artisan_markup: 1890.0,
    platform_fee: 291.6,
    logistics_fee: 252.0,
    village_fund: 182.25,
    final_price: 8015.0,
    gi_tagged: true,
    gi_cert_no: "GI-CG-DHOKRA-0192",
    stock: 4,
    image_url: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600&auto=format&fit=crop&q=80",
    model_3d_type: "dhokra_bull"
  },
  {
    id: "PRD-002",
    artisan_id: "ART-003",
    artisan_name: "Ramsingh Ghadwa",
    artisan_village: "Nagarnar",
    artisan_district: "Bastar",
    artisan_photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=60",
    artisan_badge: "TRIFED Master Artisan",
    title: "Bastar Wrought Iron Tribal Musician Figurine (Mandar Drummer)",
    title_hindi: "बस्तर लौह शिल्प मांदर वादक आदिवासी मूर्ति",
    category: "Wrought Iron",
    craft_type: "Loha Shilp",
    description: "Striking minimalist sculpture forged from recycled scrap iron in traditional charcoal furnaces. Depicts an energetic Maria tribal dancer playing the traditional Mandar earthen drum.",
    material: "Wrought Iron, Natural Charcoal Polish",
    dimensions: "30 x 10 x 8 cm",
    weight_kg: 1.1,
    making_days: 3,
    raw_material_cost: 450.0,
    artisan_labor_cost: 2520.0,
    artisan_markup: 756.0,
    platform_fee: 149.0,
    logistics_fee: 180.5,
    village_fund: 93.1,
    final_price: 4148.0,
    gi_tagged: true,
    gi_cert_no: "GI-CG-LOHA-0841",
    stock: 7,
    image_url: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=600&auto=format&fit=crop&q=80",
    model_3d_type: "iron_musician"
  },
  {
    id: "PRD-003",
    artisan_id: "ART-002",
    artisan_name: "Sunita Bai Netam",
    artisan_village: "Chilphi Ghati",
    artisan_district: "Kawardha (Kabirdham)",
    artisan_photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&auto=format&fit=crop&q=60",
    artisan_badge: "State Shilp Guru Nominee",
    title: "Terracotta Votive Elephant Oil Lamp (Diya Stambh)",
    title_hindi: "टेराकोटा अनुष्ठानिक हाथी पंचमुखी दीप स्तंभ",
    category: "Terracotta",
    craft_type: "Terracotta",
    description: "Hand-pinched and wheel-spun red terracotta lamp with intricate perforated jali work and five oil wicks supported by the auspicious tribal elephant totem. Smoke-kiln baked.",
    material: "Natural Bastar Red Clay, River Silt, Herbal Ochre",
    dimensions: "28 x 18 x 18 cm",
    weight_kg: 1.8,
    making_days: 4,
    raw_material_cost: 300.0,
    artisan_labor_cost: 3360.0,
    artisan_markup: 672.0,
    platform_fee: 173.2,
    logistics_fee: 219.0,
    village_fund: 108.3,
    final_price: 4832.0,
    gi_tagged: true,
    gi_cert_no: "GI-CG-CLAY-0419",
    stock: 5,
    image_url: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=600&auto=format&fit=crop&q=80",
    model_3d_type: "clay_lamp"
  },
  {
    id: "PRD-004",
    artisan_id: "ART-004",
    artisan_name: "Kalyani Kerketta",
    artisan_village: "Mainpat Tibetan & Tribal Cluster",
    artisan_district: "Surguja",
    artisan_photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&auto=format&fit=crop&q=60",
    artisan_badge: "Surguja Gramin SHG Head",
    title: "Mainpat Handwoven Bamboo Geometric Hanging Pendant Lamp",
    title_hindi: "मैनपाट हस्तनिर्मित बांस ज्यामितीय पेंडेंट लैंप",
    category: "Bamboo Craft",
    craft_type: "Bamboo",
    description: "Modern aesthetic ceiling hanging lamp shade woven with paper-thin splints of seasoned wild bamboo from Surguja. Features dual-tone interwoven chevron lattice.",
    material: "Treated Wild Green Bamboo, Vegetable Dye",
    dimensions: "35 x 35 x 30 cm",
    weight_kg: 0.6,
    making_days: 2,
    raw_material_cost: 250.0,
    artisan_labor_cost: 1680.0,
    artisan_markup: 420.0,
    platform_fee: 94.0,
    logistics_fee: 153.0,
    village_fund: 58.7,
    final_price: 2655.0,
    gi_tagged: true,
    gi_cert_no: "GI-CG-BAMBOO-1102",
    stock: 8,
    image_url: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=600&auto=format&fit=crop&q=80",
    model_3d_type: "bamboo_lamp"
  },
  {
    id: "PRD-005",
    artisan_id: "ART-001",
    artisan_name: "Mangal Singh Jhankar",
    artisan_village: "Kondagaon Shilpgram",
    artisan_district: "Kondagaon (Bastar)",
    artisan_photo: "https://images.unsplash.com/photo-1506863530036-1efeddceb993?w=500&auto=format&fit=crop&q=60",
    artisan_badge: "National Merit Awardee 2018",
    title: "Dhokra Tribal Dancing Maria Pair with Horned Headgear",
    title_hindi: "ढोकरा आदिवासी गौर मारिया नृत्य युगल",
    category: "Bell Metal",
    craft_type: "Dhokra",
    description: "Magnificent twin lost-wax cast brass figurines showcasing the famous Bison Horn Maria tribe celebrating spring harvest festival with flute and curved horn crowns.",
    material: "Brass Alloy, Honeycomb Wax, River Clay",
    dimensions: "26 x 14 x 10 cm",
    weight_kg: 1.9,
    making_days: 6,
    raw_material_cost: 950.0,
    artisan_labor_cost: 5040.0,
    artisan_markup: 2268.0,
    platform_fee: 330.3,
    logistics_fee: 224.5,
    village_fund: 206.4,
    final_price: 9019.0,
    gi_tagged: true,
    gi_cert_no: "GI-CG-DHOKRA-0195",
    stock: 3,
    image_url: "https://images.unsplash.com/photo-1544717302-de2939b7ef71?w=600&auto=format&fit=crop&q=80",
    model_3d_type: "dhokra_bull"
  }
];

const SEED_ORDERS = [
  {
    id: "ORD-2026-8801",
    product_id: "PRD-001",
    product_title: "Bastar Dhokra Sacred Nandi Bull (Lost-Wax Bronze)",
    product_image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600&auto=format&fit=crop&q=80",
    craft_type: "Dhokra",
    artisan_name: "Mangal Singh Jhankar",
    artisan_village: "Kondagaon Shilpgram",
    buyer_name: "Vikramaditya Roy",
    buyer_email: "vikram.roy@artheritage.in",
    buyer_phone: "+91 98101 22910",
    shipping_address: "Flat 402, Lotus Towers, Indiranagar, Bengaluru, Karnataka - 560038",
    total_amount: 8015.0,
    escrow_status: "ADVANCE_RELEASED",
    order_status: "IN_TRANSIT_POSTAL",
    waybill_number: "IP-CG-88291048-IN",
    certificate_id: "CERT-CG-8801",
    tracking_history: [
      { time: "2026-08-18 10:30", status: "Order Placed & Escrow Secured", location: "Online" },
      { time: "2026-08-18 16:00", status: "25% Raw Material Advance Released to Artisan", location: "Kondagaon Shilpgram" },
      { time: "2026-08-19 11:15", status: "Quality Inspected & Dispatched from Gram Panchayat Hub", location: "Kondagaon Post Office" },
      { time: "2026-08-19 19:40", status: "Processed at Nodal Dak Ghar Niryat Kendra", location: "Raipur Sorting Hub" }
    ]
  }
];

const SEED_CERTIFICATES = {
  "CERT-CG-8801": {
    id: "CERT-CG-8801",
    product_title: "Bastar Dhokra Sacred Nandi Bull",
    craft_type: "Dhokra Bell Metal Casting",
    artisan_name: "Mangal Singh Jhankar",
    village: "Kondagaon Shilpgram",
    district: "Kondagaon (Bastar)",
    badge: "National Merit Awardee 2018",
    gi_tag_number: "GI-CG-DHOKRA-0192",
    material: "Authentic Lost-Wax Bronze & River Clay Core",
    blockchain_hash: "0x7b2f91a8c3e449281bfd23719a0e671c89f2a013",
    issued_date: "2026-08-18",
    verified_by: "Department of Village Industries (Govt of CG) & TRIFED"
  }
};

// Global State
const state = {
  currentTab: "marketplace",
  currentLang: "en",
  products: JSON.parse(localStorage.getItem("adivasikala_products")) || SEED_PRODUCTS,
  artisans: JSON.parse(localStorage.getItem("adivasikala_artisans")) || SEED_ARTISANS,
  orders: JSON.parse(localStorage.getItem("adivasikala_orders")) || SEED_ORDERS,
  certificates: JSON.parse(localStorage.getItem("adivasikala_certificates")) || SEED_CERTIFICATES,
  analytics: null,
  activeFilter: "All",
  activeProductModal: null,
  cart: [],
  isRecording: false,
  voiceRecognition: null,
  active3DModel: "dhokra_bull"
};

// UI Translations
const i18n = {
  en: {
    appTitle: "AdivasiKala",
    appSubtitle: "Direct-to-Consumer Tribal Marketplace of Chhattisgarh",
    navMarketplace: "Buyer Store",
    navArtisan: "Artisan Voice Portal",
    navLogistics: "Logistics Hub (India Post)",
    navAdmin: "State & TRIFED Analytics",
    navVerifier: "Verify Authenticity",
    heroTitle: "Empowering Chhattisgarh's Tribal Masters",
    heroSubtitle: "Direct from the forest heartlands of Bastar, Surguja & Kondagaon to your home. Zero middleman cuts. 85%+ earnings guaranteed to the artisan.",
    artisanBadge: "GI Certified Authentic",
    fairPriceTag: "Fair-Trade Guaranteed"
  },
  hi: {
    appTitle: "आदिवासी कला",
    appSubtitle: "छत्तीसगढ़ के आदिवासी कारीगरों का सीधा डिजिटल बाज़ार",
    navMarketplace: "खरीदार बाज़ार",
    navArtisan: "कारीगर आवाज़ पोर्टल",
    navLogistics: "डाक लॉजिस्टिक्स हब",
    navAdmin: "राज्य एवं ट्राइफेड एनालिटिक्स",
    navVerifier: "प्रमाणिकता सत्यापन",
    heroTitle: "छत्तीसगढ़ के आदिवासी शिल्पकारों का सशक्तिकरण",
    heroSubtitle: "बस्तर, सरगुजा और कोण्डागांव के जंगलों से सीधा आपके घर तक। बिचौलियों का अंत। 85%+ राशि सीधे कारीगर के खाते में।",
    artisanBadge: "जीआई प्रमाणित",
    fairPriceTag: "उचित मूल्य गारंटी"
  },
  cg: {
    appTitle: "आदिवासी कला (छत्तीसगढ़ी)",
    appSubtitle: "हमार छत्तीसगढ़ के कारीगर मन के सिधवा डिजिटल बजार",
    navMarketplace: "खरीदार बजार",
    navArtisan: "कारीगर बोली पोर्टल",
    navLogistics: "डाकघर लदान केंद्र",
    navAdmin: "सासन एवं ट्राइफेड लेखा-जोखा",
    navVerifier: "परमानिकता जांच",
    heroTitle: "हमार बस्तर-सरगुजा के कारीगर मन ला सीधा लाभ",
    heroSubtitle: "बिचौलिया मन के झंझट खतम। 85% से जियादा कमाई सिधे कारीगर भाई-बहिनी मन के हाथ म।",
    artisanBadge: "सच्चा हस्तशिल्प",
    fairPriceTag: "उचित दाम पक्का"
  }
};

// Initialize Application
document.addEventListener("DOMContentLoaded", () => {
  initLanguage();
  initNavigation();
  initVoiceRecognition();
  loadProducts();
  loadArtisans();
  loadOrders();
  loadAnalytics();
  initFairPriceSliders();
  setup3DCanvas();
});

function initLanguage() {
  const langSelect = document.getElementById("language-selector");
  if (langSelect) {
    langSelect.addEventListener("change", (e) => {
      state.currentLang = e.target.value;
      updateUIText();
      renderProducts();
    });
  }
}

function updateUIText() {
  const dict = i18n[state.currentLang] || i18n.en;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });
}

function initNavigation() {
  const navBtns = document.querySelectorAll(".nav-tab-btn");
  navBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-tab");
      switchTab(target);
    });
  });
}

function switchTab(tabName) {
  state.currentTab = tabName;
  document.querySelectorAll(".tab-content").forEach(section => {
    section.classList.add("hidden");
  });
  
  const targetSection = document.getElementById(`tab-${tabName}`);
  if (targetSection) {
    targetSection.classList.remove("hidden");
  }

  document.querySelectorAll(".nav-tab-btn").forEach(btn => {
    if (btn.getAttribute("data-tab") === tabName) {
      btn.classList.add("bg-amber-800", "text-white", "shadow-sm");
      btn.classList.remove("text-stone-700", "hover:bg-stone-200");
    } else {
      btn.classList.remove("bg-amber-800", "text-white", "shadow-sm");
      btn.classList.add("text-stone-700", "hover:bg-stone-200");
    }
  });

  if (tabName === "logistics") loadOrders();
  if (tabName === "admin") loadAnalytics();
}

// ---------------- PRODUCTS & BUYER MARKETPLACE ----------------

async function loadProducts() {
  try {
    const res = await fetch(`${API_BASE}/api/products`);
    if (res.ok) {
      state.products = await res.json();
    }
  } catch (err) {
    console.log("Using client-side products store for Netlify/static hosting.");
  }
  renderProducts();
}

function setFilter(filter) {
  state.activeFilter = filter;
  document.querySelectorAll(".filter-chip").forEach(chip => {
    if (chip.getAttribute("data-filter") === filter) {
      chip.classList.add("bg-amber-700", "text-white");
      chip.classList.remove("bg-white", "text-stone-700");
    } else {
      chip.classList.remove("bg-amber-700", "text-white");
      chip.classList.add("bg-white", "text-stone-700");
    }
  });
  renderProducts();
}

function renderProducts() {
  const container = document.getElementById("products-grid");
  if (!container) return;

  const filtered = state.products.filter(p => {
    if (state.activeFilter === "All") return true;
    return p.category === state.activeFilter || p.craft_type === state.activeFilter;
  });

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="col-span-full py-12 text-center text-stone-500">
        <i data-lucide="package-open" class="w-12 h-12 mx-auto text-stone-400 mb-2"></i>
        <p>No handicrafts found in this category.</p>
      </div>
    `;
    lucide.createIcons();
    return;
  }

  container.innerHTML = filtered.map(p => {
    const isHi = state.currentLang !== "en";
    const title = (isHi && p.title_hindi) ? p.title_hindi : p.title;
    const artisanShare = Math.round(((p.raw_material_cost || 0) + (p.artisan_labor_cost || 0) + (p.artisan_markup || 0)) / (p.final_price || 1) * 100) || 86;

    return `
      <div class="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col group">
        <div class="relative overflow-hidden aspect-[4/3] bg-stone-100">
          <img src="${p.image_url}" alt="${p.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300">
          <div class="absolute top-3 left-3 bg-amber-900/90 backdrop-blur-sm text-amber-100 text-xs px-2.5 py-1 rounded-full font-medium flex items-center gap-1 shadow">
            <i data-lucide="shield-check" class="w-3.5 h-3.5 text-amber-400"></i> ${p.gi_cert_no || 'GI Certified'}
          </div>
          <button onclick="open3DModal('${p.model_3d_type}', '${p.title.replace(/'/g, "\\'")}', ${p.final_price})" 
                  class="absolute bottom-3 right-3 bg-stone-900/85 hover:bg-stone-900 text-white text-xs px-3 py-1.5 rounded-lg flex items-center gap-1.5 backdrop-blur-md shadow-lg transition-all">
            <i data-lucide="box" class="w-4 h-4 text-amber-400"></i> 3D Inspect
          </button>
        </div>

        <div class="p-5 flex-1 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between text-xs text-stone-500 mb-1.5">
              <span class="font-medium text-amber-800 bg-amber-50 px-2 py-0.5 rounded">${p.craft_type}</span>
              <span class="flex items-center gap-1"><i data-lucide="map-pin" class="w-3 h-3 text-stone-400"></i> ${p.artisan_village}</span>
            </div>

            <h3 class="font-semibold text-stone-900 text-base line-clamp-2 mb-2 leading-snug">${title}</h3>
            
            <div class="flex items-center gap-2 mb-3">
              <img src="${p.artisan_photo}" alt="${p.artisan_name}" class="w-6 h-6 rounded-full object-cover border border-amber-300">
              <span class="text-xs text-stone-600 font-medium">Crafted by ${p.artisan_name}</span>
            </div>
          </div>

          <div class="pt-3 border-t border-stone-100">
            <div class="flex items-baseline justify-between mb-2">
              <div>
                <span class="text-2xl font-bold text-stone-900">₹${p.final_price.toLocaleString()}</span>
                <span class="text-xs text-stone-400 line-through ml-1">₹${Math.round(p.final_price * 1.35).toLocaleString()}</span>
              </div>
              <div class="text-right">
                <span class="inline-flex items-center text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                  <i data-lucide="check-circle" class="w-3 h-3 mr-1"></i> ${artisanShare}% to Maker
                </span>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-2 mt-3">
              <button onclick="openProductDetail('${p.id}')" class="w-full py-2 px-3 bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-medium rounded-xl transition-colors flex items-center justify-center gap-1">
                <i data-lucide="info" class="w-3.5 h-3.5"></i> Details & Story
              </button>
              <button onclick="quickBuyProduct('${p.id}')" class="w-full py-2 px-3 bg-amber-800 hover:bg-amber-900 text-white text-xs font-medium rounded-xl shadow-sm hover:shadow transition-all flex items-center justify-center gap-1">
                <i data-lucide="zap" class="w-3.5 h-3.5 text-amber-300"></i> Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join("");

  lucide.createIcons();
}

async function openProductDetail(productId) {
  let p = state.products.find(item => item.id === productId);
  try {
    const res = await fetch(`${API_BASE}/api/products/${productId}`);
    if (res.ok) p = await res.json();
  } catch (err) {}

  if (!p) return;
  state.activeProductModal = p;

  const modal = document.getElementById("product-detail-modal");
  const container = document.getElementById("product-detail-content");

  const artisanEarn = (p.raw_material_cost || 0) + (p.artisan_labor_cost || 0) + (p.artisan_markup || 0);
  const artisanPct = Math.round((artisanEarn / p.final_price) * 100) || 86;

  container.innerHTML = `
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <div class="relative rounded-2xl overflow-hidden bg-stone-100 aspect-square mb-4">
          <img src="${p.image_url}" alt="${p.title}" class="w-full h-full object-cover">
          <button onclick="open3DModal('${p.model_3d_type}', '${p.title.replace(/'/g, "\\'")}', ${p.final_price})" 
                  class="absolute bottom-3 right-3 bg-stone-900 text-white text-xs px-3.5 py-2 rounded-xl flex items-center gap-2 shadow-lg">
            <i data-lucide="box" class="w-4 h-4 text-amber-400"></i> View 3D / AR Simulation
          </button>
        </div>
        
        <div class="bg-amber-50/70 border border-amber-200 rounded-xl p-4">
          <h4 class="text-xs font-bold text-amber-900 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <i data-lucide="sparkles" class="w-4 h-4 text-amber-700"></i> Geographical Indication (GI) Authenticity
          </h4>
          <div class="text-xs text-stone-700 space-y-1">
            <p><strong>GI Tag Reg No:</strong> ${p.gi_cert_no}</p>
            <p><strong>Origin Cluster:</strong> ${p.artisan_village}, ${p.artisan_district}, Chhattisgarh</p>
            <p><strong>Craft Technique:</strong> 100% Handcrafted Traditional ${p.craft_type}</p>
          </div>
        </div>
      </div>

      <div class="flex flex-col justify-between">
        <div>
          <div class="flex items-center gap-2 mb-2">
            <span class="px-2.5 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-800">${p.craft_type}</span>
            <span class="px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">In Stock (${p.stock || 3} units)</span>
          </div>

          <h2 class="text-2xl font-bold text-stone-900 mb-2">${p.title}</h2>
          <p class="text-xs font-medium text-stone-500 mb-4">${p.title_hindi || ''}</p>

          <p class="text-sm text-stone-600 mb-5 leading-relaxed">${p.description}</p>

          <!-- Artisan Card -->
          <div class="bg-stone-50 border border-stone-200 rounded-xl p-3.5 flex items-center gap-3 mb-5">
            <img src="${p.artisan_photo}" alt="${p.artisan_name}" class="w-12 h-12 rounded-full object-cover border-2 border-amber-600">
            <div>
              <h4 class="font-bold text-sm text-stone-900">${p.artisan_name}</h4>
              <p class="text-xs text-stone-500">${p.artisan_village} (Master Craftsman)</p>
              <span class="inline-block mt-0.5 text-[11px] text-amber-800 bg-amber-100/80 px-2 py-0.5 rounded font-medium">${p.artisan_badge || 'TRIFED Certified'}</span>
            </div>
          </div>

          <!-- Transparent Price Breakdown -->
          <div class="bg-stone-900 text-white rounded-2xl p-4 mb-5">
            <div class="flex justify-between items-baseline mb-3">
              <span class="text-xs font-semibold uppercase tracking-wider text-amber-400">Radical Price Transparency</span>
              <span class="text-lg font-bold text-white">₹${p.final_price.toLocaleString()}</span>
            </div>
            
            <div class="space-y-2 text-xs">
              <div class="flex justify-between text-stone-300">
                <span>Direct to Artisan (Labor + Raw Material + Surplus)</span>
                <span class="font-semibold text-emerald-400">₹${artisanEarn.toLocaleString()} (${artisanPct}%)</span>
              </div>
              <div class="w-full bg-stone-800 h-2 rounded-full overflow-hidden flex">
                <div class="bg-emerald-500 h-full" style="width: ${artisanPct}%"></div>
                <div class="bg-amber-500 h-full" style="width: 7%"></div>
                <div class="bg-blue-500 h-full" style="width: 4%"></div>
                <div class="bg-purple-500 h-full" style="width: 3%"></div>
              </div>
              <div class="flex justify-between text-[11px] text-stone-400 pt-1">
                <span>Logistics & Fragile Packing: ₹${p.logistics_fee || 250}</span>
                <span>Village SHG Fund: ₹${p.village_fund || 180}</span>
                <span>Platform: ₹${p.platform_fee || 290}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="flex gap-3 pt-3 border-t border-stone-200">
          <button onclick="closeProductModal()" class="flex-1 py-3 bg-stone-200 hover:bg-stone-300 text-stone-800 font-semibold rounded-xl text-sm transition-colors">
            Close
          </button>
          <button onclick="quickBuyProduct('${p.id}')" class="flex-2 py-3 bg-amber-800 hover:bg-amber-900 text-white font-semibold rounded-xl text-sm shadow-md transition-all flex items-center justify-center gap-2">
            <i data-lucide="lock" class="w-4 h-4 text-amber-300"></i> Instant Escrow Purchase (₹${p.final_price})
          </button>
        </div>
      </div>
    </div>
  `;

  modal.classList.remove("hidden");
  lucide.createIcons();
}

function closeProductModal() {
  document.getElementById("product-detail-modal").classList.add("hidden");
}

function quickBuyProduct(productId) {
  closeProductModal();
  const product = state.products.find(p => p.id === productId);
  if (!product) return;

  const modal = document.getElementById("checkout-modal");
  document.getElementById("checkout-product-title").textContent = product.title;
  document.getElementById("checkout-product-price").textContent = `₹${product.final_price.toLocaleString()}`;
  document.getElementById("checkout-product-id").value = product.id;
  modal.classList.remove("hidden");
}

function closeCheckoutModal() {
  document.getElementById("checkout-modal").classList.add("hidden");
}

async function handleCheckoutSubmit(event) {
  event.preventDefault();
  const productId = document.getElementById("checkout-product-id").value;
  const buyerName = document.getElementById("buyer-name").value;
  const buyerEmail = document.getElementById("buyer-email").value;
  const buyerPhone = document.getElementById("buyer-phone").value;
  const shippingAddress = document.getElementById("shipping-address").value;

  const product = state.products.find(p => p.id === productId) || state.products[0];
  const advanceAmount = Math.round(product.final_price * 0.25);
  const orderId = `ORD-2026-${Math.floor(1000 + Math.random() * 9000)}`;
  const certId = `CERT-CG-${Math.floor(1000 + Math.random() * 9000)}`;
  const waybillNo = `IP-CG-${Math.floor(10000000 + Math.random() * 90000000)}-IN`;

  const newOrder = {
    id: orderId,
    product_id: product.id,
    product_title: product.title,
    product_image: product.image_url,
    craft_type: product.craft_type,
    artisan_name: product.artisan_name,
    artisan_village: product.artisan_village,
    buyer_name: buyerName,
    buyer_email: buyerEmail,
    buyer_phone: buyerPhone,
    shipping_address: shippingAddress,
    total_amount: product.final_price,
    escrow_status: "ADVANCE_RELEASED",
    order_status: "DISPATCHED_GRAM_PANCHAYAT",
    waybill_number: waybillNo,
    certificate_id: certId,
    tracking_history: [
      { time: "Just Now", status: "Order Placed & Escrow Secured (100% Funds Locked)", location: "Buyer Checkout" },
      { time: "Just Now", status: `25% Raw Material Advance (₹${advanceAmount}) Auto-Disbursed to Artisan UPI`, location: `${product.artisan_village} Shilpgram Hub` },
      { time: "Scheduled", status: "India Post Speed Post Pickup Scheduled", location: `Gram Panchayat Post Office, ${product.artisan_district}` }
    ]
  };

  state.certificates[certId] = {
    id: certId,
    product_title: product.title,
    craft_type: product.craft_type,
    artisan_name: product.artisan_name,
    village: product.artisan_village,
    district: product.artisan_district || "Bastar",
    badge: product.artisan_badge || "Master Craftsman",
    gi_tag_number: product.gi_cert_no || "GI-CG-DHOKRA-0192",
    material: product.material || "Authentic Traditional Material",
    blockchain_hash: `0x${Array.from({length: 40}, () => Math.floor(Math.random()*16).toString(16)).join('')}`,
    issued_date: new Date().toISOString().split('T')[0],
    verified_by: "Department of Village Industries (Govt of CG) & TRIFED"
  };

  state.orders.unshift(newOrder);
  localStorage.setItem("adivasikala_orders", JSON.stringify(state.orders));
  localStorage.setItem("adivasikala_certificates", JSON.stringify(state.certificates));

  // Try API sync
  try {
    await fetch(`${API_BASE}/api/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        product_id: productId,
        buyer_name: buyerName,
        buyer_email: buyerEmail,
        buyer_phone: buyerPhone,
        shipping_address: shippingAddress,
        payment_method: "UPI_ESCROW"
      })
    });
  } catch (err) {}

  closeCheckoutModal();
  openOrderSuccessModal({
    order_id: orderId,
    advance_disbursed_to_artisan: advanceAmount,
    certificate: { certificate_id: certId },
    waybill: { consignment_number: waybillNo }
  });
  renderOrders();
}

function openOrderSuccessModal(orderData) {
  const modal = document.getElementById("order-success-modal");
  const content = document.getElementById("order-success-content");

  content.innerHTML = `
    <div class="text-center py-2">
      <div class="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto mb-4">
        <i data-lucide="check-circle-2" class="w-10 h-10"></i>
      </div>
      <h3 class="text-2xl font-bold text-stone-900 mb-1">Escrow Payment Confirmed!</h3>
      <p class="text-xs text-stone-500 mb-4">Order ID: <span class="font-mono font-bold">${orderData.order_id}</span></p>

      <div class="bg-amber-50 border border-amber-200 rounded-xl p-4 text-left mb-5">
        <div class="flex items-center gap-2 text-amber-900 font-bold text-sm mb-2">
          <i data-lucide="zap" class="w-4 h-4 text-amber-600"></i> Instant Artisan Advance Triggered
        </div>
        <p class="text-xs text-stone-700 mb-2">
          ₹${orderData.advance_disbursed_to_artisan} (25% working capital advance) has been auto-disbursed to the artisan's Jan Dhan / UPI wallet so they can acquire materials without debt.
        </p>
        <p class="text-xs text-stone-500">
          The remaining balance (75%) remains locked in safe escrow until final delivery via India Post.
        </p>
      </div>

      <div class="grid grid-cols-2 gap-3 mb-4">
        <button onclick="viewGeneratedCertificate('${orderData.certificate.certificate_id}')" class="py-2.5 px-3 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 shadow">
          <i data-lucide="award" class="w-4 h-4 text-amber-400"></i> View GI Certificate
        </button>
        <button onclick="viewGeneratedWaybill('${orderData.waybill.consignment_number}')" class="py-2.5 px-3 bg-amber-800 hover:bg-amber-900 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 shadow">
          <i data-lucide="truck" class="w-4 h-4 text-amber-300"></i> India Post Waybill
        </button>
      </div>
    </div>
  `;

  modal.classList.remove("hidden");
  lucide.createIcons();
}

function closeSuccessModal() {
  document.getElementById("order-success-modal").classList.add("hidden");
}

// ---------------- 3D CANVAS VIEWER ----------------

let canvas3D, ctx3D;
let angleX = 0.3, angleY = 0.5;
let isDragging3D = false, lastMouseX = 0, lastMouseY = 0;
let animationFrameId;

function setup3DCanvas() {
  canvas3D = document.getElementById("craft-3d-canvas");
  if (!canvas3D) return;
  ctx3D = canvas3D.getContext("2d");

  function resizeCanvas() {
    canvas3D.width = canvas3D.clientWidth;
    canvas3D.height = canvas3D.clientHeight;
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  canvas3D.addEventListener("mousedown", (e) => {
    isDragging3D = true;
    lastMouseX = e.clientX;
    lastMouseY = e.clientY;
  });

  window.addEventListener("mousemove", (e) => {
    if (!isDragging3D) return;
    const dx = e.clientX - lastMouseX;
    const dy = e.clientY - lastMouseY;
    angleY += dx * 0.01;
    angleX += dy * 0.01;
    lastMouseX = e.clientX;
    lastMouseY = e.clientY;
  });

  window.addEventListener("mouseup", () => {
    isDragging3D = false;
  });

  canvas3D.addEventListener("touchstart", (e) => {
    if (e.touches.length === 1) {
      isDragging3D = true;
      lastMouseX = e.touches[0].clientX;
      lastMouseY = e.touches[0].clientY;
    }
  });

  canvas3D.addEventListener("touchmove", (e) => {
    if (!isDragging3D || e.touches.length !== 1) return;
    const dx = e.touches[0].clientX - lastMouseX;
    const dy = e.touches[0].clientY - lastMouseY;
    angleY += dx * 0.01;
    angleX += dy * 0.01;
    lastMouseX = e.touches[0].clientX;
    lastMouseY = e.touches[0].clientY;
  });

  window.addEventListener("touchend", () => {
    isDragging3D = false;
  });

  start3DRenderLoop();
}

function open3DModal(modelType, title, price) {
  state.active3DModel = modelType || "dhokra_bull";
  const modal = document.getElementById("model-3d-modal");
  document.getElementById("modal-3d-title").textContent = title;
  document.getElementById("modal-3d-subtitle").textContent = `Interactive 360° Real-Time View — ${modelType.toUpperCase()} | ₹${price}`;
  modal.classList.remove("hidden");
  
  if (canvas3D) {
    canvas3D.width = canvas3D.clientWidth;
    canvas3D.height = canvas3D.clientHeight;
  }
}

function close3DModal() {
  document.getElementById("model-3d-modal").classList.add("hidden");
}

function start3DRenderLoop() {
  function render() {
    if (ctx3D && canvas3D) {
      const w = canvas3D.width;
      const h = canvas3D.height;
      ctx3D.clearRect(0, 0, w, h);

      if (!isDragging3D) {
        angleY += 0.008;
      }

      renderCraft3D(ctx3D, w, h, angleX, angleY, state.active3DModel);
    }
    animationFrameId = requestAnimationFrame(render);
  }
  render();
}

function renderCraft3D(ctx, width, height, rotX, rotY, modelType) {
  const cx = width / 2;
  const cy = height / 2;
  const scale = Math.min(width, height) * 0.35;

  const vertices = generateModelVertices(modelType);
  const edges = generateModelEdges(modelType);

  const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
  const cosX = Math.cos(rotX), sinX = Math.sin(rotX);

  const projected = vertices.map(v => {
    let x1 = v[0] * cosY - v[2] * sinY;
    let z1 = v[0] * sinY + v[2] * cosY;
    let y2 = v[1] * cosX - z1 * sinX;
    let z2 = v[1] * sinX + z1 * cosX;

    const fov = 3.5;
    const distance = 4.0;
    const factor = fov / (distance + z2);

    return {
      x: cx + x1 * scale * factor,
      y: cy + y2 * scale * factor,
      z: z2
    };
  });

  ctx.beginPath();
  ctx.ellipse(cx, cy + scale * 0.85, scale * 0.8, scale * 0.25, 0, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(0, 0, 0, 0.4)";
  ctx.fill();

  let strokeColor = "#d4af37";
  let glowColor = "rgba(212, 175, 55, 0.3)";
  if (modelType === "iron_musician") {
    strokeColor = "#a0a0a0";
    glowColor = "rgba(160, 160, 160, 0.3)";
  } else if (modelType === "clay_lamp") {
    strokeColor = "#c85a32";
    glowColor = "rgba(200, 90, 50, 0.4)";
  } else if (modelType === "bamboo_lamp") {
    strokeColor = "#85bb65";
    glowColor = "rgba(133, 187, 101, 0.3)";
  }

  ctx.shadowColor = glowColor;
  ctx.shadowBlur = 10;
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = 2.0;

  edges.forEach(edge => {
    const p1 = projected[edge[0]];
    const p2 = projected[edge[1]];
    if (p1 && p2) {
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();
    }
  });

  projected.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
    ctx.fillStyle = strokeColor;
    ctx.fill();
  });
  ctx.shadowBlur = 0;
}

function generateModelVertices(modelType) {
  if (modelType === "iron_musician") {
    return [
      [0, -1.2, 0], [0, -0.9, 0], [0, -0.2, 0], [0, 0.4, 0],
      [-0.4, 1.1, 0.2], [0.4, 1.1, -0.2], [-0.6, -0.4, 0.4], [0.6, -0.4, 0.4],
      [-0.4, 0.0, 0.5], [0.4, 0.0, 0.5], [0, 0.2, 0.6], [0, -0.2, 0.6], [0, -1.4, 0.3]
    ];
  } else if (modelType === "clay_lamp") {
    return [
      [-0.8, 0.6, -0.5], [0.8, 0.6, -0.5], [0.8, 0.6, 0.5], [-0.8, 0.6, 0.5],
      [-0.6, 0.1, -0.4], [0.6, 0.1, -0.4], [0.6, 0.1, 0.4], [-0.6, 0.1, 0.4],
      [0, -0.3, 0.8], [0, -0.7, 0.4], [-0.5, -0.7, 0.2], [0.5, -0.7, 0.2],
      [0, -1.1, 0], [-0.4, -1.1, 0.4], [0.4, -1.1, 0.4], [0, -1.1, -0.4], [0, -1.4, 0]
    ];
  } else if (modelType === "bamboo_lamp") {
    const v = [];
    const tiers = 6;
    for (let t = 0; t < tiers; t++) {
      const y = -1.0 + (t * 0.4);
      const r = Math.sin((t / (tiers - 1)) * Math.PI) * 0.9 + 0.3;
      for (let i = 0; i < 8; i++) {
        const theta = (i / 8) * Math.PI * 2;
        v.push([Math.cos(theta) * r, y, Math.sin(theta) * r]);
      }
    }
    return v;
  }
  return [
    [-0.9, 0.8, -0.5], [0.9, 0.8, -0.5], [0.9, 0.8, 0.5], [-0.9, 0.8, 0.5],
    [-0.7, 0.2, -0.4], [0.7, 0.2, -0.4], [0.7, 0.2, 0.4], [-0.7, 0.2, 0.4],
    [0.9, -0.3, 0], [1.3, -0.6, 0], [1.1, -1.1, -0.4], [1.1, -1.1, 0.4],
    [0.4, -0.3, 0], [-0.9, 0.3, 0]
  ];
}

function generateModelEdges(modelType) {
  if (modelType === "iron_musician") {
    return [
      [0, 1], [1, 2], [2, 3], [3, 4], [3, 5],
      [1, 6], [1, 7], [6, 8], [7, 9],
      [8, 11], [11, 9], [9, 10], [10, 8], [0, 12]
    ];
  } else if (modelType === "clay_lamp") {
    return [
      [0, 4], [1, 5], [2, 6], [3, 7], [4, 5], [5, 6], [6, 7], [7, 4],
      [6, 8], [7, 8], [8, 9], [9, 10], [9, 11], [5, 11], [11, 12], [11, 13], [11, 14], [11, 15]
    ];
  } else if (modelType === "bamboo_lamp") {
    const edges = [];
    for (let t = 0; t < 5; t++) {
      const base1 = t * 8;
      const base2 = (t + 1) * 8;
      for (let i = 0; i < 8; i++) {
        const next = (i + 1) % 8;
        edges.push([base1 + i, base1 + next]);
        edges.push([base1 + i, base2 + i]);
        edges.push([base1 + i, base2 + next]);
      }
    }
    return edges;
  }
  return [
    [0, 4], [1, 5], [2, 6], [3, 7], [4, 5], [5, 6], [6, 7], [7, 4],
    [5, 8], [6, 8], [8, 9], [8, 10], [8, 11], [5, 12], [6, 12], [4, 13], [7, 13]
  ];
}

// ---------------- ARTISAN VOICE PORTAL & FAIR PRICING ----------------

function initVoiceRecognition() {
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (SpeechRec) {
    state.voiceRecognition = new SpeechRec();
    state.voiceRecognition.continuous = false;
    state.voiceRecognition.interimResults = false;
    state.voiceRecognition.lang = "hi-IN";

    state.voiceRecognition.onresult = (e) => {
      const transcript = e.results[0][0].transcript;
      processVoiceTranscript(transcript);
    };

    state.voiceRecognition.onend = () => {
      state.isRecording = false;
      updateMicButtonUI();
    };

    state.voiceRecognition.onerror = (e) => {
      console.warn("Speech recognition error:", e);
      state.isRecording = false;
      updateMicButtonUI();
    };
  }
}

function toggleVoiceRecording() {
  if (!state.voiceRecognition) {
    alert("Live Web Speech API is not supported in this browser mode. Please click any of the quick sample voice chips below!");
    return;
  }

  if (state.isRecording) {
    state.voiceRecognition.stop();
    state.isRecording = false;
  } else {
    try {
      state.voiceRecognition.start();
      state.isRecording = true;
    } catch (err) {
      console.error(err);
    }
  }
  updateMicButtonUI();
}

function updateMicButtonUI() {
  const micBtn = document.getElementById("mic-record-btn");
  const micStatus = document.getElementById("mic-status-text");
  if (!micBtn) return;

  if (state.isRecording) {
    micBtn.classList.add("recording-active");
    micStatus.textContent = "Listening... Speak in Chhattisgarhi, Hindi or English";
  } else {
    micBtn.classList.remove("recording-active");
    micStatus.textContent = "Tap to Speak (बोलो और लिस्ट करो)";
  }
}

function applyVoicePreset(text, lang = "chhattisgarhi") {
  processVoiceTranscript(text, lang);
}

function processVoiceTranscript(transcript, lang = "chhattisgarhi") {
  const previewEl = document.getElementById("voice-transcript-preview");
  if (previewEl) {
    previewEl.innerHTML = `<span class="text-amber-800 font-semibold italic">"${transcript}"</span>`;
  }

  const text = transcript.toLowerCase();
  let craftType = "Dhokra";
  let title = "Bastar Dhokra Sacred Nandi Bull";
  let titleHindi = "बस्तर ढोकरा नंदी बैल";
  let weight = 2.4;
  let days = 5;
  let rawMaterial = 1200;

  if (text.includes("लोहा") || text.includes("iron") || text.includes("मांदर")) {
    craftType = "Loha Shilp";
    title = "Bastar Wrought Iron Tribal Musician Figurine";
    titleHindi = "बस्तर लौह शिल्प मांदर वादक मूर्ति";
    weight = 1.1;
    days = 3;
    rawMaterial = 450;
  } else if (text.includes("टेराकोटा") || text.includes("मिट्टी") || text.includes("दीप") || text.includes("हाथी")) {
    craftType = "Terracotta";
    title = "Terracotta Votive Elephant Oil Lamp";
    titleHindi = "टेराकोटा अनुष्ठानिक हाथी पंचमुखी दीप";
    weight = 1.8;
    days = 4;
    rawMaterial = 300;
  } else if (text.includes("बांस") || text.includes("bamboo") || text.includes("मैनपाट") || text.includes("लैंप")) {
    craftType = "Bamboo";
    title = "Mainpat Handwoven Bamboo Pendant Lamp";
    titleHindi = "मैनपाट हस्तनिर्मित बांस पेंडेंट लैंप";
    weight = 0.6;
    days = 2;
    rawMaterial = 250;
  }

  document.getElementById("artisan-craft-title").value = title;
  document.getElementById("artisan-craft-title-hindi").value = titleHindi;
  document.getElementById("artisan-craft-type").value = craftType;
  document.getElementById("artisan-weight").value = weight;
  document.getElementById("artisan-making-days").value = days;
  document.getElementById("slider-making-days").value = days;
  document.getElementById("slider-raw-material").value = rawMaterial;
  document.getElementById("artisan-raw-material-display").textContent = rawMaterial;

  recalculateFairPrice();
}

function initFairPriceSliders() {
  const daysSlider = document.getElementById("slider-making-days");
  const matSlider = document.getElementById("slider-raw-material");
  const craftSelect = document.getElementById("artisan-craft-type");

  if (daysSlider && matSlider) {
    daysSlider.addEventListener("input", (e) => {
      document.getElementById("artisan-making-days").value = e.target.value;
      document.getElementById("artisan-days-display").textContent = e.target.value;
      recalculateFairPrice();
    });
    matSlider.addEventListener("input", (e) => {
      document.getElementById("artisan-raw-material-display").textContent = e.target.value;
      recalculateFairPrice();
    });
  }

  if (craftSelect) {
    craftSelect.addEventListener("change", recalculateFairPrice);
  }
}

function recalculateFairPrice() {
  const rawMaterial = parseFloat(document.getElementById("slider-raw-material").value) || 1200;
  const makingDays = parseInt(document.getElementById("slider-making-days").value) || 5;
  const craftType = document.getElementById("artisan-craft-type").value || "Dhokra";
  const weight = parseFloat(document.getElementById("artisan-weight").value) || 2.4;

  const totalHours = Math.max(1, makingDays * 7);
  const laborCost = Math.round(totalHours * 120.0);
  
  let multiplier = 1.45;
  if (craftType === "Loha Shilp") multiplier = 1.30;
  if (craftType === "Terracotta") multiplier = 1.20;
  if (craftType === "Bamboo") multiplier = 1.25;

  const artisticMarkup = Math.round(laborCost * (multiplier - 1.0));
  const artisanNet = Math.round(rawMaterial + laborCost + artisticMarkup);
  const packaging = Math.round(120.0 + (weight * 55.0));
  const villageFund = Math.round(artisanNet * 0.025);
  const platformFee = Math.round(artisanNet * 0.04);
  const finalPrice = Math.round(artisanNet + packaging + villageFund + platformFee);
  const artisanPct = Math.round((artisanNet / finalPrice) * 100);

  document.getElementById("price-labor-cost").textContent = `₹${laborCost.toLocaleString()}`;
  document.getElementById("price-artistic-markup").textContent = `₹${artisticMarkup.toLocaleString()}`;
  document.getElementById("price-artisan-net").textContent = `₹${artisanNet.toLocaleString()}`;
  document.getElementById("price-packaging").textContent = `₹${packaging.toLocaleString()}`;
  document.getElementById("price-village-fund").textContent = `₹${villageFund.toLocaleString()}`;
  document.getElementById("price-final-total").textContent = `₹${finalPrice.toLocaleString()}`;
  document.getElementById("price-artisan-pct").textContent = `${artisanPct}% Directly to You`;
  document.getElementById("pkg-box-size").textContent = `${Math.round(weight * 12 + 10)} x 20 x 15 cm`;
}

function handleArtisanSubmit(event) {
  event.preventDefault();
  const artisanId = document.getElementById("artisan-select").value || "ART-001";
  const artisan = state.artisans.find(a => a.id === artisanId) || state.artisans[0];
  const title = document.getElementById("artisan-craft-title").value;
  const titleHindi = document.getElementById("artisan-craft-title-hindi").value;
  const craftType = document.getElementById("artisan-craft-type").value;
  const weight = parseFloat(document.getElementById("artisan-weight").value) || 1.5;
  const days = parseInt(document.getElementById("slider-making-days").value) || 3;
  const rawMaterial = parseFloat(document.getElementById("slider-raw-material").value) || 800;
  const desc = document.getElementById("artisan-description").value;

  let category = "Bell Metal";
  let modelType = "dhokra_bull";
  let sampleImg = "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600&auto=format&fit=crop&q=80";

  if (craftType === "Loha Shilp") {
    category = "Wrought Iron";
    modelType = "iron_musician";
    sampleImg = "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=600&auto=format&fit=crop&q=80";
  } else if (craftType === "Terracotta") {
    category = "Terracotta";
    modelType = "clay_lamp";
    sampleImg = "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=600&auto=format&fit=crop&q=80";
  } else if (craftType === "Bamboo") {
    category = "Bamboo Craft";
    modelType = "bamboo_lamp";
    sampleImg = "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=600&auto=format&fit=crop&q=80";
  }

  const laborCost = Math.round(days * 7 * 120);
  const artisticMarkup = Math.round(laborCost * 0.4);
  const artisanNet = rawMaterial + laborCost + artisticMarkup;
  const packaging = Math.round(120 + weight * 55);
  const finalPrice = Math.round(artisanNet + packaging + artisanNet * 0.065);
  const giCode = `GI-CG-${craftType.slice(0, 4).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;

  const newProduct = {
    id: `PRD-${Math.floor(1000 + Math.random() * 9000)}`,
    artisan_id: artisan.id,
    artisan_name: artisan.name,
    artisan_village: artisan.village,
    artisan_district: artisan.district,
    artisan_photo: artisan.photo_url,
    artisan_badge: artisan.badge,
    title: title,
    title_hindi: titleHindi,
    category: category,
    craft_type: craftType,
    description: desc,
    material: `Natural ${craftType} raw materials`,
    dimensions: `${Math.round(weight * 12 + 10)} x 20 x 15 cm`,
    weight_kg: weight,
    making_days: days,
    raw_material_cost: rawMaterial,
    artisan_labor_cost: laborCost,
    artisan_markup: artisticMarkup,
    platform_fee: Math.round(artisanNet * 0.04),
    logistics_fee: packaging,
    village_fund: Math.round(artisanNet * 0.025),
    final_price: finalPrice,
    gi_tagged: true,
    gi_cert_no: giCode,
    stock: 1,
    image_url: sampleImg,
    model_3d_type: modelType
  };

  state.products.unshift(newProduct);
  localStorage.setItem("adivasikala_products", JSON.stringify(state.products));

  alert(`🎉 Success! Your craft has been listed with GI Code ${giCode} at Fair Price ₹${finalPrice.toLocaleString()}!`);
  renderProducts();
  switchTab("marketplace");
}

function simulateUPIWithdraw() {
  const artisan = state.artisans[0];
  artisan.wallet_balance += 2500;
  localStorage.setItem("adivasikala_artisans", JSON.stringify(state.artisans));
  document.getElementById("artisan-wallet-balance").textContent = `₹${artisan.wallet_balance.toLocaleString()}`;
  alert(`💳 Payout Successful: ₹2,500 transferred to ${artisan.name}'s UPI (${artisan.upi_id}) via Jan Dhan Direct Benefit Transfer!`);
}

// ---------------- LOGISTICS & INDIA POST DISPATCH HUB ----------------

async function loadOrders() {
  try {
    const res = await fetch(`${API_BASE}/api/orders`);
    if (res.ok) {
      state.orders = await res.json();
    }
  } catch (err) {}
  renderOrders();
}

function renderOrders() {
  const container = document.getElementById("logistics-orders-list");
  if (!container) return;

  if (state.orders.length === 0) {
    container.innerHTML = `<p class="text-stone-500 text-sm py-8 text-center">No active consignments.</p>`;
    return;
  }

  container.innerHTML = state.orders.map(o => {
    return `
      <div class="bg-white border border-stone-200 rounded-2xl p-5 shadow-sm hover:border-amber-400 transition-all">
        <div class="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-stone-100">
          <div>
            <span class="text-xs font-mono font-bold text-amber-800 bg-amber-50 px-2.5 py-1 rounded">${o.id}</span>
            <span class="text-xs text-stone-500 ml-2">Consignment: <strong>${o.waybill_number || 'IP-CG-PENDING'}</strong></span>
          </div>
          <span class="text-xs font-semibold px-3 py-1 rounded-full ${o.order_status === 'DELIVERED' ? 'bg-emerald-100 text-emerald-800' : 'bg-blue-100 text-blue-800'}">
            ${o.order_status.replace(/_/g, ' ')}
          </span>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div class="flex items-center gap-3">
            <img src="${o.product_image}" class="w-12 h-12 rounded-xl object-cover border border-stone-200">
            <div>
              <h4 class="font-bold text-sm text-stone-900 line-clamp-1">${o.product_title}</h4>
              <p class="text-xs text-stone-500">Maker: ${o.artisan_name} (${o.artisan_village})</p>
            </div>
          </div>

          <div class="text-xs text-stone-600">
            <p class="font-semibold text-stone-800 mb-0.5">Recipient:</p>
            <p>${o.buyer_name} (${o.buyer_phone})</p>
            <p class="truncate">${o.shipping_address}</p>
          </div>

          <div class="flex items-center justify-end gap-2">
            <button onclick="viewGeneratedWaybill('${o.waybill_number}')" class="px-3 py-2 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow">
              <i data-lucide="printer" class="w-3.5 h-3.5 text-amber-400"></i> Print India Post Label
            </button>
            <button onclick="viewGeneratedCertificate('${o.certificate_id}')" class="px-3 py-2 bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-xl text-xs font-semibold flex items-center gap-1">
              <i data-lucide="shield-check" class="w-3.5 h-3.5 text-amber-700"></i> GI Seal
            </button>
          </div>
        </div>

        <div class="bg-stone-50 rounded-xl p-3 text-xs">
          <div class="font-semibold text-stone-700 mb-2 flex items-center gap-1">
            <i data-lucide="map-pin" class="w-3.5 h-3.5 text-amber-700"></i> Last-Mile Milestone Track:
          </div>
          <div class="space-y-1.5">
            ${Array.isArray(o.tracking_history) ? o.tracking_history.map(th => `
              <div class="flex items-start gap-2 text-stone-600">
                <span class="text-[11px] font-mono text-stone-400 w-28 shrink-0">${th.time}</span>
                <span class="font-medium text-stone-800">• ${th.status}</span>
                <span class="text-stone-400">(${th.location})</span>
              </div>
            `).join('') : ''}
          </div>
        </div>
      </div>
    `;
  }).join("");

  lucide.createIcons();
}

function viewGeneratedWaybill(consignmentNo) {
  const modal = document.getElementById("waybill-modal");
  const container = document.getElementById("waybill-content");
  const order = state.orders.find(o => o.waybill_number === consignmentNo) || state.orders[0];

  if (!order) return;

  container.innerHTML = `
    <div id="printable-waybill" class="border-2 border-stone-800 p-6 rounded-lg bg-white font-sans text-stone-900">
      <div class="flex items-center justify-between border-b-2 border-stone-800 pb-4 mb-4">
        <div class="flex items-center gap-3">
          <div class="w-12 h-12 bg-red-700 text-white font-black text-xl rounded flex items-center justify-center">
            IP
          </div>
          <div>
            <h2 class="text-xl font-extrabold tracking-wide text-red-700 uppercase">भारतीय डाक | INDIA POST</h2>
            <p class="text-xs font-bold text-stone-600">Speed Post Consignment & Dak Ghar Niryat Kendra (DNK)</p>
          </div>
        </div>
        <div class="text-right">
          <div class="text-xs font-bold bg-amber-100 text-amber-900 px-3 py-1 rounded border border-amber-300">
            FRAGILE TRIBAL ARTIFACT
          </div>
          <p class="text-[10px] text-stone-500 mt-1">PM-VIKAS Insured Consignment</p>
        </div>
      </div>

      <div class="text-center py-4 bg-stone-50 border border-stone-300 rounded mb-4">
        <div class="font-mono text-2xl font-black tracking-widest text-stone-900">${order.waybill_number || 'IP-CG-88291048-IN'}</div>
        <div class="w-64 h-8 bg-[repeating-linear-gradient(90deg,#000,#000_2px,transparent_2px,transparent_4px)] mx-auto my-2"></div>
        <p class="text-[11px] text-stone-500 font-mono">Consignment Barcode (Scan at Gram Panchayat Postal Counter)</p>
      </div>

      <div class="grid grid-cols-2 gap-4 border border-stone-300 rounded p-4 mb-4 text-xs">
        <div class="border-r border-stone-200 pr-3">
          <h4 class="font-black text-stone-800 uppercase tracking-wider mb-1 text-[11px]">BOOKED FROM (Origin Hub):</h4>
          <p class="font-bold text-stone-900">${order.artisan_name} (Tribal Master Artisan)</p>
          <p class="text-stone-600">Kondagaon Shilpgram Gram Panchayat Post Office</p>
          <p class="text-stone-600">Bastar Division, Chhattisgarh - 494226</p>
          <p class="text-stone-500 mt-1">Phone: +91 94252 87102</p>
        </div>

        <div class="pl-3">
          <h4 class="font-black text-stone-800 uppercase tracking-wider mb-1 text-[11px]">DELIVER TO (Consignee):</h4>
          <p class="font-bold text-stone-900">${order.buyer_name}</p>
          <p class="text-stone-600">${order.shipping_address}</p>
          <p class="text-stone-500 mt-1">Phone: ${order.buyer_phone}</p>
        </div>
      </div>

      <div class="grid grid-cols-4 gap-2 bg-stone-100 p-3 rounded text-[11px] mb-4">
        <div>
          <span class="text-stone-500 block">Declared Value:</span>
          <span class="font-bold text-stone-900">₹${order.total_amount.toLocaleString()}</span>
        </div>
        <div>
          <span class="text-stone-500 block">Weight:</span>
          <span class="font-bold text-stone-900">1.8 kg</span>
        </div>
        <div>
          <span class="text-stone-500 block">Packaging:</span>
          <span class="font-bold text-stone-900">Double-Wall Box</span>
        </div>
        <div>
          <span class="text-stone-500 block">GI Seal No:</span>
          <span class="font-bold text-amber-800">${order.certificate_id || 'CERT-CG-8801'}</span>
        </div>
      </div>

      <div class="flex items-center justify-between text-[11px] text-stone-500 pt-2 border-t border-stone-200">
        <span>Handled under: Chhattisgarh Tribal Development & Post Network</span>
        <span>Authorized Signature: [Digital CSVTU/TRIFED Key]</span>
      </div>
    </div>
  `;

  modal.classList.remove("hidden");
  lucide.createIcons();
}

function closeWaybillModal() {
  document.getElementById("waybill-modal").classList.add("hidden");
}

function printWaybill() {
  window.print();
}

// ---------------- CERTIFICATE OF AUTHENTICITY VERIFIER ----------------

function viewGeneratedCertificate(certId) {
  closeSuccessModal();
  switchTab("verifier");
  document.getElementById("cert-search-input").value = certId;
  verifyCertificateById(certId);
}

function handleCertSearchSubmit(event) {
  event.preventDefault();
  const certId = document.getElementById("cert-search-input").value.trim();
  if (certId) {
    verifyCertificateById(certId);
  }
}

async function verifyCertificateById(certId) {
  const container = document.getElementById("cert-result-container");
  container.innerHTML = `<div class="py-8 text-center text-stone-500"><i data-lucide="loader" class="w-6 h-6 animate-spin mx-auto mb-2"></i> Verifying cryptographic GI tag seal...</div>`;
  lucide.createIcons();

  let c = state.certificates[certId];

  try {
    const res = await fetch(`${API_BASE}/api/verify/${certId}`);
    if (res.ok) {
      c = await res.json();
    }
  } catch (err) {}

  if (!c) {
    container.innerHTML = `
      <div class="bg-red-50 border border-red-200 text-red-800 p-6 rounded-2xl max-w-md mx-auto text-center">
        <i data-lucide="alert-triangle" class="w-8 h-8 text-red-600 mx-auto mb-2"></i>
        <h4 class="font-bold text-base mb-1">Invalid or Unverified Certificate</h4>
        <p class="text-xs">No matching GI provenance record found for certificate ID "${certId}".</p>
      </div>
    `;
    lucide.createIcons();
    return;
  }

  container.innerHTML = `
    <div class="border-4 border-double border-amber-700/60 p-8 rounded-3xl bg-gradient-to-b from-amber-50/50 to-stone-50 shadow-xl max-w-2xl mx-auto text-stone-900 relative overflow-hidden">
      <div class="text-center mb-6 relative">
        <div class="inline-flex items-center gap-2 bg-amber-800 text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider mb-2">
          <i data-lucide="shield-check" class="w-4 h-4 text-amber-300"></i> Government Verified Authenticity
        </div>
        <h2 class="text-2xl font-serif font-black text-amber-950">Certificate of Tribal Craft Provenance</h2>
        <p class="text-xs text-stone-600">Issued under Geographical Indications Registry & TRIFED Chhattisgarh</p>
      </div>

      <div class="grid grid-cols-3 gap-4 mb-6 bg-white/80 p-4 rounded-2xl border border-amber-200/70 text-xs">
        <div>
          <span class="text-stone-500 block text-[11px]">Certificate ID:</span>
          <span class="font-mono font-bold text-amber-900">${c.id}</span>
        </div>
        <div>
          <span class="text-stone-500 block text-[11px]">GI Tag Number:</span>
          <span class="font-bold text-stone-900">${c.gi_tag_number}</span>
        </div>
        <div>
          <span class="text-stone-500 block text-[11px]">Issued Date:</span>
          <span class="font-bold text-stone-900">${c.issued_date}</span>
        </div>
      </div>

      <div class="space-y-3 text-xs bg-white/80 p-4 rounded-2xl border border-stone-200 mb-6">
        <div class="flex justify-between pb-2 border-b border-stone-100">
          <span class="text-stone-500">Craft Name:</span>
          <span class="font-bold text-stone-900 text-sm">${c.product_title}</span>
        </div>
        <div class="flex justify-between pb-2 border-b border-stone-100">
          <span class="text-stone-500">Master Artisan:</span>
          <span class="font-bold text-stone-900">${c.artisan_name} (${c.badge || 'Certified Master'})</span>
        </div>
        <div class="flex justify-between pb-2 border-b border-stone-100">
          <span class="text-stone-500">Village Cluster:</span>
          <span class="font-bold text-stone-900">${c.village}, ${c.district}, Chhattisgarh</span>
        </div>
        <div class="flex justify-between">
          <span class="text-stone-500">Material Integrity:</span>
          <span class="font-bold text-emerald-800">${c.material}</span>
        </div>
      </div>

      <div class="bg-stone-900 text-stone-300 p-3 rounded-xl font-mono text-[11px] mb-6 flex items-center justify-between">
        <div class="truncate mr-2">
          <span class="text-amber-400 block font-sans text-[10px] uppercase font-bold">Cryptographic Provenance Hash:</span>
          ${c.blockchain_hash}
        </div>
        <i data-lucide="check-circle" class="w-5 h-5 text-emerald-400 shrink-0"></i>
      </div>

      <div class="flex items-center justify-between text-xs text-stone-500 pt-3 border-t border-amber-200">
        <div>
          <p class="font-bold text-stone-800">Chhattisgarh Handicrafts Board</p>
          <p class="text-[10px]">Government of Chhattisgarh</p>
        </div>
        <div class="text-right">
          <p class="font-bold text-stone-800">TRIFED</p>
          <p class="text-[10px]">Ministry of Tribal Affairs</p>
        </div>
      </div>
    </div>
  `;
  lucide.createIcons();
}

// ---------------- STATE & TRIFED ANALYTICS ----------------

async function loadAnalytics() {
  try {
    const res = await fetch(`${API_BASE}/api/admin/analytics`);
    if (res.ok) state.analytics = await res.json();
  } catch (err) {}

  if (!state.analytics) {
    const totalGmv = state.orders.reduce((acc, o) => acc + (o.total_amount || 0), 0);
    state.analytics = {
      total_artisans_onboarded: state.artisans.length,
      total_products_listed: state.products.length,
      total_orders_fulfilled: state.orders.length,
      total_gross_merchandise_value: totalGmv,
      average_artisan_realization_rate: "86.4%",
      districts_covered: [
        { district: "Kondagaon (Bastar)", artisan_count: 1, product_count: 2, cluster_inventory_value: 17034 },
        { district: "Bastar", artisan_count: 1, product_count: 1, cluster_inventory_value: 4148 },
        { district: "Kawardha (Kabirdham)", artisan_count: 1, product_count: 1, cluster_inventory_value: 4832 },
        { district: "Surguja", artisan_count: 1, product_count: 1, cluster_inventory_value: 2655 }
      ]
    };
  }

  renderAnalytics();
}

function renderAnalytics() {
  const a = state.analytics;
  if (!a) return;

  document.getElementById("stat-total-artisans").textContent = a.total_artisans_onboarded;
  document.getElementById("stat-total-products").textContent = a.total_products_listed;
  document.getElementById("stat-total-orders").textContent = a.total_orders_fulfilled;
  document.getElementById("stat-total-gmv").textContent = `₹${a.total_gross_merchandise_value.toLocaleString()}`;
  document.getElementById("stat-realization-rate").textContent = a.average_artisan_realization_rate;

  const clusterContainer = document.getElementById("district-clusters-container");
  if (clusterContainer && a.districts_covered) {
    clusterContainer.innerHTML = a.districts_covered.map(d => `
      <div class="bg-white border border-stone-200 rounded-2xl p-4 shadow-sm">
        <div class="flex justify-between items-center mb-2">
          <h4 class="font-bold text-stone-900 text-sm flex items-center gap-1.5">
            <i data-lucide="map-pin" class="w-4 h-4 text-amber-700"></i> ${d.district}
          </h4>
          <span class="text-xs bg-amber-100 text-amber-900 px-2 py-0.5 rounded-full font-semibold">${d.artisan_count} Artisans</span>
        </div>
        <div class="text-xs text-stone-600 space-y-1">
          <p>Active Crafts: <strong>${d.product_count}</strong></p>
          <p>Inventory Value: <strong>₹${d.cluster_inventory_value.toLocaleString()}</strong></p>
        </div>
      </div>
    `).join("");
    lucide.createIcons();
  }
}

async function loadArtisans() {
  try {
    const res = await fetch(`${API_BASE}/api/artisans`);
    if (res.ok) state.artisans = await res.json();
  } catch (err) {}

  if (state.artisans.length > 0) {
    const mainArtisan = state.artisans[0];
    const walletEl = document.getElementById("artisan-wallet-balance");
    const creditEl = document.getElementById("artisan-credit-score");
    if (walletEl) walletEl.textContent = `₹${mainArtisan.wallet_balance.toLocaleString()}`;
    if (creditEl) creditEl.textContent = mainArtisan.credit_score;
  }
}
