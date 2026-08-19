/**
 * AdivasiKala Frontend Application Logic (PS-02)
 * Full-featured tribal marketplace client
 */

const API_BASE = "";

// Global State
const state = {
  currentTab: "marketplace",
  currentLang: "en", // 'en', 'hi', 'cg'
  products: [],
  artisans: [],
  orders: [],
  analytics: null,
  activeFilter: "All",
  activeProductModal: null,
  activeWaybill: null,
  activeCertificate: null,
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
    navMarketplace: "Buyer Marketplace",
    navArtisan: "Artisan Voice Portal",
    navLogistics: "Logistics Hub (India Post)",
    navAdmin: "State & TRIFED Analytics",
    navVerifier: "Verify Authenticity",
    heroTitle: "Empowering Chhattisgarh's Tribal Masters",
    heroSubtitle: "Direct from the forest heartlands of Bastar, Surguja & Kondagaon to your home. Zero middleman cuts. 85%+ earnings guaranteed to the artisan.",
    artisanBadge: "GI Certified Authentic",
    fairPriceTag: "Fair-Trade Guaranteed",
    addToCart: "Add to Cart",
    buyNow: "Buy with Escrow",
    inspect3D: "3D / AR View",
    viewStory: "Artisan Story & Provenance"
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
    fairPriceTag: "उचित मूल्य गारंटी",
    addToCart: "कार्ट में जोड़ें",
    buyNow: "एस्क्रो से खरीदें",
    inspect3D: "3D दृश्य देखें",
    viewStory: "कारीगर की कहानी व विवरण"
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
    fairPriceTag: "उचित दाम पक्का",
    addToCart: "झोला म डालव",
    buyNow: "तुरते बिसाव",
    inspect3D: "3D म देखव",
    viewStory: "कारीगर के गोठ-बात"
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
    state.products = await res.json();
    renderProducts();
  } catch (err) {
    console.error("Failed to load products:", err);
  }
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
    const artisanShare = Math.round((p.raw_material_cost + p.artisan_labor_cost + p.artisan_markup) / p.final_price * 100);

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
            <!-- Price and Fair-trade guarantee -->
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
  try {
    const res = await fetch(`${API_BASE}/api/products/${productId}`);
    const p = await res.json();
    state.activeProductModal = p;

    const modal = document.getElementById("product-detail-modal");
    const container = document.getElementById("product-detail-content");

    const artisanEarn = p.raw_material_cost + p.artisan_labor_cost + p.artisan_markup;
    const artisanPct = Math.round((artisanEarn / p.final_price) * 100);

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
              <span class="px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">In Stock (${p.stock} units)</span>
            </div>

            <h2 class="text-2xl font-bold text-stone-900 mb-2">${p.title}</h2>
            <p class="text-xs font-medium text-stone-500 mb-4">${p.title_hindi || ''}</p>

            <p class="text-sm text-stone-600 mb-5 leading-relaxed">${p.description}</p>

            <!-- Artisan Card -->
            <div class="bg-stone-50 border border-stone-200 rounded-xl p-3.5 flex items-center gap-3 mb-5">
              <img src="${p.artisan_photo}" alt="${p.artisan_name}" class="w-12 h-12 rounded-full object-cover border-2 border-amber-600">
              <div>
                <h4 class="font-bold text-sm text-stone-900">${p.artisan_name}</h4>
                <p class="text-xs text-stone-500">${p.artisan_village} (${p.experience_years} yrs master experience)</p>
                <span class="inline-block mt-0.5 text-[11px] text-amber-800 bg-amber-100/80 px-2 py-0.5 rounded font-medium">${p.artisan_badge}</span>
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
                  <span>Logistics & Fragile Packing: ₹${p.logistics_fee}</span>
                  <span>Village SHG Fund: ₹${p.village_fund}</span>
                  <span>Platform: ₹${p.platform_fee}</span>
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
  } catch (err) {
    console.error("Failed to load detail:", err);
  }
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

  try {
    const res = await fetch(`${API_BASE}/api/orders`, {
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

    const data = await res.json();
    closeCheckoutModal();
    
    // Show Success Modal with Certificate & Waybill
    openOrderSuccessModal(data);
    loadOrders();
    loadArtisans();
  } catch (err) {
    alert("Checkout failed: " + err.message);
  }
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

// ---------------- 3D CANVAS VIEWER (WebGL / Three.js Canvas Simulation) ----------------

let canvas3D, ctx3D;
let angleX = 0.3, angleY = 0.5;
let isDragging3D = false, lastMouseX = 0, lastMouseY = 0;
let animationFrameId;

function setup3DCanvas() {
  canvas3D = document.getElementById("craft-3d-canvas");
  if (!canvas3D) return;
  ctx3D = canvas3D.getContext("2d");

  // Handle Resize
  function resizeCanvas() {
    canvas3D.width = canvas3D.clientWidth;
    canvas3D.height = canvas3D.clientHeight;
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  // Mouse drag interaction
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

  // Touch controls for mobile
  canvas3D.addEventListener("touchstart", (e) => {
    if (e.touches.length === 1) {
      isDragging3D = true;
      lastMouseX = e.touches[0].clientX;
      lastMouseY = e.touches[0].clientY;
    }
  });

  window.addEventListener("touchmove", (e) => {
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
        angleY += 0.008; // Auto rotate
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

  // Tribal Craft Geometry Generators
  const vertices = generateModelVertices(modelType);
  const edges = generateModelEdges(modelType);

  // Projection matrix & 3D rotation
  const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
  const cosX = Math.cos(rotX), sinX = Math.sin(rotX);

  const projected = vertices.map(v => {
    // Rotate Y
    let x1 = v[0] * cosY - v[2] * sinY;
    let z1 = v[0] * sinY + v[2] * cosY;
    // Rotate X
    let y2 = v[1] * cosX - z1 * sinX;
    let z2 = v[1] * sinX + z1 * cosX;

    // Perspective divide
    const fov = 3.5;
    const distance = 4.0;
    const factor = fov / (distance + z2);

    return {
      x: cx + x1 * scale * factor,
      y: cy + y2 * scale * factor,
      z: z2
    };
  });

  // Base Pedestal Shadow
  ctx.beginPath();
  ctx.ellipse(cx, cy + scale * 0.85, scale * 0.8, scale * 0.25, 0, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(0, 0, 0, 0.4)";
  ctx.fill();

  // Color scheme based on craft
  let strokeColor = "#d4af37"; // Dhokra Brass
  let glowColor = "rgba(212, 175, 55, 0.3)";
  if (modelType === "iron_musician") {
    strokeColor = "#8c8c8c"; // Wrought Iron
    glowColor = "rgba(140, 140, 140, 0.3)";
  } else if (modelType === "clay_lamp") {
    strokeColor = "#c85a32"; // Terracotta Red
    glowColor = "rgba(200, 90, 50, 0.4)";
  } else if (modelType === "bamboo_lamp") {
    strokeColor = "#85bb65"; // Bamboo
    glowColor = "rgba(133, 187, 101, 0.3)";
  }

  // Draw Wireframe Structure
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

  // Draw Golden Joint Spheres
  projected.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
    ctx.fillStyle = strokeColor;
    ctx.fill();
  });
  ctx.shadowBlur = 0;
}

function generateModelVertices(modelType) {
  // Geometric representations of iconic tribal crafts
  if (modelType === "iron_musician") {
    // Stick figure Maria Drummer with Mandar drum
    return [
      [0, -1.2, 0],   // Head top
      [0, -0.9, 0],   // Neck
      [0, -0.2, 0],   // Torso center
      [0, 0.4, 0],    // Hips
      [-0.4, 1.1, 0.2], // Left foot
      [0.4, 1.1, -0.2], // Right foot
      [-0.6, -0.4, 0.4], // Left hand
      [0.6, -0.4, 0.4],  // Right hand
      [-0.4, 0.0, 0.5],  // Drum left
      [0.4, 0.0, 0.5],   // Drum right
      [0, 0.2, 0.6],     // Drum bottom
      [0, -0.2, 0.6],    // Drum top
      [0, -1.4, 0.3]     // Horned Headgear feather
    ];
  } else if (modelType === "clay_lamp") {
    // Votive Terracotta Elephant Diya Stambh
    return [
      [-0.8, 0.6, -0.5], [0.8, 0.6, -0.5], [0.8, 0.6, 0.5], [-0.8, 0.6, 0.5], // Legs bottom
      [-0.6, 0.1, -0.4], [0.6, 0.1, -0.4], [0.6, 0.1, 0.4], [-0.6, 0.1, 0.4], // Body
      [0, -0.3, 0.8],    // Trunk
      [0, -0.7, 0.4],    // Head
      [-0.5, -0.7, 0.2], [0.5, -0.7, 0.2], // Ears
      [0, -1.1, 0],      // Diya tier 1
      [-0.4, -1.1, 0.4], [0.4, -1.1, 0.4], [0, -1.1, -0.4], // Wicks
      [0, -1.4, 0]       // Flame tip
    ];
  } else if (modelType === "bamboo_lamp") {
    // Diamond chevron woven bamboo pendant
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
  
  // Default: Dhokra Sacred Nandi Bull
  return [
    [-0.9, 0.8, -0.5], [0.9, 0.8, -0.5], [0.9, 0.8, 0.5], [-0.9, 0.8, 0.5], // 4 Feet
    [-0.7, 0.2, -0.4], [0.7, 0.2, -0.4], [0.7, 0.2, 0.4], [-0.7, 0.2, 0.4], // Body
    [0.9, -0.3, 0],    // Neck
    [1.3, -0.6, 0],    // Snout
    [1.1, -1.1, -0.4], [1.1, -1.1, 0.4], // Curved Dhokra Horns
    [0.4, -0.3, 0],    // Sacred Hump
    [-0.9, 0.3, 0]     // Curled Tail
  ];
}

function generateModelEdges(modelType) {
  if (modelType === "iron_musician") {
    return [
      [0, 1], [1, 2], [2, 3], [3, 4], [3, 5],
      [1, 6], [1, 7], [6, 8], [7, 9],
      [8, 11], [11, 9], [9, 10], [10, 8], // Drum
      [0, 12] // Feather
    ];
  } else if (modelType === "clay_lamp") {
    return [
      [0, 4], [1, 5], [2, 6], [3, 7], // Legs to body
      [4, 5], [5, 6], [6, 7], [7, 4], // Body base
      [6, 8], [7, 8], [8, 9], [9, 10], [9, 11], // Head & trunk
      [5, 11], [11, 12], [11, 13], [11, 14], [11, 15] // Lamp column & wicks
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
        edges.push([base1 + i, base2 + next]); // Diagonal weave
      }
    }
    return edges;
  }
  
  // Dhokra Nandi Bull
  return [
    [0, 4], [1, 5], [2, 6], [3, 7], // 4 Legs
    [4, 5], [5, 6], [6, 7], [7, 4], // Body box
    [5, 8], [6, 8], [8, 9],         // Neck to Snout
    [8, 10], [8, 11],               // Horns
    [5, 12], [6, 12],               // Hump
    [4, 13], [7, 13]                // Tail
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
  const micBtn = document.getElementById("mic-record-btn");
  if (!state.voiceRecognition) {
    alert("Live Web Speech API not supported in this browser. Please click one of the quick voice sample chips below!");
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

async function processVoiceTranscript(transcript, lang = "chhattisgarhi") {
  const previewEl = document.getElementById("voice-transcript-preview");
  if (previewEl) {
    previewEl.innerHTML = `<span class="text-amber-800 font-semibold italic">"${transcript}"</span>`;
  }

  try {
    const res = await fetch(`${API_BASE}/api/voice/parse`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ transcription: transcript, language: lang })
    });
    const parsed = await res.json();
    
    // Auto populate form
    document.getElementById("artisan-craft-title").value = parsed.title;
    document.getElementById("artisan-craft-title-hindi").value = parsed.title_hindi;
    document.getElementById("artisan-craft-type").value = parsed.craft_type;
    document.getElementById("artisan-weight").value = parsed.weight_kg;
    document.getElementById("artisan-making-days").value = parsed.making_days;
    document.getElementById("slider-making-days").value = parsed.making_days;
    document.getElementById("slider-raw-material").value = parsed.raw_material_cost;
    document.getElementById("artisan-raw-material-display").textContent = parsed.raw_material_cost;

    // Trigger Fair Pricing recalculation
    recalculateFairPrice();
  } catch (err) {
    console.error("Voice parse error:", err);
  }
}

function initFairPriceSliders() {
  const daysSlider = document.getElementById("slider-making-days");
  const matSlider = document.getElementById("slider-raw-material");
  const craftSelect = document.getElementById("artisan-craft-type");

  if (daysSlider && matSlider) {
    daysSlider.addEventListener("input", (e) => {
      document.getElementById("artisan-making-days").value = e.target.value;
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

async function recalculateFairPrice() {
  const rawMaterial = parseFloat(document.getElementById("slider-raw-material").value) || 1200;
  const makingDays = parseInt(document.getElementById("slider-making-days").value) || 4;
  const craftType = document.getElementById("artisan-craft-type").value || "Dhokra";
  const weight = parseFloat(document.getElementById("artisan-weight").value) || 1.8;

  try {
    const res = await fetch(`${API_BASE}/api/pricing/calculate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        raw_material_cost: rawMaterial,
        making_days: makingDays,
        craft_type: craftType,
        weight_kg: weight
      })
    });
    const p = await res.json();

    document.getElementById("price-labor-cost").textContent = `₹${p.labor_cost}`;
    document.getElementById("price-artistic-markup").textContent = `₹${p.artistic_markup}`;
    document.getElementById("price-artisan-net").textContent = `₹${p.artisan_total_earning}`;
    document.getElementById("price-packaging").textContent = `₹${p.packaging_logistics}`;
    document.getElementById("price-village-fund").textContent = `₹${p.village_fund}`;
    document.getElementById("price-final-total").textContent = `₹${p.final_price}`;
    document.getElementById("price-artisan-pct").textContent = `${p.artisan_percentage}% Directly to You`;

    // Packaging suggestion
    document.getElementById("pkg-box-size").textContent = `${Math.round(weight * 12 + 10)} x 20 x 15 cm`;
  } catch (err) {
    console.error("Pricing calc error:", err);
  }
}

async function handleArtisanSubmit(event) {
  event.preventDefault();
  const artisanId = document.getElementById("artisan-select").value || "ART-001";
  const title = document.getElementById("artisan-craft-title").value;
  const titleHindi = document.getElementById("artisan-craft-title-hindi").value;
  const craftType = document.getElementById("artisan-craft-type").value;
  const weight = parseFloat(document.getElementById("artisan-weight").value) || 1.5;
  const days = parseInt(document.getElementById("slider-making-days").value) || 3;
  const rawMaterial = parseFloat(document.getElementById("slider-raw-material").value) || 800;
  const desc = document.getElementById("artisan-description").value || `Authentic handmade ${craftType} artifact created by traditional master craftsman using indigenous tribal techniques.`;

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

  try {
    const res = await fetch(`${API_BASE}/api/products`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        artisan_id: artisanId,
        title: title,
        title_hindi: titleHindi,
        category: category,
        craft_type: craftType,
        description: desc,
        material: `Natural ${craftType} raw materials`,
        dimensions: `${Math.round(weight * 12 + 10)} x 15 x 12 cm`,
        weight_kg: weight,
        making_days: days,
        raw_material_cost: rawMaterial,
        image_url: sampleImg,
        model_3d_type: modelType
      })
    });

    const result = await res.json();
    alert(`🎉 Success! Your craft has been listed with GI Code ${result.gi_cert_no} at Fair Price ₹${result.pricing.final_price}!`);
    loadProducts();
    switchTab("marketplace");
  } catch (err) {
    alert("Publish failed: " + err.message);
  }
}

async function simulateUPIWithdraw() {
  try {
    const res = await fetch(`${API_BASE}/api/artisan/ART-001/disburse_full`, { method: "POST" });
    const data = await res.json();
    alert(`💳 Payout Successful: ₹2,500 transferred to Mangal Singh Jhankar's UPI (mangal.bastar@sbi) via Jan Dhan Direct Benefit Transfer!`);
    loadArtisans();
  } catch (err) {
    alert("Withdrawal failed");
  }
}

// ---------------- LOGISTICS & INDIA POST DISPATCH HUB ----------------

async function loadOrders() {
  try {
    const res = await fetch(`${API_BASE}/api/orders`);
    state.orders = await res.json();
    renderOrders();
  } catch (err) {
    console.error("Failed to load orders:", err);
  }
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

        <!-- Step Tracker -->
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
      <!-- India Post Header -->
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

      <!-- Barcode Area -->
      <div class="text-center py-4 bg-stone-50 border border-stone-300 rounded mb-4">
        <div class="font-mono text-2xl font-black tracking-widest text-stone-900">${order.waybill_number || 'IP-CG-88291048-IN'}</div>
        <div class="w-64 h-8 bg-[repeating-linear-gradient(90deg,#000,#000_2px,transparent_2px,transparent_4px)] mx-auto my-2"></div>
        <p class="text-[11px] text-stone-500 font-mono">Consignment Barcode (Scan at Gram Panchayat Postal Counter)</p>
      </div>

      <!-- From / To Table -->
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

      <!-- Parcel Specs -->
      <div class="grid grid-cols-4 gap-2 bg-stone-100 p-3 rounded text-[11px] mb-4">
        <div>
          <span class="text-stone-500 block">Declared Value:</span>
          <span class="font-bold text-stone-900">₹${order.total_amount}</span>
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

async function viewGeneratedCertificate(certId) {
  closeSuccessModal();
  switchTab("verifier");
  document.getElementById("cert-search-input").value = certId;
  verifyCertificateById(certId);
}

async function handleCertSearchSubmit(event) {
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

  try {
    const res = await fetch(`${API_BASE}/api/verify/${certId}`);
    if (!res.ok) throw new Error("Certificate not found or invalid.");
    const c = await res.json();

    container.innerHTML = `
      <div class="border-4 border-double border-amber-700/60 p-8 rounded-3xl bg-gradient-to-b from-amber-50/50 to-stone-50 shadow-xl max-w-2xl mx-auto text-stone-900 relative overflow-hidden">
        <!-- Watermark -->
        <div class="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
          <i data-lucide="award" class="w-96 h-96 text-amber-900"></i>
        </div>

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
            <span class="text-stone-500">Village Cluster & District:</span>
            <span class="font-bold text-stone-900">${c.village}, ${c.district}, Chhattisgarh</span>
          </div>
          <div class="flex justify-between">
            <span class="text-stone-500">Material Integrity:</span>
            <span class="font-bold text-emerald-800">${c.material}</span>
          </div>
        </div>

        <!-- Cryptographic Proof -->
        <div class="bg-stone-900 text-stone-300 p-3 rounded-xl font-mono text-[11px] mb-6 flex items-center justify-between">
          <div class="truncate mr-2">
            <span class="text-amber-400 block font-sans text-[10px] uppercase font-bold">Cryptographic Provenance Hash:</span>
            ${c.blockchain_hash}
          </div>
          <i data-lucide="check-circle" class="w-5 h-5 text-emerald-400 shrink-0"></i>
        </div>

        <div class="flex items-center justify-between text-xs text-stone-500 pt-3 border-t border-amber-200">
          <div>
            <p class="font-bold text-stone-800">Chhattisgarh Handicrafts Development Board</p>
            <p class="text-[10px]">Government of Chhattisgarh</p>
          </div>
          <div class="text-right">
            <p class="font-bold text-stone-800">Tribal Co-operative Marketing Federation</p>
            <p class="text-[10px]">TRIFED Ministry of Tribal Affairs</p>
          </div>
        </div>
      </div>
    `;
    lucide.createIcons();
  } catch (err) {
    container.innerHTML = `
      <div class="bg-red-50 border border-red-200 text-red-800 p-6 rounded-2xl max-w-md mx-auto text-center">
        <i data-lucide="alert-triangle" class="w-8 h-8 text-red-600 mx-auto mb-2"></i>
        <h4 class="font-bold text-base mb-1">Invalid or Unverified Certificate</h4>
        <p class="text-xs">No matching GI provenance record found for certificate ID "${certId}". Ensure the QR code was issued via the official AdivasiKala portal.</p>
      </div>
    `;
    lucide.createIcons();
  }
}

// ---------------- STATE & TRIFED ANALYTICS ----------------

async function loadAnalytics() {
  try {
    const res = await fetch(`${API_BASE}/api/admin/analytics`);
    state.analytics = await res.json();
    renderAnalytics();
  } catch (err) {
    console.error("Failed to load analytics:", err);
  }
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
          <p>Active Crafts Listed: <strong>${d.product_count}</strong></p>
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
    state.artisans = await res.json();
    
    // Update artisan wallet in artisan portal view
    if (state.artisans.length > 0) {
      const mainArtisan = state.artisans[0];
      const walletEl = document.getElementById("artisan-wallet-balance");
      const creditEl = document.getElementById("artisan-credit-score");
      if (walletEl) walletEl.textContent = `₹${mainArtisan.wallet_balance.toLocaleString()}`;
      if (creditEl) creditEl.textContent = mainArtisan.credit_score;
    }
  } catch (err) {
    console.error("Failed to load artisans:", err);
  }
}
