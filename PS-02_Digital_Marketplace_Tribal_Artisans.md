# SMART INDIA HACKATHON 2026
## Internal & State-Level Hackathon — Government Engineering College, Ambikapur
### Complete Standalone Problem Statement Specification

---

# Problem Statement ID: PS-02
## **Title: Digital Marketplace and Direct-to-Consumer (D2C) Ecosystem for Tribal Artisans of Chhattisgarh**

- **Track:** Track A — Chhattisgarh State-Level
- **Domain:** E-Commerce / Social Impact / GovTech / AI & Mobile
- **Target Beneficiaries:** Indigenous Tribal Artisans (Bastar, Surguja, Raigarh, Kondagaon, Kanker), Tribal Self-Help Groups (SHGs), Cooperatives (TRIFED / Shabari / Chhattisgarh Handicrafts Development Board), Global & Domestic Buyers.
- **Document Version:** 1.0 (Comprehensive Standalone Specification)

---

## 1. Executive Summary & Problem Background

### 1.1 Context
Chhattisgarh is home to rich, ancient tribal art traditions dating back over 4,000 years. The state's tribal communities produce world-renowned indigenous crafts, notably:
- **Dhokra / Bell Metal Craft** (Lost-wax bronze and brass casting of Bastar)
- **Loha Shilp** (Wrought iron craft made from recycled scrap and indigenous smelting)
- **Terracotta & Clay Art** (Votive terracotta pottery and traditional idols)
- **Bamboo Craft & Wood Carvings** (Tribal totems, home decor, utilities)
- **Kosa Silk & Handloom Weaving** (Tussar silk from Champa and Surguja)
- **Godna Art & Tribal Painting** (Traditional tattoo and canvas art)

Despite national and international acclaim, the grassroots artisans who preserve these traditions remain economically marginalized.

```
+-----------------------------------------------------------------------------------+
|                           CURRENT EXPLOITATIVE VALUE CHAIN                        |
|                                                                                   |
|  [ Tribal Artisan ]                                            [ End Buyer ]      |
|    Earns: ~15-25%                                                Pays: 100%       |
|          \                                                           /            |
|           --> [ Local Aggregator ] -> [ City Wholesaler ] -> [ Luxury Retailer ]  |
|                         (Takes 75-85% of total value)                             |
+-----------------------------------------------------------------------------------+
```

### 1.2 Core Challenges & Ground-Level Pain Points
1. **Middleman & Intermediary Exploitation:** Up to 70–85% of the final retail price is siphoned away by intermediaries, leaving artisans below sustainable wage levels.
2. **Linguistic & Digital Literacy Divide:** Most e-commerce portals require written English/Hindi fluency. Tribal artisans in remote belts (Bastar, Dantewada, Surguja) speak dialects such as **Chhattisgarhi, Gondi, Halbi, and Kudukh**, and struggle with complex app navigation.
3. **Geographical Isolation & Last-Mile Logistics:** Remote forest villages lack standard courier pickups, formalized pin-code mapping, and packaging resources.
4. **Lack of Fair Valuation & Price Opacity:** Artisans often sell intricate art at distress prices without calculating material costs, artisanal labor hours, and artistic exclusivity.
5. **Authenticity & Counterfeiting:** Machine-made and imitation handicrafts flood urban markets, diminishing the demand for genuine handmade artifacts certified with Geographical Indication (GI) tags.
6. **Financial Exclusion & Liquidity Crunch:** Delayed payments by trade middlemen create severe working capital shortages for raw materials (wax, brass, clay, charcoal).

---

## 2. Problem Statement Definition & Core Objectives

### 2.1 The Challenge
> **"Design, develop, and deploy an inclusive, voice-enabled, low-bandwidth digital marketplace that directly connects Chhattisgarh’s tribal artisans (bell metal, bamboo, terracotta, wrought iron, handloom) to domestic and global buyers with regional language support, algorithmic fair pricing, certificate of authenticity (GI tagging), and last-mile rural logistics integration."**

### 2.2 Core Objectives
- **Direct Market Access:** Eliminate unorganized intermediaries to ensure artisans retain $\ge 80\text{--}85\%$ of the product retail value.
- **Inclusive Accessibility:** Provide voice-assisted, icon-driven, multilingual onboarding in regional dialects.
- **Fair Pricing Intelligence:** Implement a transparent cost-plus-labor valuation model to prevent distress sales.
- **Provenance & Authenticity:** Provide digital certificates with QR code / NFC provenance linking to the artisan's story.
- **Integrated Last-Mile Logistics:** Partner with India Post (Dak Ghar Niryat Kendra) and rural hub networks for seamless pickup and delivery.

---

## 3. Target Stakeholders & User Personas

| Stakeholder Persona | Profile & Key Pain Point | Solution Module |
|---|---|---|
| **Tribal Artisan / SHG (e.g., Dhokra artisan from Bastar)** | Low digital literacy, speaks Chhattisgarhi/Halbi, limited smartphone connectivity, needs immediate payment. | Voice-assisted listing, audio-guided UI, offline mode, automated UPI/Direct Bank Transfer. |
| **Retail Buyer / Art Collector** | Urban/global, values authentic indigenous art, desires provenance verification, expects safe delivery. | Responsive web marketplace, 3D/AR craft view, artisan video story, transparent price breakdown. |
| **Institutional / B2B Buyer** | Corporate gifting, interior decorators, luxury hotels seeking bulk authentic craft orders. | Bulk quotation system, customized engraving requests, sample approval workflow. |
| **Village Level Entrepreneur (VLE) / CSC Operator** | Community facilitator at Gram Panchayat level helping multiple artisans catalog their crafts. | Cluster manager portal, bulk batch upload, localized packaging coordinator. |
| **Rural Logistics Coordinator (India Post / Local Couriers)** | Navigates remote rural pin codes and pickup points. | Waybill generation, geolocated pickup points, consolidated hub dispatch. |

---

## 4. Detailed System Features & Functional Modules

```mermaid
graph TD
    A[Tribal Artisan / SHG] -->|Voice / Dialect Input| B(Artisan Mobile App / PWA)
    B -->|AI Image Cleanup & Voice Metadata| C{Core Backend Platform}
    
    D[Fair Pricing Engine] --> C
    E[GI Tag & Provenance Registry] --> C
    F[India Post / Logistics Gateway] --> C
    G[Escrow & Direct Payment System] --> C
    
    C --> H[Buyer Web & Mobile Marketplace]
    H -->|Orders & Payments| G
    H -->|Delivery Tracking| F
    
    C --> I[Govt / TRIFED Admin Dashboard]
```

### Module 1: Multilingual, Voice-First Artisan Interface (Mobile / PWA)
- **Regional Dialect Speech-to-Listing:** Artisans speak in **Chhattisgarhi, Gondi, Halbi, or Hindi** to describe their craft (*e.g., "यह 2 किलो का बस्तर ढोकरा नंदी बैल है, बनाने में 4 दिन लगे"*). AI converts audio to structured product listings.
- **Audio-Visual & Iconographic UI:** High-contrast, visual icons with spoken audio prompts for non-literate artisans.
- **Offline-First Synchronization:** Allows artisans to take photos and record audio descriptions without cellular data; queues and auto-syncs when connectivity is detected.
- **Assisted Mode:** Single-screen switch for SHG leaders or CSC operators to manage listings for a cluster of 15–20 village artisans.

### Module 2: AI-Driven Fair Pricing & Valuation Engine
- **Transparent Cost Model:**
  $$\text{Fair Price} = \text{Raw Material Cost} + (\text{Craft Hours} \times \text{Skill Wage Rate}) + \text{Artistic Complexity Markup} + \text{Logistics \& Packaging}$$
- **Fair Price Advisory:** Advises the artisan on real-time market value to prevent underpricing.
- **Radical Transparency for Buyers:** Displays an infographic price breakdown on the product page showing that **85%+ goes directly to the artisan**.

### Module 3: Authenticity, GI Tagging & Cultural Storytelling
- **Digital Authenticity Certificate:** Unique tamper-proof digital certificate (QR-code based) verifying genuine handicraft, cluster origin, and artisan identity.
- **Artisan Storytelling:** Embedded 30-second video/audio snippet and photo of the maker, highlighting the cultural significance of the motif (e.g., Maria tribal dancing figures, Tree of Life).
- **3D / AR Preview:** Allows buyers to place terracotta lamps or Dhokra artifacts virtually on their tables or walls before purchasing.

### Module 4: Integrated Rural Logistics & Last-Mile Tracking
- **Rural Pickup Routing:** Pinpoints village cluster collection points (Gram Panchayat or Anganwadi hub) for India Post or hyper-local rural courier vans.
- **AI Packaging Assistant:** Uses the smartphone camera to estimate craft dimensions and suggests optimal packaging boxes and bubble wrapping to prevent transit damage.
- **Automated Waybill & Shipping Label Generation:** Generates regional language and standard barcode labels printable at local CSCs.
- **WhatsApp & SMS Milestones:** Automated push notifications in regional languages at each dispatch stage (*"Aapka Nandi parcel Raipur hub pahunch gaya hai"*).

### Module 5: Financial Inclusion & Direct Escrow Payouts
- **Secure Escrow Protection:** Buyer payment is held in escrow upon order placement; raw material advance (20–30%) can be released to the artisan upfront.
- **Direct Payout (DBT / UPI / Jan Dhan):** Remainder payment automatically disbursed via Aadhaar-enabled Payment System (AePS), UPI, or Direct Bank Transfer within 24 hours of delivery.
- **Micro-Credit & History Scorecard:** Artisans build a verified production track record that can be used for collateral-free micro-loans under schemes like PM-VIKAS and MUDRA.

### Module 6: Institutional & Government Administration Portal
- **Cluster & Regional Heatmaps:** Dashboard for the Department of Village Industries, TRIFED, and CSVTU tracking craft production, sales volume, and artisan earnings across districts.
- **Inventory & Raw Material Collective Request:** Artisans can place group requests for raw brass, clay, or timber at subsidized rates.

---

## 5. Technical Architecture & Recommended Tech Stack

```
+-----------------------------------------------------------------------------------+
|                               SYSTEM ARCHITECTURE                                 |
+-----------------------------------------------------------------------------------+
| [ FRONTEND LAYER ]                                                                |
|  - Artisan App: Flutter / React Native / PWA (Offline SQLite, Voice UI, i18n)      |
|  - Buyer Portal: Next.js (React) + Tailwind CSS + Three.js / WebXR (AR View)      |
|  - Admin Dashboard: React / Vite + Recharts + Leaflet.js (GIS Mapping)            |
+-----------------------------------------------------------------------------------+
| [ AI & SPEECH INTELLIGENCE LAYER ]                                                |
|  - Speech Recognition (ASR): Bhashini API / Whisper / Google Speech (Dialects)   |
|  - NLP & Translation: Bhashini IndicTrans / HuggingFace Transformers              |
|  - Image Optimization & Auto-Tagging: Cloudinary / OpenCV / MobileNet             |
+-----------------------------------------------------------------------------------+
| [ BACKEND & BUSINESS LOGIC LAYER ]                                                |
|  - API Gateway & Server: Node.js (Express / Fastify) OR Python (FastAPI)         |
|  - Fair Pricing Service: Python Rule & Pricing Engine                             |
|  - Notification Service: Twilio / WhatsApp Business API / Gupshup                |
+-----------------------------------------------------------------------------------+
| [ DATA & STORAGE LAYER ]                                                          |
|  - Primary DB: PostgreSQL / MongoDB                                               |
|  - Caching & Queues: Redis / RabbitMQ                                             |
|  - Object Storage: AWS S3 / Cloudflare R2 / Supabase Storage (Audio/Images/Video)  |
|  - Local Database (Artisan): SQLite / WatermelonDB / PouchDB                      |
+-----------------------------------------------------------------------------------+
| [ EXTERNAL INTEGRATIONS ]                                                         |
|  - Payment Gateway: Razorpay / Cashfree (UPI, Cards, Escrow)                      |
|  - Logistics API: India Post API / Shiprocket / Delhivery                         |
|  - Identity & KYC: DigiLocker / Aadhaar / PM-Jan Dhan integration                 |
+-----------------------------------------------------------------------------------+
```

---

## 6. Hackathon Implementation & Evaluation Roadmap

### 6.1 10-Minute Presentation & Demo Breakdown (As per Hackathon Guidelines)
- **Time Allocated:** 10 minutes (4 min Presentation + 3 min Live Demo + 3 min Jury Q&A)

```
[ 0:00 - 4:00 ] PRESENTATION (4 Minutes)
  ├── 0:00-1:00 : Problem context in Bastar & Surguja, intermediary exploitation data.
  ├── 1:00-2:30 : Core Solution: Voice-first artisan onboarding, Fair Pricing, Provenance.
  └── 2:30-4:00 : System Architecture, business viability, and state-wide scalability.

[ 4:00 - 7:00 ] LIVE DEMO (3 Minutes)
  ├── 4:00-5:00 : Artisan Journey — Speak in Chhattisgarhi/Hindi -> Auto product listing with photo.
  ├── 5:00-6:00 : Buyer Journey — Marketplace discovery, AR preview, Fair Price breakdown view.
  └── 6:00-7:00 : Order Placement & Escrow -> Direct UPI payout trigger + India Post Waybill.

[ 7:00 - 10:00 ] JURY Q&A (3 Minutes)
  └── Defend technical soundess, dialect accuracy, offline handling, and rural logistics.
```

### 6.2 Alignment with Official Evaluation Criteria (100 Points Total)

| Evaluation Criterion | Max Score | Key Focus Areas for Maximum Marks |
|---|:---:|---|
| **1. Innovation & Originality** | **20%** | Dialect-first voice listing (Bhashini/Whisper), dynamic fair-pricing calculator, tamper-evident digital GI provenance certificates, and AR craft placement. |
| **2. Technical Implementation** | **25%** | Robust multi-platform build (PWA/Mobile + Web), offline synchronization, clean microservices/REST APIs, secure payment escrow, and logistics API integration. |
| **3. Relevance to Problem Statement** | **20%** | Direct focus on Chhattisgarh's unique crafts (Dhokra, Terracotta, Bamboo, Wrought iron) and solving genuine local supply chain bottlenecks. |
| **4. Working Demo / Prototype** | **20%** | End-to-end working flow (Voice listing $\to$ catalog appearance $\to$ buyer checkout $\to$ simulated SMS tracking $\to$ payout). |
| **5. Presentation & Q&A** | **15%** | Structured slide deck, clear social impact metrics, domain knowledge of tribal economy, and prompt technical answers. |

---

## 7. Key Impact Metrics & Success Indicators

1. **Artisan Income Increase:** Direct transition from $15\text{--}25\%$ realization to $\ge 80\%$ realization per unit sold.
2. **Onboarding Speed:** An artisan can list a product in under 60 seconds using only voice and camera.
3. **Preservation of Endangered Motifs:** Digital archiving of thousands of traditional tribal designs with creator attribution.
4. **Export Readiness:** Integration with Dak Ghar Niryat Kendras (DNKs) enabling remote artisans to fulfill international orders directly.

---

## 8. Summary Checklist for Participating Teams
- [ ] Dedicated Artisan View with Chhattisgarhi / Hindi voice input.
- [ ] Working Fair Price calculation widget visible on product pages.
- [ ] Functional E-Commerce Buyer Catalog with Cart, Checkout, and QR Certificate.
- [ ] Simulated Logistics tracking screen (Waybill generation & SMS alert).
- [ ] Direct Bank / UPI mock disbursement confirmation.
- [ ] Offline fallback data prepared for the live demo on August 22, 2026.
