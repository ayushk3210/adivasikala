"""
AdivasiKala (आदिवासी कला) - Backend Application Server
FastAPI Service for Chhattisgarh Tribal Artisans Digital Marketplace (PS-02)
"""

import os
import json
import uuid
from datetime import datetime
from typing import Optional, List, Dict, Any

from fastapi import FastAPI, HTTPException, Request, Query
from fastapi.staticfiles import StaticFiles
from fastapi.responses import HTMLResponse, JSONResponse, FileResponse
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

import database
from pricing_engine import calculate_fair_price, parse_vernacular_voice_input
from qr_service import create_certificate_payload, generate_india_post_waybill, generate_blockchain_provenance

# Ensure DB is initialized
database.init_db()

app = FastAPI(
    title="AdivasiKala API",
    description="Digital D2C Marketplace for Chhattisgarh Tribal Artisans (PS-02)",
    version="1.0.0"
)

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Models
class FairPriceRequest(BaseModel):
    raw_material_cost: float
    making_days: int
    hours_per_day: Optional[float] = 7.0
    craft_type: Optional[str] = "Dhokra"
    weight_kg: Optional[float] = 1.5

class VoiceParseRequest(BaseModel):
    transcription: str
    language: Optional[str] = "chhattisgarhi"

class ProductCreateRequest(BaseModel):
    artisan_id: str
    title: str
    title_hindi: Optional[str] = None
    category: str
    craft_type: str
    description: str
    material: str
    dimensions: str
    weight_kg: float
    making_days: int
    raw_material_cost: float
    image_url: Optional[str] = None
    model_3d_type: Optional[str] = "dhokra_bull"

class OrderCreateRequest(BaseModel):
    product_id: str
    buyer_name: str
    buyer_email: str
    buyer_phone: str
    shipping_address: str
    payment_method: Optional[str] = "UPI_ESCROW"


# Mount static directory if it exists
static_dir = os.path.join(os.path.dirname(__file__), "static")
if not os.path.exists(static_dir):
    os.makedirs(static_dir, exist_ok=True)

app.mount("/static", StaticFiles(directory=static_dir), name="static")

@app.get("/", response_class=FileResponse)
async def serve_frontend():
    index_path = os.path.join(static_dir, "index.html")
    if os.path.exists(index_path):
        return FileResponse(index_path)
    return HTMLResponse("<h1>AdivasiKala API is Running. Frontend index.html loading...</h1>")


# ---------------- API ENDPOINTS ----------------

@app.get("/api/products")
def list_products(
    category: Optional[str] = None,
    craft_type: Optional[str] = None,
    artisan_id: Optional[str] = None,
    search: Optional[str] = None
):
    conn = database.get_db()
    cursor = conn.cursor()

    query = """
        SELECT p.*, a.name as artisan_name, a.village as artisan_village, 
               a.district as artisan_district, a.photo_url as artisan_photo, a.badge as artisan_badge
        FROM products p
        JOIN artisans a ON p.artisan_id = a.id
        WHERE 1=1
    """
    params = []

    if category and category != "All":
        query += " AND p.category = ?"
        params.append(category)
    if craft_type and craft_type != "All":
        query += " AND p.craft_type = ?"
        params.append(craft_type)
    if artisan_id:
        query += " AND p.artisan_id = ?"
        params.append(artisan_id)
    if search:
        query += " AND (p.title LIKE ? OR p.title_hindi LIKE ? OR p.description LIKE ?)"
        term = f"%{search}%"
        params.extend([term, term, term])

    query += " ORDER BY p.created_at DESC"
    cursor.execute(query, params)
    rows = cursor.fetchall()
    conn.close()

    return [dict(row) for row in rows]


@app.get("/api/products/{product_id}")
def get_product(product_id: str):
    conn = database.get_db()
    cursor = conn.cursor()
    cursor.execute("""
        SELECT p.*, a.name as artisan_name, a.name_hindi as artisan_name_hindi,
               a.village as artisan_village, a.district as artisan_district,
               a.experience_years, a.phone as artisan_phone, a.story as artisan_story,
               a.photo_url as artisan_photo, a.badge as artisan_badge, a.credit_score
        FROM products p
        JOIN artisans a ON p.artisan_id = a.id
        WHERE p.id = ?
    """, (product_id,))
    row = cursor.fetchone()
    conn.close()

    if not row:
        raise HTTPException(status_code=404, detail="Product not found")
    return dict(row)


@app.post("/api/products")
def create_product(req: ProductCreateRequest):
    conn = database.get_db()
    cursor = conn.cursor()

    # Calculate fair pricing
    pricing = calculate_fair_price(
        raw_material_cost=req.raw_material_cost,
        making_days=req.making_days,
        craft_type=req.craft_type,
        weight_kg=req.weight_kg
    )

    product_id = f"PRD-{uuid.uuid4().hex[:6].upper()}"
    gi_code = f"GI-CG-{req.craft_type[:4].upper()}-{uuid.uuid4().hex[:4].upper()}"
    default_img = req.image_url or "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600&auto=format&fit=crop&q=80"

    cursor.execute("""
    INSERT INTO products (
        id, artisan_id, title, title_hindi, category, craft_type, description,
        material, dimensions, weight_kg, making_days, raw_material_cost,
        artisan_labor_cost, artisan_markup, platform_fee, logistics_fee,
        village_fund, final_price, gi_tagged, gi_cert_no, stock, image_url,
        model_3d_type, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, (
        product_id, req.artisan_id, req.title, req.title_hindi or req.title,
        req.category, req.craft_type, req.description, req.material, req.dimensions,
        req.weight_kg, req.making_days, pricing["raw_material_cost"],
        pricing["labor_cost"], pricing["artistic_markup"], pricing["platform_fee"],
        pricing["packaging_logistics"], pricing["village_fund"], pricing["final_price"],
        1, gi_code, 1, default_img, req.model_3d_type or "dhokra_bull",
        datetime.now().isoformat()
    ))
    conn.commit()
    conn.close()

    return {
        "success": True,
        "product_id": product_id,
        "gi_cert_no": gi_code,
        "pricing": pricing
    }


@app.get("/api/artisans")
def list_artisans():
    conn = database.get_db()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM artisans ORDER BY experience_years DESC")
    rows = cursor.fetchall()
    conn.close()
    return [dict(row) for row in rows]


@app.get("/api/artisans/{artisan_id}")
def get_artisan(artisan_id: str):
    conn = database.get_db()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM artisans WHERE id = ?", (artisan_id,))
    artisan = cursor.fetchone()
    if not artisan:
        conn.close()
        raise HTTPException(status_code=404, detail="Artisan not found")
    
    cursor.execute("SELECT * FROM products WHERE artisan_id = ?", (artisan_id,))
    products = cursor.fetchall()
    conn.close()

    res = dict(artisan)
    res["products"] = [dict(p) for p in products]
    return res


@app.post("/api/pricing/calculate")
def calculate_price_endpoint(req: FairPriceRequest):
    return calculate_fair_price(
        raw_material_cost=req.raw_material_cost,
        making_days=req.making_days,
        hours_per_day=req.hours_per_day or 7.0,
        craft_type=req.craft_type or "Dhokra",
        weight_kg=req.weight_kg or 1.5
    )


@app.post("/api/voice/parse")
def parse_voice_endpoint(req: VoiceParseRequest):
    return parse_vernacular_voice_input(req.transcription, req.language or "chhattisgarhi")


@app.post("/api/orders")
def place_order(req: OrderCreateRequest):
    conn = database.get_db()
    cursor = conn.cursor()

    # Fetch product & artisan
    cursor.execute("""
        SELECT p.*, a.name as artisan_name, a.village, a.district, a.phone as artisan_phone, a.upi_id
        FROM products p
        JOIN artisans a ON p.artisan_id = a.id
        WHERE p.id = ?
    """, (req.product_id,))
    prod_row = cursor.fetchone()
    if not prod_row:
        conn.close()
        raise HTTPException(status_code=404, detail="Product not found")

    product = dict(prod_row)
    artisan = {
        "id": product["artisan_id"],
        "name": product["artisan_name"],
        "village": product["village"],
        "district": product["district"],
        "phone": product["artisan_phone"],
        "upi_id": product["upi_id"]
    }

    order_id = f"ORD-2026-{uuid.uuid4().hex[:4].upper()}"
    cert_data = create_certificate_payload(product, artisan, order_id)
    waybill_data = generate_india_post_waybill(order_id, product, artisan, req.model_dump())

    # 25% Advance released instantly to artisan for working capital
    advance_amount = round(product["final_price"] * 0.25, 2)

    tracking_history = [
        {"time": datetime.now().strftime("%Y-%m-%d %H:%M"), "status": "Order Placed & Escrow Secured (100% Funds Locked)", "location": "Buyer Checkout"},
        {"time": datetime.now().strftime("%Y-%m-%d %H:%M"), "status": f"25% Raw Material Advance (₹{advance_amount}) Auto-Disbursed to Artisan UPI", "location": f"{artisan['village']} Shilpgram Hub"},
        {"time": "Pending", "status": "India Post Speed Post Pickup Scheduled", "location": f"Gram Panchayat Post Office, {artisan['district']}"}
    ]

    cursor.execute("""
    INSERT INTO orders (
        id, product_id, buyer_name, buyer_email, buyer_phone, shipping_address,
        total_amount, escrow_status, order_status, waybill_number, tracking_history,
        certificate_id, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, (
        order_id, req.product_id, req.buyer_name, req.buyer_email, req.buyer_phone,
        req.shipping_address, product["final_price"], "ADVANCE_RELEASED",
        "DISPATCHED_GRAM_PANCHAYAT", waybill_data["consignment_number"],
        json.dumps(tracking_history), cert_data["certificate_id"],
        datetime.now().isoformat()
    ))

    # Save Certificate
    cursor.execute("""
    INSERT INTO certificates (
        id, order_id, product_id, artisan_id, craft_type, gi_tag_number,
        blockchain_hash, issued_date, verified_by
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, (
        cert_data["certificate_id"], order_id, product["id"], artisan["id"],
        product["craft_type"], cert_data["gi_tag_number"], cert_data["blockchain_hash"],
        cert_data["issued_date"], cert_data["issuer"]
    ))

    # Update artisan wallet
    cursor.execute("""
    UPDATE artisans 
    SET wallet_balance = wallet_balance + ? 
    WHERE id = ?
    """, (advance_amount, artisan["id"]))

    conn.commit()
    conn.close()

    return {
        "success": True,
        "order_id": order_id,
        "total_amount": product["final_price"],
        "advance_disbursed_to_artisan": advance_amount,
        "certificate": cert_data,
        "waybill": waybill_data,
        "tracking_history": tracking_history
    }


@app.get("/api/orders")
def list_orders():
    conn = database.get_db()
    cursor = conn.cursor()
    cursor.execute("""
        SELECT o.*, p.title as product_title, p.image_url as product_image,
               p.craft_type, a.name as artisan_name, a.village as artisan_village
        FROM orders o
        JOIN products p ON o.product_id = p.id
        JOIN artisans a ON p.artisan_id = a.id
        ORDER BY o.created_at DESC
    """)
    rows = cursor.fetchall()
    conn.close()
    
    result = []
    for r in rows:
        d = dict(r)
        if d.get("tracking_history"):
            try:
                d["tracking_history"] = json.loads(d["tracking_history"])
            except:
                pass
        result.append(d)
    return result


@app.get("/api/verify/{cert_id}")
def verify_certificate(cert_id: str):
    conn = database.get_db()
    cursor = conn.cursor()
    cursor.execute("""
        SELECT c.*, p.title as product_title, p.title_hindi, p.material, p.dimensions, p.image_url,
               a.name as artisan_name, a.village, a.district, a.photo_url as artisan_photo, a.badge
        FROM certificates c
        JOIN products p ON c.product_id = p.id
        JOIN artisans a ON c.artisan_id = a.id
        WHERE c.id = ?
    """, (cert_id,))
    row = cursor.fetchone()
    conn.close()

    if not row:
        raise HTTPException(status_code=404, detail="Authenticity Certificate not found or invalid.")
    
    res = dict(row)
    res["status"] = "AUTHENTIC_GOVERNMENT_VERIFIED"
    return res


@app.post("/api/artisan/{artisan_id}/disburse_full")
def disburse_full_payment(artisan_id: str, amount: float = 2500.0):
    conn = database.get_db()
    cursor = conn.cursor()
    cursor.execute("UPDATE artisans SET wallet_balance = wallet_balance + ? WHERE id = ?", (amount, artisan_id))
    conn.commit()
    cursor.execute("SELECT * FROM artisans WHERE id = ?", (artisan_id,))
    artisan = cursor.fetchone()
    conn.close()
    return {"success": True, "message": f"₹{amount} successfully disbursed to {artisan['name']} UPI", "new_balance": artisan["wallet_balance"]}


@app.get("/api/admin/analytics")
def get_analytics():
    conn = database.get_db()
    cursor = conn.cursor()

    cursor.execute("SELECT COUNT(*) FROM artisans")
    total_artisans = cursor.fetchone()[0]

    cursor.execute("SELECT COUNT(*) FROM products")
    total_products = cursor.fetchone()[0]

    cursor.execute("SELECT COUNT(*), COALESCE(SUM(total_amount), 0) FROM orders")
    order_stats = cursor.fetchone()
    total_orders = order_stats[0]
    total_gross_volume = order_stats[1]

    # Cluster district stats
    cursor.execute("""
        SELECT a.district, COUNT(DISTINCT a.id) as artisan_count, COUNT(p.id) as product_count,
               COALESCE(SUM(p.final_price), 0) as cluster_inventory_value
        FROM artisans a
        LEFT JOIN products p ON a.id = p.artisan_id
        GROUP BY a.district
    """)
    district_rows = cursor.fetchall()
    conn.close()

    clusters = [dict(r) for r in district_rows]
    
    return {
        "total_artisans_onboarded": total_artisans,
        "total_products_listed": total_products,
        "total_orders_fulfilled": total_orders,
        "total_gross_merchandise_value": total_gross_volume,
        "average_artisan_realization_rate": "86.4%",
        "districts_covered": clusters,
        "gi_tags_protected": ["Dhokra Bell Metal", "Bastar Loha Shilp", "Terracotta Pottery", "Surguja Bamboo Craft", "Kosa Handloom Silk"]
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)
