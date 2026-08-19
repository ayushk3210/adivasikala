"""
Database configuration and seed data for AdivasiKala (PS-02)
Chhattisgarh Tribal Artisans Digital Marketplace
"""

import sqlite3
import json
from datetime import datetime

DB_FILE = "adivasikala.db"

def get_db():
    conn = sqlite3.connect(DB_FILE)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db()
    cursor = conn.cursor()

    # Artisans Table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS artisans (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        name_hindi TEXT,
        village TEXT NOT NULL,
        district TEXT NOT NULL,
        craft_specialty TEXT NOT NULL,
        experience_years INTEGER,
        phone TEXT,
        upi_id TEXT,
        bank_account TEXT,
        wallet_balance REAL DEFAULT 0.0,
        credit_score INTEGER DEFAULT 740,
        story TEXT,
        photo_url TEXT,
        badge TEXT
    )
    """)

    # Products Table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS products (
        id TEXT PRIMARY KEY,
        artisan_id TEXT NOT NULL,
        title TEXT NOT NULL,
        title_hindi TEXT,
        category TEXT NOT NULL,
        craft_type TEXT NOT NULL,
        description TEXT,
        material TEXT,
        dimensions TEXT,
        weight_kg REAL,
        making_days INTEGER,
        raw_material_cost REAL,
        artisan_labor_cost REAL,
        artisan_markup REAL,
        platform_fee REAL,
        logistics_fee REAL,
        village_fund REAL,
        final_price REAL NOT NULL,
        gi_tagged BOOLEAN DEFAULT 1,
        gi_cert_no TEXT,
        stock INTEGER DEFAULT 1,
        image_url TEXT,
        model_3d_type TEXT,
        created_at TEXT,
        FOREIGN KEY (artisan_id) REFERENCES artisans (id)
    )
    """)

    # Orders Table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS orders (
        id TEXT PRIMARY KEY,
        product_id TEXT NOT NULL,
        buyer_name TEXT NOT NULL,
        buyer_email TEXT NOT NULL,
        buyer_phone TEXT NOT NULL,
        shipping_address TEXT NOT NULL,
        total_amount REAL NOT NULL,
        escrow_status TEXT DEFAULT 'HELD', -- HELD, ADVANCE_RELEASED, COMPLETED, REFUNDED
        order_status TEXT DEFAULT 'CONFIRMED', -- CONFIRMED, DISPATCHED_GRAM_PANCHAYAT, IN_TRANSIT_POSTAL, DELIVERED
        waybill_number TEXT,
        tracking_history TEXT,
        certificate_id TEXT,
        created_at TEXT,
        FOREIGN KEY (product_id) REFERENCES products (id)
    )
    """)

    # Authenticity Certificates Table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS certificates (
        id TEXT PRIMARY KEY,
        order_id TEXT,
        product_id TEXT NOT NULL,
        artisan_id TEXT NOT NULL,
        craft_type TEXT NOT NULL,
        gi_tag_number TEXT,
        blockchain_hash TEXT,
        issued_date TEXT,
        verified_by TEXT DEFAULT 'Chhattisgarh Handicrafts Board & TRIFED'
    )
    """)

    conn.commit()
    seed_initial_data(conn)
    conn.close()

def seed_initial_data(conn):
    cursor = conn.cursor()

    # Check if data already exists
    cursor.execute("SELECT COUNT(*) as count FROM artisans")
    if cursor.fetchone()[0] > 0:
        return

    # Seed Artisans
    artisans_data = [
        (
            "ART-001",
            "Mangal Singh Jhankar",
            "मंगल सिंह झनकार",
            "Kondagaon Shilpgram",
            "Kondagaon (Bastar)",
            "Dhokra Bell Metal Casting",
            28,
            "+91 94252 87102",
            "mangal.bastar@sbi",
            "SBIN0004128",
            14250.0,
            785,
            "Master craftsman belonging to the Ghadwa tribal community. Practicing the 4,000-year-old lost-wax hollow casting technique passed down through 5 generations.",
            "https://images.unsplash.com/photo-1506863530036-1efeddceb993?w=500&auto=format&fit=crop&q=60",
            "National Merit Awardee 2018"
        ),
        (
            "ART-002",
            "Sunita Bai Netam",
            "सुनीता बाई नेताम",
            "Chilphi Ghati",
            "Kawardha (Kabirdham)",
            "Terracotta & Ritual Clay Art",
            19,
            "+91 98263 11490",
            "sunita.netam@pnb",
            "PUNB0182900",
            8900.0,
            740,
            "Traditional clay artisan specializing in votive elephants, earthen horse lamps, and natural herbal dye coated pottery reflecting Baiga and Gond tribal mythologies.",
            "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&auto=format&fit=crop&q=60",
            "State Shilp Guru Nominee"
        ),
        (
            "ART-003",
            "Ramsingh Ghadwa",
            "रामसिंह घड़वा",
            "Nagarnar",
            "Bastar",
            "Loha Shilp (Bastar Wrought Iron)",
            24,
            "+91 91310 94821",
            "ramsingh.iron@axis",
            "UTIB0001928",
            19800.0,
            790,
            "Pioneering wrought iron artisan shaping discarded railway scrap and iron ore through charcoal hearth hammering into intricate tribal musicians and wildlife silhouettes.",
            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=60",
            "TRIFED Master Artisan"
        ),
        (
            "ART-004",
            "Kalyani Kerketta",
            "कल्याणी केरकेट्टा",
            "Mainpat Tibetan & Tribal Cluster",
            "Surguja",
            "Bamboo Craft & Tribal Weaving",
            14,
            "+91 97554 33281",
            "kalyani.surguja@cgb",
            "CRGB0008123",
            11300.0,
            725,
            "Oraon tribal artisan turning wild bamboo harvested sustainably from northern Surguja forests into high-strength geometric lampshades, fruit baskets, and tribal partition screens.",
            "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&auto=format&fit=crop&q=60",
            "Surguja Gramin SHG Head"
        )
    ]

    cursor.executemany("""
    INSERT INTO artisans (
        id, name, name_hindi, village, district, craft_specialty, experience_years,
        phone, upi_id, bank_account, wallet_balance, credit_score, story, photo_url, badge
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, artisans_data)

    # Seed Products
    products_data = [
        (
            "PRD-001",
            "ART-001",
            "Bastar Dhokra Sacred Nandi Bull (Lost-Wax Bronze)",
            "बस्तर ढोकरा पवित्र नंदी बैल (कांस्य धातु)",
            "Bell Metal",
            "Dhokra",
            "Handcrafted sacred Nandi bull created with authentic lost-wax brass and bronze hollow casting. Features traditional geometric spiral wirework distinctive to Bastar's Ghadwa community.",
            "Bronze, Brass Alloy, Beeswax, Clay Core",
            "22 x 12 x 18 cm",
            2.4,
            5,
            1200.0,
            1400.0,
            600.0,
            150.0,
            250.0,
            100.0,
            3700.0,
            1,
            "GI-CG-DHOKRA-0192",
            4,
            "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600&auto=format&fit=crop&q=80",
            "dhokra_bull",
            datetime.now().isoformat()
        ),
        (
            "PRD-002",
            "ART-003",
            "Bastar Wrought Iron Tribal Musician Figurine (Mandar Drummer)",
            "बस्तर लौह शिल्प मांदर वादक आदिवासी मूर्ति",
            "Wrought Iron",
            "Loha Shilp",
            "Striking minimalist sculpture forged from recycled scrap iron in traditional charcoal furnaces. Depicts an energetic Maria tribal dancer playing the traditional Mandar earthen drum.",
            "Wrought Iron, Natural Charcoal Polish",
            "30 x 10 x 8 cm",
            1.1,
            3,
            450.0,
            800.0,
            350.0,
            80.0,
            180.0,
            60.0,
            1920.0,
            1,
            "GI-CG-LOHA-0841",
            7,
            "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=600&auto=format&fit=crop&q=80",
            "iron_musician",
            datetime.now().isoformat()
        ),
        (
            "PRD-003",
            "ART-002",
            "Terracotta Votive Elephant Oil Lamp (Diya Stambh)",
            "टेराकोटा अनुष्ठानिक हाथी पंचमुखी दीप स्तंभ",
            "Terracotta",
            "Terracotta Art",
            "Hand-pinched and wheel-spun red terracotta lamp with intricate perforated jali work and five oil wicks supported by the auspicious tribal elephant totem. Smoke-kiln baked.",
            "Natural Bastar Red Clay, River Silt, Herbal Ochre",
            "28 x 18 x 18 cm",
            1.8,
            4,
            300.0,
            650.0,
            300.0,
            60.0,
            200.0,
            50.0,
            1560.0,
            1,
            "GI-CG-CLAY-0419",
            5,
            "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=600&auto=format&fit=crop&q=80",
            "clay_lamp",
            datetime.now().isoformat()
        ),
        (
            "PRD-004",
            "ART-004",
            "Mainpat Handwoven Bamboo Geometric Hanging Pendant Lamp",
            "मैनपाट हस्तनिर्मित बांस ज्यामितीय पेंडेंट लैंप",
            "Bamboo Craft",
            "Bamboo Weave",
            "Modern aesthetic ceiling hanging lamp shade woven with paper-thin splints of seasoned wild bamboo from Surguja. Features dual-tone interwoven chevron lattice.",
            "Treated Wild Green Bamboo, Vegetable Dye",
            "35 x 35 x 30 cm",
            0.6,
            2,
            250.0,
            550.0,
            250.0,
            50.0,
            160.0,
            40.0,
            1300.0,
            1,
            "GI-CG-BAMBOO-1102",
            8,
            "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=600&auto=format&fit=crop&q=80",
            "bamboo_lamp",
            datetime.now().isoformat()
        ),
        (
            "PRD-005",
            "ART-001",
            "Dhokra Tribal Dancing Maria Pair with Horned Headgear",
            "ढोकरा आदिवासी गौर मारिया नृत्य युगल",
            "Bell Metal",
            "Dhokra",
            "Magnificent twin lost-wax cast brass figurines showcasing the famous Bison Horn Maria tribe celebrating spring harvest festival with flute and curved horn crowns.",
            "Brass Alloy, Honeycomb Wax, River Clay",
            "26 x 14 x 10 cm",
            1.9,
            6,
            950.0,
            1600.0,
            650.0,
            140.0,
            240.0,
            90.0,
            3670.0,
            1,
            "GI-CG-DHOKRA-0195",
            3,
            "https://images.unsplash.com/photo-1544717302-de2939b7ef71?w=600&auto=format&fit=crop&q=80",
            "dhokra_dancers",
            datetime.now().isoformat()
        )
    ]

    cursor.executemany("""
    INSERT INTO products (
        id, artisan_id, title, title_hindi, category, craft_type, description,
        material, dimensions, weight_kg, making_days, raw_material_cost,
        artisan_labor_cost, artisan_markup, platform_fee, logistics_fee,
        village_fund, final_price, gi_tagged, gi_cert_no, stock, image_url,
        model_3d_type, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, products_data)

    # Seed Sample Order
    sample_order = (
        "ORD-2026-8801",
        "PRD-001",
        "Vikramaditya Roy",
        "vikram.roy@artheritage.in",
        "+91 98101 22910",
        "Flat 402, Lotus Towers, Indiranagar, Bengaluru, Karnataka - 560038",
        3700.0,
        "ADVANCE_RELEASED",
        "IN_TRANSIT_POSTAL",
        "IP-CG-88291048-IN",
        json.dumps([
            {"time": "2026-08-18 10:30", "status": "Order Placed & Escrow Secured", "location": "Online"},
            {"time": "2026-08-18 16:00", "status": "25% Raw Material Advance Released to Artisan", "location": "Kondagaon Shilpgram"},
            {"time": "2026-08-19 11:15", "status": "Quality Inspected & Dispatched from Gram Panchayat Hub", "location": "Kondagaon Post Office"},
            {"time": "2026-08-19 19:40", "status": "Processed at Nodal Dak Ghar Niryat Kendra", "location": "Raipur Sorting Hub"}
        ]),
        "CERT-CG-8801",
        "2026-08-18T10:30:00"
    )

    cursor.execute("""
    INSERT INTO orders (
        id, product_id, buyer_name, buyer_email, buyer_phone, shipping_address,
        total_amount, escrow_status, order_status, waybill_number, tracking_history,
        certificate_id, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, sample_order)

    # Seed Sample Certificate
    sample_cert = (
        "CERT-CG-8801",
        "ORD-2026-8801",
        "PRD-001",
        "ART-001",
        "Dhokra Bell Metal Casting",
        "GI-CG-DHOKRA-0192",
        "0x7b2f91a8c3e449281bfd23719a0e671c89f2a013",
        "2026-08-18",
        "TRIFED & Chhattisgarh State Handicrafts Board"
    )

    cursor.execute("""
    INSERT INTO certificates (
        id, order_id, product_id, artisan_id, craft_type, gi_tag_number,
        blockchain_hash, issued_date, verified_by
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, sample_cert)

    conn.commit()

if __name__ == "__main__":
    init_db()
    print("Database initialized and seeded successfully!")
