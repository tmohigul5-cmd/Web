"""
PharmaPRO - Dorixona boshqaruv tizimi (FastAPI Backend)
Muallif: Antigravity AI
"""

import os
import csv
import io
import json
from datetime import datetime
from typing import List, Optional
from fastapi import FastAPI, HTTPException, Query, Response
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse, StreamingResponse
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

import database

# Baza jadvalini ishga tushirish
database.init_db()

app = FastAPI(
    title="PharmaPRO - Dorixona Boshqaruv Tizimi",
    description="Dori vositalari narxlari, zaxirasi, kassa sotuvi va hisobotlar elektron bazasi",
    version="1.0.0"
)

# CORS sozlamalari
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Statik fayllarni ulash
STATIC_DIR = os.path.join(os.path.dirname(__file__), "static")
if not os.path.exists(STATIC_DIR):
    os.makedirs(STATIC_DIR, exist_ok=True)

# Pydantic modellari
class MedicineCreate(BaseModel):
    name: str = Field(..., example="Paratsetamol 500mg №10")
    barcode: Optional[str] = Field(None, example="4780001010112")
    generic_name: Optional[str] = Field("", example="Paracetamol")
    category: str = Field("Og'riq qoldiruvchi", example="Og'riq qoldiruvchi")
    dosage_form: str = Field("Tabletka", example="Tabletka")
    manufacturer: str = Field("Nobel Pharmsanoat", example="Nobel Pharmsanoat")
    country: str = Field("O'zbekiston", example="O'zbekiston")
    buy_price: float = Field(..., ge=0, example=2500)
    sell_price: float = Field(..., ge=0, example=3500)
    stock: int = Field(0, ge=0, example=100)
    min_stock: int = Field(10, ge=0, example=10)
    expiry_date: str = Field(..., example="2027-12-31")
    shelf_location: Optional[str] = Field("A-1", example="A-1")
    requires_prescription: Optional[int] = Field(0, example=0)
    instructions: Optional[str] = Field("", example="Harorat ko'tarilganda qabul qilinadi")

class MedicineUpdate(MedicineCreate):
    pass

class StockAddRequest(BaseModel):
    quantity: int = Field(..., gt=0, example=50)
    buy_price: Optional[float] = Field(None, ge=0)
    sell_price: Optional[float] = Field(None, ge=0)
    note: Optional[str] = Field(None, example="Yangi partiya kirimi")

class SaleItemInput(BaseModel):
    medicine_id: int
    quantity: int = Field(..., gt=0)

class SaleCheckoutRequest(BaseModel):
    items: List[SaleItemInput]
    discount_amount: float = Field(0, ge=0)
    payment_method: str = Field("Naqd", example="Naqd")
    paid_amount: float = Field(0, ge=0)
    cashier_name: str = Field("Farmatsevt", example="Farmatsevt")

class InteractionCheckRequest(BaseModel):
    medicine_ids: List[int] = Field(..., example=[11, 15])

# === API Marshrutlari ===

@app.post("/api/check-interactions")
def check_interactions_endpoint(req: InteractionCheckRequest):
    """
    Sun'iy Intellekt moduli: Tanlangan dorilarning o'zaro nomutanosibligini (inkompatibillik) tekshirish
    """
    try:
        return database.check_drug_interactions(req.medicine_ids)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/interactions/rules")
def get_interaction_rules_endpoint():
    """AI inkompatibillik bilimlar bazasidagi qoidalar ro'yxati"""
    return database.INTERACTION_RULES

@app.get("/api/stats")
def get_stats_endpoint():
    """Boshqaruv paneli uchun umumiy statistikalar"""
    try:
        return database.get_stats()
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/medicines")
def list_medicines(
    search: Optional[str] = Query(None, description="Nom, shtrix-kod, xalqaro nom bo'yicha qidirish"),
    category: Optional[str] = Query(None, description="Toifa bo'yicha filtr"),
    status: Optional[str] = Query(None, description="Holat: low_stock, expiring_soon, in_stock, out_of_stock, prescription"),
    sort_by: str = Query("name_asc", description="Saralash: name_asc, name_desc, price_asc, price_desc, stock_asc, stock_desc, expiry_asc")
):
    """Barcha dori vositalarini filtrlash va qidirish"""
    try:
        return database.get_medicines(search=search, category=category, status=status, sort_by=sort_by)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/medicines/{medicine_id}")
def get_single_medicine(medicine_id: int):
    """Bitta dori ma'lumotlarini olish"""
    med = database.get_medicine_by_id(medicine_id)
    if not med:
        raise HTTPException(status_code=404, detail="Dori vositasi topilmadi")
    return med

@app.post("/api/medicines", status_code=201)
def add_new_medicine(data: MedicineCreate):
    """Yangi dori vositasini bazaga kiritish"""
    try:
        return database.create_medicine(data.dict())
    except Exception as e:
        if "UNIQUE constraint failed" in str(e):
            raise HTTPException(status_code=400, detail="Ushbu shtrix-kodga ega dori allaqachon mavjud!")
        raise HTTPException(status_code=400, detail=str(e))

@app.put("/api/medicines/{medicine_id}")
def edit_medicine(medicine_id: int, data: MedicineUpdate):
    """Mavjud dori vositasi ma'lumotlarini tahrirlash"""
    existing = database.get_medicine_by_id(medicine_id)
    if not existing:
        raise HTTPException(status_code=404, detail="Dori topilmadi")
    try:
        return database.update_medicine(medicine_id, data.dict())
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.delete("/api/medicines/{medicine_id}")
def remove_medicine(medicine_id: int):
    """Dori vositasini bazadan o'chirish"""
    success = database.delete_medicine(medicine_id)
    if not success:
        raise HTTPException(status_code=404, detail="Dori topilmadi yoki o'chirilmadi")
    return {"message": "Dori muvaffaqiyatli o'chirildi", "id": medicine_id}

@app.post("/api/medicines/{medicine_id}/stock")
def refill_stock(medicine_id: int, data: StockAddRequest):
    """Zaxirani to'ldirish (Kirim qilish)"""
    res = database.add_stock(
        med_id=medicine_id,
        added_quantity=data.quantity,
        buy_price=data.buy_price,
        sell_price=data.sell_price,
        note=data.note
    )
    if not res:
        raise HTTPException(status_code=404, detail="Dori topilmadi")
    return res

@app.post("/api/sales")
def create_sale(checkout: SaleCheckoutRequest):
    """Kassada sotuvni amalga oshirish va chek shakllantirish"""
    try:
        items = [{"medicine_id": it.medicine_id, "quantity": it.quantity} for it in checkout.items]
        receipt = database.process_sale(
            items=items,
            discount_amount=checkout.discount_amount,
            payment_method=checkout.payment_method,
            paid_amount=checkout.paid_amount,
            cashier=checkout.cashier_name
        )
        return receipt
    except ValueError as ve:
        raise HTTPException(status_code=400, detail=str(ve))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/sales")
def list_sales(limit: int = 50):
    """Sotuvlar tarixi"""
    return database.get_sales_history(limit=limit)

@app.get("/api/sales/{sale_id}")
def single_sale(sale_id: int):
    """Bitta chek ma'lumoti"""
    sale = database.get_sale_details(sale_id)
    if not sale:
        raise HTTPException(status_code=404, detail="Chek topilmadi")
    return sale

@app.get("/api/categories")
def list_categories():
    """Toifalar ro'yxati"""
    return database.get_categories()

@app.get("/api/export/csv")
def export_csv():
    """Barcha dori vositalarini CSV (Excel) formatida yuklab olish"""
    medicines = database.get_medicines(sort_by="name_asc")

    output = io.StringIO()
    # UTF-8 BOM so Microsoft Excel renders Uzbek Cyrillic / Latin characters properly
    output.write('\ufeff')
    writer = csv.writer(output)
    writer.writerow([
        "ID", "Shtrix-kod", "Dori Nomi", "Xalqaro Nomi (INN)", "Kategoriya",
        "Dori Shakli", "Ishlab Chiqaruvchi", "Davlat", "Kirim Narxi (so'm)",
        "Sotish Narxi (so'm)", "Mavjud Qoldiq", "Minimal Qoldiq", "Yaroqlilik Muddati",
        "Tokcha Joylashuvi", "Retsept Talabi"
    ])

    for m in medicines:
        writer.writerow([
            m["id"],
            m["barcode"] or "",
            m["name"],
            m["generic_name"] or "",
            m["category"],
            m["dosage_form"],
            m["manufacturer"],
            m["country"],
            m["buy_price"],
            m["sell_price"],
            m["stock"],
            m["min_stock"],
            m["expiry_date"],
            m["shelf_location"],
            "Ha (Retseptli)" if m["requires_prescription"] else "Yo'q (Retseptsiz)"
        ])

    output.seek(0)
    filename = f"Dorixona_Zaxira_{datetime.now().strftime('%Y%m%d_%H%M')}.csv"
    return StreamingResponse(
        iter([output.getvalue()]),
        media_type="text/csv; charset=utf-8",
        headers={"Content-Disposition": f"attachment; filename={filename}"}
    )

@app.get("/api/export/json")
def export_json():
    """Barcha bazani JSON formatida zaxiralash (Backup)"""
    medicines = database.get_medicines()
    return {
        "app": "PharmaPRO Dorixona Tizimi",
        "exported_at": datetime.now().isoformat(),
        "total_count": len(medicines),
        "medicines": medicines
    }

# Favicon
@app.get("/favicon.ico")
def get_favicon():
    ico_path = os.path.join(STATIC_DIR, "img", "favicon.ico")
    if os.path.exists(ico_path):
        return FileResponse(ico_path, media_type="image/x-icon")
    return Response(status_code=404)

# Bosh sahifa
@app.get("/")
def read_root():
    index_file = os.path.join(STATIC_DIR, "index.html")
    if os.path.exists(index_file):
        return FileResponse(index_file)
    return {"message": "PharmaPRO Dorixona Tizimi ishga tushdi. Static fayllar tekshirilmoqda."}

# Statik fayllarni xizmat qilish
app.mount("/static", StaticFiles(directory=STATIC_DIR), name="static")
app.mount("/css", StaticFiles(directory=os.path.join(STATIC_DIR, "css")), name="css")
app.mount("/js", StaticFiles(directory=os.path.join(STATIC_DIR, "js")), name="js")
app.mount("/img", StaticFiles(directory=os.path.join(STATIC_DIR, "img")), name="img")

if __name__ == "__main__":
    import uvicorn
    print("=" * 60)
    print(" Dorixona Dasturi ishga tushmoqda...")
    print(" Brauzer orqali oching: http://localhost:8000")
    print("=" * 60)
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)
