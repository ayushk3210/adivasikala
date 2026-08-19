"""
Verification test script for AdivasiKala (PS-02) endpoints
"""

import sys
import io

# Fix Windows console utf-8 encoding for unicode characters
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

from fastapi.testclient import TestClient
from main import app

client = TestClient(app)

def test_endpoints():
    print("Testing GET / ...")
    r = client.get("/")
    assert r.status_code == 200
    print("GET / OK")

    print("Testing GET /api/products ...")
    r = client.get("/api/products")
    assert r.status_code == 200
    products = r.json()
    assert len(products) >= 5
    print(f"Products count: {len(products)} OK")

    print("Testing GET /api/artisans ...")
    r = client.get("/api/artisans")
    assert r.status_code == 200
    artisans = r.json()
    assert len(artisans) >= 4
    print(f"Artisans count: {len(artisans)} OK")

    print("Testing POST /api/pricing/calculate ...")
    r = client.post("/api/pricing/calculate", json={
        "raw_material_cost": 1200.0,
        "making_days": 5,
        "craft_type": "Dhokra",
        "weight_kg": 2.4
    })
    assert r.status_code == 200
    pricing = r.json()
    assert pricing["artisan_percentage"] >= 80.0
    print(f"Fair price: Rs. {pricing['final_price']}, Artisan share: {pricing['artisan_percentage']}% OK")

    print("Testing POST /api/voice/parse ...")
    r = client.post("/api/voice/parse", json={
        "transcription": "बस्तर ढोकरा पवित्र नंदी बैल, वजन 2.4 किलो, बनाने में 5 दिन लगे, कच्चा माल लागत 1200 रुपए",
        "language": "chhattisgarhi"
    })
    assert r.status_code == 200
    v = r.json()
    assert v["craft_type"] == "Dhokra"
    assert v["weight_kg"] == 2.4
    print(f"Voice parsed: {v['title']}, Craft: {v['craft_type']} OK")

    print("Testing POST /api/orders ...")
    first_product_id = products[0]["id"]
    r = client.post("/api/orders", json={
        "product_id": first_product_id,
        "buyer_name": "Dr. Ramesh Verma",
        "buyer_email": "ramesh.verma@example.com",
        "buyer_phone": "+91 94000 11223",
        "shipping_address": "Professors Colony, Civil Lines, Ambikapur, Chhattisgarh - 497001",
        "payment_method": "UPI_ESCROW"
    })
    assert r.status_code == 200
    order_res = r.json()
    assert order_res["success"] is True
    cert_id = order_res["certificate"]["certificate_id"]
    print(f"Order created: {order_res['order_id']}, Cert: {cert_id} OK")

    print(f"Testing GET /api/verify/{cert_id} ...")
    r = client.get(f"/api/verify/{cert_id}")
    assert r.status_code == 200
    cert = r.json()
    assert cert["status"] == "AUTHENTIC_GOVERNMENT_VERIFIED"
    print(f"Verified Cert: {cert['product_title']} by {cert['artisan_name']} OK")

    print("Testing GET /api/admin/analytics ...")
    r = client.get("/api/admin/analytics")
    assert r.status_code == 200
    analytics = r.json()
    assert analytics["total_artisans_onboarded"] >= 4
    print(f"Admin Analytics OK. GMV: Rs. {analytics['total_gross_merchandise_value']}")

    print("\nALL BACKEND & API TESTS PASSED PERFECTLY!")

if __name__ == "__main__":
    test_endpoints()
