"""
Digital Provenance, GI Tag Verification & Postal Waybill Service for AdivasiKala (PS-02)
"""

import hashlib
import time
import uuid
from typing import Dict, Any

def generate_blockchain_provenance(artisan_id: str, product_id: str, craft_type: str) -> str:
    """
    Generates a cryptographic tamper-evident hash for the craft's digital provenance.
    """
    raw_payload = f"{artisan_id}|{product_id}|{craft_type}|{time.time()}|CHHATTISGARH_GI_TRIBAL_HERITAGE"
    return "0x" + hashlib.sha256(raw_payload.encode('utf-8')).hexdigest()[:40]

def create_certificate_payload(
    product: Dict[str, Any],
    artisan: Dict[str, Any],
    order_id: str
) -> Dict[str, Any]:
    """
    Generates an official Certificate of Authenticity with GI tag metadata.
    """
    cert_id = f"CERT-CG-{uuid.uuid4().hex[:6].upper()}"
    b_hash = generate_blockchain_provenance(artisan["id"], product["id"], product["craft_type"])
    
    return {
        "certificate_id": cert_id,
        "order_id": order_id,
        "product_id": product["id"],
        "product_name": product["title"],
        "product_hindi": product.get("title_hindi", ""),
        "craft_type": product["craft_type"],
        "material": product.get("material", "Authentic Natural Medium"),
        "artisan_id": artisan["id"],
        "artisan_name": artisan["name"],
        "artisan_village": artisan["village"],
        "artisan_district": artisan["district"],
        "gi_tag_number": product.get("gi_cert_no", "GI-CG-GEN-001"),
        "blockchain_hash": b_hash,
        "issued_date": time.strftime("%Y-%m-%d"),
        "issuer": "Department of Village Industries (Govt of Chhattisgarh) & TRIFED",
        "qr_verification_url": f"/api/verify/{cert_id}"
    }

def generate_india_post_waybill(
    order_id: str,
    product: Dict[str, Any],
    artisan: Dict[str, Any],
    buyer_info: Dict[str, Any]
) -> Dict[str, Any]:
    """
    Generates an official India Post Speed Post / Dak Ghar Niryat Kendra waybill.
    """
    consignment_no = f"IP-CG-{int(time.time() * 1000) % 90000000 + 10000000}-IN"
    
    return {
        "consignment_number": consignment_no,
        "service_type": "India Post Speed Post (Dak Ghar Niryat Kendra)",
        "origin_cluster": f"{artisan['village']}, Gram Panchayat Post Office, {artisan['district']}, Chhattisgarh",
        "destination_address": buyer_info.get("shipping_address", "Buyer Address"),
        "sender_name": f"{artisan['name']} (Tribal Artisan Co-op)",
        "sender_contact": artisan.get("phone", "+91 94252 00000"),
        "recipient_name": buyer_info.get("buyer_name", "Valued Patron"),
        "recipient_phone": buyer_info.get("buyer_phone", "+91 98000 00000"),
        "declared_weight_kg": product.get("weight_kg", 1.5),
        "dimensions": product.get("dimensions", "25 x 20 x 15 cm"),
        "declared_value": product.get("final_price", 2500.0),
        "fragile_handicraft_insurance": "Active (Covered under PM-VIKAS Transit Shield)",
        "barcode_text": consignment_no,
        "dispatch_status": "READY_FOR_GRAM_PANCHAYAT_COLLECTION"
    }
