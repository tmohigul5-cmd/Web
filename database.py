"""
Dorixona ma'lumotlar bazasi va CRUD amallari (SQLite)
PharmaPRO - O'zbekiston Dorixonalari uchun boshqaruv tizimi
"""

import sqlite3
import os
from datetime import datetime, date

DB_PATH = os.path.join(os.path.dirname(__file__), "dorixona.db")

def get_db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON")
    return conn

def init_db():
    """Baza jadvallarini yaratish va boshlang'ich ma'lumotlarni to'ldirish"""
    conn = get_db()
    cursor = conn.cursor()

    # Dori vositalari jadvali
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS medicines (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        barcode TEXT UNIQUE,
        name TEXT NOT NULL,
        generic_name TEXT,
        category TEXT NOT NULL,
        dosage_form TEXT NOT NULL,
        manufacturer TEXT NOT NULL,
        country TEXT NOT NULL,
        buy_price REAL NOT NULL,
        sell_price REAL NOT NULL,
        stock INTEGER NOT NULL DEFAULT 0,
        min_stock INTEGER NOT NULL DEFAULT 10,
        expiry_date TEXT NOT NULL,
        shelf_location TEXT DEFAULT 'A-1',
        requires_prescription INTEGER DEFAULT 0,
        instructions TEXT,
        created_at TEXT DEFAULT (datetime('now', 'localtime')),
        updated_at TEXT DEFAULT (datetime('now', 'localtime'))
    )
    """)

    # Sotuvlar jadvali (Kassa cheklari)
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS sales (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        receipt_number TEXT UNIQUE NOT NULL,
        total_amount REAL NOT NULL,
        discount_amount REAL DEFAULT 0,
        final_amount REAL NOT NULL,
        paid_amount REAL NOT NULL,
        change_amount REAL DEFAULT 0,
        payment_method TEXT NOT NULL,
        cashier_name TEXT DEFAULT 'Farmatsevt',
        created_at TEXT DEFAULT (datetime('now', 'localtime'))
    )
    """)

    # Sotuv tarkibidagi dorilar
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS sale_items (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        sale_id INTEGER NOT NULL,
        medicine_id INTEGER NOT NULL,
        medicine_name TEXT NOT NULL,
        quantity INTEGER NOT NULL,
        unit_price REAL NOT NULL,
        subtotal REAL NOT NULL,
        FOREIGN KEY (sale_id) REFERENCES sales (id) ON DELETE CASCADE,
        FOREIGN KEY (medicine_id) REFERENCES medicines (id)
    )
    """)

    # Kirim-chiqim harakatlari jurnali
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS inventory_logs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        medicine_id INTEGER,
        action_type TEXT NOT NULL,
        quantity_change INTEGER NOT NULL,
        new_stock INTEGER NOT NULL,
        note TEXT,
        created_at TEXT DEFAULT (datetime('now', 'localtime'))
    )
    """)

    conn.commit()

    # Boshlang'ich dori vositalarini kiritish (agar bo'sh bo'lsa)
    cursor.execute("SELECT COUNT(*) FROM medicines")
    count = cursor.fetchone()[0]

    if count == 0:
        seed_medicines(cursor)
        conn.commit()

    conn.close()

def seed_medicines(cursor):
    """O'zbekistonda eng ommabop va ko'p ishlatiladigan dori vositalari"""
    initial_medicines = [
        ("4780001010112", "Paratsetamol 500mg №10", "Paracetamol", "Og'riq qoldiruvchi", "Tabletka", "Nobel Pharmsanoat", "O'zbekiston", 2500, 3500, 150, 20, "2027-08-15", "A-1", 0, "Harorat ko'tarilganda va bosh og'rig'ida"),
        ("4780001010129", "Trimol №10", "Paracetamol + Propyphenazone + Caffeine", "Og'riq qoldiruvchi", "Tabletka", "Torimed Pharma", "O'zbekiston", 4000, 5500, 85, 15, "2027-05-20", "A-1", 0, "Bosh, tish va mushak og'riqlarida"),
        ("4780001010136", "Sitramon P №10", "Acetylsalicylic acid + Paracetamol + Caffeine", "Og'riq qoldiruvchi", "Tabletka", "Jurabek Laboratories", "O'zbekiston", 2000, 3000, 220, 30, "2027-11-10", "A-2", 0, "Bosh og'rig'i va past qon bosimida"),
        ("4013054001025", "Spazmalgon №20", "Metamizole sodium + Pitofenone", "Og'riq qoldiruvchi", "Tabletka", "Sopharma", "Bolgariya", 24000, 31000, 42, 10, "2027-03-12", "A-3", 0, "Spazm bilan kechuvchi og'riqlarda"),
        ("4013054002015", "Mezim Forte 10000 №20", "Pancreatin", "Oshqozon-ichak", "Tabletka", "Berlin-Chemie", "Germaniya", 38000, 48000, 60, 15, "2027-10-01", "B-1", 0, "Ovqat hazm qilishni yaxshilash uchun"),
        ("5995327165012", "No-shpa 40mg №24", "Drotaverine", "Spazmolitik", "Tabletka", "Sanofi", "Vengriya", 28000, 36000, 55, 12, "2027-06-18", "A-4", 0, "Qorin va sanchiq og'riqlarida"),
        ("4780001010143", "Amoksitsillin 500mg №20", "Amoxicillin", "Antibiotik", "Kapsula", "Nobel Pharmsanoat", "O'zbekiston", 14000, 19000, 35, 15, "2026-12-15", "C-1", 1, "Yuqori nafas yo'llari infeksiyalarida"),
        ("4780001010150", "Analgin 500mg №10", "Metamizole sodium", "Og'riq qoldiruvchi", "Tabletka", "Radiks", "O'zbekiston", 1800, 2500, 180, 25, "2027-09-01", "A-2", 0, "Kuchsiz va o'rtacha og'riqlarda"),
        ("5995327165029", "Suprastin 25mg №20", "Chloropyramine", "Allergiyaga qarshi", "Tabletka", "Egis", "Vengriya", 29000, 38000, 28, 10, "2027-04-22", "B-2", 0, "Allergik reaksiyalar va toshmalarda"),
        ("4780001010167", "Mukaltin 50mg №10", "Althaea officinalis extract", "Nafas yo'llari", "Tabletka", "Galenika", "O'zbekiston", 1200, 2000, 300, 40, "2028-01-10", "C-2", 0, "Quruq va balg'amli yo'talda"),
        ("4013054003029", "Kardiomagnil 75mg №100", "Acetylsalicylic acid + Magnesium hydroxide", "Yurak-qon tomir", "Tabletka", "Takeda", "Germaniya", 52000, 65000, 18, 10, "2027-07-30", "D-1", 0, "Yurak qon-tomir profilaktikasi"),
        ("4780001010174", "Asparkam №50", "Potassium and Magnesium aspartate", "Yurak-qon tomir", "Tabletka", "Farmak", "Ukraina", 9000, 13000, 75, 15, "2027-11-25", "D-1", 0, "Yurak mushaklarini quvvatlash"),
        ("4780001010181", "Validol 60mg №10", "Levomenthol in menthyl isovalerate", "Yurak-qon tomir", "Tabletka", "Tatximfarm", "Rossiya", 2200, 3500, 140, 20, "2028-02-14", "D-2", 0, "Til ostiga - yurak sohasidagi noqulaylikda"),
        ("7680538740121", "Teraflu Extra №10", "Paracetamol + Pheniramine + Phenylephrine", "Shamollash", "Kukun", "GSK", "Shveytsariya", 62000, 78000, 25, 10, "2027-02-28", "C-3", 0, "Gripp va shamollash simptomlarida"),
        ("4780001010198", "Nimesil 100mg №30", "Nimesulide", "Og'riq qoldiruvchi", "Kukun", "Menarini", "Italiya", 95000, 118000, 14, 8, "2026-11-20", "A-3", 1, "Yallig'lanish va o'tkir og'riqlarda"),
        ("4780001010204", "Metformin 850mg №30", "Metformin", "Endokrin", "Tabletka", "Zentiva", "Chexiya", 31000, 42000, 22, 10, "2027-09-15", "E-1", 1, "Qandli diabet davolashda"),
        ("4780001010211", "Kaptopril 25mg №20", "Captopril", "Yurak-qon tomir", "Tabletka", "Akrihin", "Rossiya", 4500, 7000, 90, 15, "2027-04-10", "D-2", 1, "Yuqori arterial qon bosimida"),
        ("4780001010228", "Ketonal 100mg/2ml №10", "Ketoprofen", "Og'riq qoldiruvchi", "Ampula", "Sandoz", "Sloveniya", 55000, 69000, 12, 5, "2027-01-20", "A-5", 1, "Mushak ichiga inyeksiya uchun"),
        ("4780001010235", "Levomitsetin 500mg №10", "Chloramphenicol", "Antibiotik", "Tabletka", "Borisov", "Belarus", 4000, 6000, 45, 10, "2026-12-30", "C-1", 1, "Ichak va bakterial infeksiyalarda"),
        ("4780001010242", "Smekta 3g №10", "Diosmectite", "Oshqozon-ichak", "Kukun", "Ipsen", "Fransiya", 42000, 52000, 38, 12, "2027-08-10", "B-1", 0, "Diareya va oshqozon buzilishida"),
        ("4780001010259", "Regidron 18.9g №20", "Electrolytes + Dextrose", "Oshqozon-ichak", "Kukun", "Orion Pharma", "Finlyandiya", 70000, 86000, 16, 8, "2027-10-15", "B-2", 0, "Organizmda suv-tuz balansini tiklash"),
        ("4780001010266", "Lineks Forte №14", "Lactobacillus + Bifidobacterium", "Oshqozon-ichak", "Kapsula", "Sandoz", "Sloveniya", 58000, 72000, 20, 10, "2026-12-05", "B-3", 0, "Ichak mikroflorasini tiklash"),
        ("4780001010273", "Deksametazon 4mg/ml №10", "Dexamethasone", "Gormonal", "Ampula", "KRKA", "Sloveniya", 32000, 42000, 8, 10, "2026-11-28", "Muzlatkich", 1, "Shoshilinch yallig'lanishga qarshi"),
        ("4780001010280", "Vitamin C (Askorbin kislota) 500mg №10", "Ascorbic acid", "Vitaminlar", "Tabletka", "Uzpharmsanoat", "O'zbekiston", 3000, 4500, 110, 20, "2028-03-01", "F-1", 0, "Immunitetni oshirish uchun"),
        ("4780001010297", "D3 Vitamini 2000ME №30", "Cholecalciferol", "Vitaminlar", "Kapsula", "Maks-Pharma", "O'zbekiston", 35000, 47000, 6, 15, "2027-12-10", "F-1", 0, "Suyak va immunitet salomatligi"),
        ("4780001010303", "Pantenol aerozol 130g", "Dexpanthenol", "Teri vositalari", "Aerozol", "Valeant", "Germaniya", 48000, 62000, 4, 8, "2027-05-15", "G-1", 0, "Kuyish va teri jarohatlarida"),
        ("4780001010310", "Yod 5% 20ml", "Iodine", "Antiseptik", "Eritma", "Radiks", "O'zbekiston", 1500, 2500, 95, 20, "2028-06-30", "G-2", 0, "Tashqi antiseptik ishlov berish"),
        ("4780001010327", "Vodorod peroksidi 3% 100ml", "Hydrogen peroxide", "Antiseptik", "Eritma", "Jurabek Laboratories", "O'zbekiston", 2000, 3000, 130, 25, "2028-05-10", "G-2", 0, "Yaralarni tozalash va zararsizlantirish"),
        ("4780001010334", "Tobreks ko'z tomchilari 0.3% 5ml", "Tobramycin", "Ko'z tomchilari", "Tomchi", "Alcon", "Belgiya", 42000, 54000, 15, 6, "2026-11-18", "Muzlatkich", 1, "Ko'z infeksiyalari va konyunktivitda"),
        ("4780001010341", "Nazivin bolalar uchun 0.025% 10ml", "Oxymetazoline", "Nafas yo'llari", "Tomchi", "Merck", "Germaniya", 26000, 34000, 27, 8, "2027-09-08", "C-3", 0, "Burun bitganda nafasni yengillashtirish"),
        ("4780001010358", "Valeriana ekstrakti 20mg №50", "Valerian extract", "Tinchlantiruvchi", "Tabletka", "Borisov", "Belarus", 5000, 7500, 65, 15, "2027-11-01", "H-1", 0, "Uyqusizlik va asabiylashishda"),
        ("4780001010365", "Glitsin 100mg №50", "Glycine", "Tinchlantiruvchi", "Tabletka", "Biotiq", "Rossiya", 8000, 12000, 50, 15, "2028-01-20", "H-1", 0, "Aqliy faoliyat va xotirani yaxshilash"),
        ("4780001010372", "Kardiomax 200ml", "Cardio herbal extract", "Yurak-qon tomir", "Sirop", "Asia Pharm", "O'zbekiston", 22000, 30000, 3, 10, "2026-12-01", "D-3", 0, "Tabiiy yurak quvvatlovchi sirop"),
        ("4780001010389", "Aflubin tomchilari 20ml", "Homeopathic cold drops", "Shamollash", "Tomchi", "Richard Bittner", "Avstriya", 51000, 65000, 19, 6, "2027-08-30", "C-4", 0, "Shamollash profilaktikasi"),
        ("4780001010396", "L-Tiroksin 100mkg №50", "Levothyroxine sodium", "Endokrin", "Tabletka", "Berlin-Chemie", "Germaniya", 27000, 35000, 31, 10, "2027-07-14", "E-2", 1, "Qalqonsimon bez gipotireozida")
    ]

    for item in initial_medicines:
        cursor.execute("""
        INSERT INTO medicines (
            barcode, name, generic_name, category, dosage_form,
            manufacturer, country, buy_price, sell_price, stock,
            min_stock, expiry_date, shelf_location, requires_prescription, instructions
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, item)

def get_stats():
    """Boshqaruv paneli uchun umumiy ko'rsatkichlar va hisobotlar"""
    conn = get_db()
    cursor = conn.cursor()
    today_str = date.today().isoformat()

    # Umumiy dorilar turi
    cursor.execute("SELECT COUNT(*) FROM medicines")
    total_types = cursor.fetchone()[0]

    # Umumiy qadoqlar soni
    cursor.execute("SELECT COALESCE(SUM(stock), 0) FROM medicines")
    total_stock_count = cursor.fetchone()[0]

    # Baza umumiy sotib olingan qiymati (kirish narxida)
    cursor.execute("SELECT COALESCE(SUM(buy_price * stock), 0) FROM medicines")
    total_inventory_cost = cursor.fetchone()[0]

    # Baza umumiy sotish qiymati (sotish narxida)
    cursor.execute("SELECT COALESCE(SUM(sell_price * stock), 0) FROM medicines")
    total_inventory_value = cursor.fetchone()[0]

    # Tugayotgan dorilar (stock <= min_stock)
    cursor.execute("SELECT COUNT(*) FROM medicines WHERE stock <= min_stock")
    low_stock_count = cursor.fetchone()[0]

    # Muddati o'tayotgan yoki o'tgan dorilar (60 kun ichida yoki o'tgan)
    cursor.execute("""
    SELECT COUNT(*) FROM medicines 
    WHERE date(expiry_date) <= date('now', '+60 days')
    """)
    expiring_soon_count = cursor.fetchone()[0]

    # Bugungi sotuv summasi va cheklar soni
    cursor.execute("""
    SELECT COUNT(*), COALESCE(SUM(final_amount), 0) 
    FROM sales 
    WHERE date(created_at) = date('now', 'localtime')
    """)
    row = cursor.fetchone()
    today_sales_count = row[0]
    today_sales_total = row[1]

    # Jami sotuvlar summasi
    cursor.execute("SELECT COUNT(*), COALESCE(SUM(final_amount), 0) FROM sales")
    row_all_sales = cursor.fetchone()
    all_sales_count = row_all_sales[0]
    all_sales_total = row_all_sales[1]

    conn.close()

    return {
        "total_medicines": total_types,
        "total_stock_count": total_stock_count,
        "inventory_cost": total_inventory_cost,
        "inventory_value": total_inventory_value,
        "expected_profit": total_inventory_value - total_inventory_cost,
        "low_stock_count": low_stock_count,
        "expiring_soon_count": expiring_soon_count,
        "today_sales_count": today_sales_count,
        "today_sales_total": today_sales_total,
        "all_sales_count": all_sales_count,
        "all_sales_total": all_sales_total
    }

def get_medicines(search=None, category=None, status=None, sort_by="name_asc"):
    """Dori vositalarini filtrlash va qidirish"""
    conn = get_db()
    cursor = conn.cursor()

    query = "SELECT * FROM medicines WHERE 1=1"
    params = []

    if search:
        search_term = f"%{search.strip()}%"
        query += """ AND (
            name LIKE ? OR 
            generic_name LIKE ? OR 
            barcode LIKE ? OR 
            manufacturer LIKE ? OR
            shelf_location LIKE ?
        )"""
        params.extend([search_term, search_term, search_term, search_term, search_term])

    if category and category != "Barchasi":
        query += " AND category = ?"
        params.append(category)

    if status == "low_stock":
        query += " AND stock <= min_stock"
    elif status == "out_of_stock":
        query += " AND stock = 0"
    elif status == "in_stock":
        query += " AND stock > 0"
    elif status == "expiring_soon":
        query += " AND date(expiry_date) <= date('now', '+60 days')"
    elif status == "expired":
        query += " AND date(expiry_date) < date('now')"
    elif status == "prescription":
        query += " AND requires_prescription = 1"

    # Saralash
    if sort_by == "name_asc":
        query += " ORDER BY name ASC"
    elif sort_by == "name_desc":
        query += " ORDER BY name DESC"
    elif sort_by == "price_asc":
        query += " ORDER BY sell_price ASC"
    elif sort_by == "price_desc":
        query += " ORDER BY sell_price DESC"
    elif sort_by == "stock_asc":
        query += " ORDER BY stock ASC"
    elif sort_by == "stock_desc":
        query += " ORDER BY stock DESC"
    elif sort_by == "expiry_asc":
        query += " ORDER BY expiry_date ASC"
    else:
        query += " ORDER BY id DESC"

    cursor.execute(query, params)
    rows = cursor.fetchall()
    results = [dict(r) for r in rows]
    conn.close()
    return results

def get_medicine_by_id(med_id):
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM medicines WHERE id = ?", (med_id,))
    row = cursor.fetchone()
    conn.close()
    return dict(row) if row else None

def create_medicine(data):
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("""
    INSERT INTO medicines (
        barcode, name, generic_name, category, dosage_form,
        manufacturer, country, buy_price, sell_price, stock,
        min_stock, expiry_date, shelf_location, requires_prescription, instructions
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, (
        data.get("barcode", "").strip() or None,
        data["name"].strip(),
        data.get("generic_name", "").strip(),
        data.get("category", "Boshqa").strip(),
        data.get("dosage_form", "Tabletka").strip(),
        data.get("manufacturer", "Noma'lum").strip(),
        data.get("country", "O'zbekiston").strip(),
        float(data.get("buy_price", 0)),
        float(data.get("sell_price", 0)),
        int(data.get("stock", 0)),
        int(data.get("min_stock", 10)),
        data.get("expiry_date", "2027-12-31"),
        data.get("shelf_location", "A-1").strip(),
        1 if data.get("requires_prescription") in (1, True, "1", "true") else 0,
        data.get("instructions", "").strip()
    ))
    new_id = cursor.lastrowid

    # Harakatlar jurnaliga yozish
    cursor.execute("""
    INSERT INTO inventory_logs (medicine_id, action_type, quantity_change, new_stock, note)
    VALUES (?, 'YANGI_DORI', ?, ?, 'Boshlang''ich kiritish')
    """, (new_id, int(data.get("stock", 0)), int(data.get("stock", 0))))

    conn.commit()
    conn.close()
    return get_medicine_by_id(new_id)

def update_medicine(med_id, data):
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("""
    UPDATE medicines SET
        barcode = ?,
        name = ?,
        generic_name = ?,
        category = ?,
        dosage_form = ?,
        manufacturer = ?,
        country = ?,
        buy_price = ?,
        sell_price = ?,
        stock = ?,
        min_stock = ?,
        expiry_date = ?,
        shelf_location = ?,
        requires_prescription = ?,
        instructions = ?,
        updated_at = datetime('now', 'localtime')
    WHERE id = ?
    """, (
        data.get("barcode", "").strip() or None,
        data["name"].strip(),
        data.get("generic_name", "").strip(),
        data.get("category", "Boshqa").strip(),
        data.get("dosage_form", "Tabletka").strip(),
        data.get("manufacturer", "Noma'lum").strip(),
        data.get("country", "O'zbekiston").strip(),
        float(data.get("buy_price", 0)),
        float(data.get("sell_price", 0)),
        int(data.get("stock", 0)),
        int(data.get("min_stock", 10)),
        data.get("expiry_date", "2027-12-31"),
        data.get("shelf_location", "A-1").strip(),
        1 if data.get("requires_prescription") in (1, True, "1", "true") else 0,
        data.get("instructions", "").strip(),
        med_id
    ))
    conn.commit()
    conn.close()
    return get_medicine_by_id(med_id)

def add_stock(med_id, added_quantity, buy_price=None, sell_price=None, note=None):
    """Zaxirani to'ldirish (Kirim qilish)"""
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("SELECT stock, buy_price, sell_price FROM medicines WHERE id = ?", (med_id,))
    row = cursor.fetchone()
    if not row:
        conn.close()
        return None

    current_stock = row["stock"]
    new_stock = current_stock + added_quantity
    new_buy_price = buy_price if buy_price is not None else row["buy_price"]
    new_sell_price = sell_price if sell_price is not None else row["sell_price"]

    cursor.execute("""
    UPDATE medicines SET
        stock = ?,
        buy_price = ?,
        sell_price = ?,
        updated_at = datetime('now', 'localtime')
    WHERE id = ?
    """, (new_stock, new_buy_price, new_sell_price, med_id))

    cursor.execute("""
    INSERT INTO inventory_logs (medicine_id, action_type, quantity_change, new_stock, note)
    VALUES (?, 'KIRIM', ?, ?, ?)
    """, (med_id, added_quantity, new_stock, note or "Zaxira to'ldirildi"))

    conn.commit()
    conn.close()
    return get_medicine_by_id(med_id)

def delete_medicine(med_id):
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("DELETE FROM medicines WHERE id = ?", (med_id,))
    deleted = cursor.rowcount > 0
    conn.commit()
    conn.close()
    return deleted

def process_sale(items, discount_amount=0, payment_method="Naqd", paid_amount=0, cashier="Farmatsevt"):
    """
    Kassa savdosini amalga oshirish:
    - items: [{"medicine_id": 1, "quantity": 2}, ...]
    - Zaxiradan dori sonini kamaytiradi
    - Chek yaratadi va sotuv jadvaliga yozadi
    """
    conn = get_db()
    cursor = conn.cursor()

    try:
        # Har bir dorining mavjudligini tekshirish
        total_amount = 0
        sale_items_data = []

        for item in items:
            m_id = item["medicine_id"]
            qty = int(item["quantity"])
            if qty <= 0:
                raise ValueError("Xarid miqdori 0 dan katta bo'lishi kerak")

            cursor.execute("SELECT id, name, sell_price, stock FROM medicines WHERE id = ?", (m_id,))
            med = cursor.fetchone()
            if not med:
                raise ValueError(f"Dori ID={m_id} topilmadi")
            if med["stock"] < qty:
                raise ValueError(f"'{med['name']}' dorisidan zaxirada yetarli emas! Mavjud: {med['stock']} dona, talab: {qty} dona")

            item_subtotal = med["sell_price"] * qty
            total_amount += item_subtotal
            sale_items_data.append({
                "medicine_id": med["id"],
                "medicine_name": med["name"],
                "quantity": qty,
                "unit_price": med["sell_price"],
                "subtotal": item_subtotal,
                "current_stock": med["stock"]
            })

        final_amount = max(0, total_amount - discount_amount)
        if paid_amount <= 0:
            paid_amount = final_amount
        change_amount = max(0, paid_amount - final_amount)

        # Chek raqami yaratish (CHK-YYYYMMDD-XXXXX)
        now = datetime.now()
        date_prefix = now.strftime("%Y%m%d")
        cursor.execute("SELECT COUNT(*) FROM sales WHERE receipt_number LIKE ?", (f"CHK-{date_prefix}-%",))
        today_num = cursor.fetchone()[0] + 1
        receipt_number = f"CHK-{date_prefix}-{today_num:04d}"

        # Sotuvni saqlash
        cursor.execute("""
        INSERT INTO sales (
            receipt_number, total_amount, discount_amount, final_amount,
            paid_amount, change_amount, payment_method, cashier_name
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        """, (receipt_number, total_amount, discount_amount, final_amount, paid_amount, change_amount, payment_method, cashier))

        sale_id = cursor.lastrowid

        # Tarkibiy qismlarni yozish va zaxirani yangilash
        for s_item in sale_items_data:
            cursor.execute("""
            INSERT INTO sale_items (sale_id, medicine_id, medicine_name, quantity, unit_price, subtotal)
            VALUES (?, ?, ?, ?, ?, ?)
            """, (sale_id, s_item["medicine_id"], s_item["medicine_name"], s_item["quantity"], s_item["unit_price"], s_item["subtotal"]))

            new_stock = s_item["current_stock"] - s_item["quantity"]
            cursor.execute("UPDATE medicines SET stock = ?, updated_at = datetime('now', 'localtime') WHERE id = ?", (new_stock, s_item["medicine_id"]))

            cursor.execute("""
            INSERT INTO inventory_logs (medicine_id, action_type, quantity_change, new_stock, note)
            VALUES (?, 'CHIQIM_SOTUV', ?, ?, ?)
            """, (s_item["medicine_id"], -s_item["quantity"], new_stock, f"Chek: {receipt_number}"))

        conn.commit()

        # Natijani qaytarish
        return {
            "sale_id": sale_id,
            "receipt_number": receipt_number,
            "total_amount": total_amount,
            "discount_amount": discount_amount,
            "final_amount": final_amount,
            "paid_amount": paid_amount,
            "change_amount": change_amount,
            "payment_method": payment_method,
            "cashier_name": cashier,
            "created_at": now.strftime("%Y-%m-%d %H:%M:%S"),
            "items": sale_items_data
        }

    except Exception as e:
        conn.rollback()
        raise e
    finally:
        conn.close()

def get_sales_history(limit=50):
    """Oxirgi sotuvlar ro'yxati"""
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("""
    SELECT s.*, 
           (SELECT COUNT(*) FROM sale_items WHERE sale_id = s.id) as items_count
    FROM sales s 
    ORDER BY s.id DESC 
    LIMIT ?
    """, (limit,))
    rows = cursor.fetchall()
    results = [dict(r) for r in rows]
    conn.close()
    return results

def get_sale_details(sale_id):
    """Bitta chekning to'liq ma'lumoti"""
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM sales WHERE id = ?", (sale_id,))
    sale = cursor.fetchone()
    if not sale:
        conn.close()
        return None

    sale_dict = dict(sale)
    cursor.execute("SELECT * FROM sale_items WHERE sale_id = ?", (sale_id,))
    items = [dict(r) for r in cursor.fetchall()]
    sale_dict["items"] = items
    conn.close()
    return sale_dict

def get_categories():
    """Mavjud dori toifalari ro'yxati"""
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("SELECT DISTINCT category FROM medicines ORDER BY category ASC")
    cats = [row[0] for row in cursor.fetchall()]
    conn.close()
    return cats

# ==============================================================================
# SUN'IY INTELLEKT: DORI INKOMPATIBILLIGI (NOMUTANOSIBLIGI) NAZORATI MODULI
# ==============================================================================

INTERACTION_RULES = [
    {
        "id": "anticoagulant_nsaid",
        "group1": ["acetylsalicylic acid", "aspirin", "kardiomagnil", "clopidogrel", "warfarin", "qon suyultiruvchi"],
        "group2": ["ibuprofen", "nurofen", "nimesulide", "nimesil", "ketoprofen", "ketonal", "diclofenac", "diklofenak", "analgin", "metamizole"],
        "severity": "CRITICAL",
        "title": "Ichki qon ketish xavfi (Kritik inkompatibillik)!",
        "message": "«Diqqat! Ushbu ikki preparatni birga qabul qilish ichki qon ketish xavfini oshiradi!»",
        "description": "Atsetilsalitsil kislotasi / antikoagulyantlar va Nosteroid yallig'lanishga qarshi vositalar (NYAQV) birgalikda oshqozon-ichak shilliq qavatini shikastlaydi va qon ivish tizimini susaytirib, xavfli ichki qon ketishiga sabab bo'lishi mumkin.",
        "recommendation": "Preparatlarni bir vaqtda ichmaslik tavsiya etiladi. Xaridorni ogohlantiring va zarur bo'lsa shifokor bilan maslahatlashishni tushuntiring."
    },
    {
        "id": "paracetamol_duplication",
        "group1": ["paracetamol", "paratsetamol", "efferalgan", "panadol"],
        "group2": ["sitramon", "trimol", "antigrippin", "taylol xot", "teraflu", "coldrex", "fervex", "grippoft", "farmatsitron"],
        "severity": "WARNING",
        "title": "Paratsetamolning xavfli dozasi oshishi (Gepatotoksiklik)!",
        "message": "«Diqqat! Tanlangan vositalar tarkibida bir xil faol modda (Paratsetamol) mavjud. Birga qabul qilish jigarni zaharlash xavfini yuzaga keltiradi!»",
        "description": "Bir nechta tarkibida paratsetamol bo'lgan preparatlar birgalikda ichilganda sutkalik maksimal doza (4g) oshib ketishi va jigar to'qimalarining og'ir shikastlanishiga olib kelishi mumkin.",
        "recommendation": "Xaridorga faqat bitta paratsetamol saqlovchi preparatni qabul qilishni maslahat bering."
    },
    {
        "id": "ace_inhibitor_potassium",
        "group1": ["captopril", "kaptopril", "enalapril", "lisinopril"],
        "group2": ["asparkam", "panangin", "potassium", "kaliy"],
        "severity": "WARNING",
        "title": "Giperkaliyemiya xavfi!",
        "message": "«Diqqat! APF ingibitorlari va Kaliy preparatlari birga qabul qilinganda qonda kaliy xavfli darajada ko'payib, yurak ritmi buzilishiga sabab bo'ladi!»",
        "description": "Kaptopril kabi APF ingibitorlari organizmda kaliy chiqarilishini sekinlashtiradi. Kaliy preparatlari bilan birga ichilsa, yurak to'xtashigacha olib keluvchi giperkaliyemiya xavfi tug'iladi.",
        "recommendation": "Preparatlar qabulini alohida vaqtga surish yoki kardiolog nazorati ostida dozani qayta ko'rib chiqish lozim."
    },
    {
        "id": "steroid_nsaid",
        "group1": ["dexamethasone", "deksametazon", "prednisolone", "prednizolon"],
        "group2": ["nimesulide", "nimesil", "ketoprofen", "ketonal", "diclofenac", "ibuprofen", "analgin"],
        "severity": "CRITICAL",
        "title": "Oshqozon yara-eroziyasi xavfi!",
        "message": "«Diqqat! Gormonal preparat va NYAQV vositalarini birgalikda ichish oshqozon shilliq qavati yemirilishi va yara paydo bo'lish xavfini 7 barobar oshiradi!»",
        "description": "Gidrokortizon/Deksametazon va NYAQV og'riq qoldiruvchilar birgalikda oshqozon himoya shilliq qavatini keskin yemiradi va qonli yaralarni keltirib chiqaradi.",
        "recommendation": "Zarurat bo'lsa, qat'iy ravishda oshqozon himoyalovchi proton pompasi ingibitori (Omeprazol) bilan ichilishi shart."
    },
    {
        "id": "antibiotic_probiotic",
        "group1": ["amoxicillin", "amoksitsillin", "chloramphenicol", "levomitsetin", "azithromycin", "azitromitsin", "ceftriaxone", "tseftriakson"],
        "group2": ["lineks", "linex", "bifiform", "lacto", "probiotik"],
        "severity": "INFO",
        "title": "Dori samaradorligining keskin pasayishi!",
        "message": "«Diqqat! Antibiotik probiotik (Lineks) tarkibidagi foydali tirik bakteriyalarni nobud qiladi. Birga ichish samarasizdir!»",
        "description": "Antibiotik qabul qilinganda probiotik tarkibidagi tirik bakteriyalar oshqozon-ichakda so'rilishga ulgurmasdan o'ladi.",
        "recommendation": "Lineks yoki boshqa probiotiklarni antibiotik ichilgandan kamida 2-3 soat keyin qabul qilishni tushuntiring."
    }
]

def check_drug_interactions(medicine_ids):
    """
    Savatchadagi yoki berilgan dori vositalari ro'yxatini klinik inkompatibillik
    va o'zaro nomutanosiblik qoidalariga asosan AI algoritmi orqali tekshirish.
    """
    if not medicine_ids or len(medicine_ids) < 2:
        return {
            "has_conflict": False,
            "conflicts_count": 0,
            "highest_severity": "NONE",
            "conflicts": []
        }

    conn = get_db()
    cursor = conn.cursor()
    placeholders = ",".join("?" for _ in medicine_ids)
    cursor.execute(f"SELECT id, name, generic_name, category FROM medicines WHERE id IN ({placeholders})", tuple(medicine_ids))
    medicines = [dict(r) for r in cursor.fetchall()]
    conn.close()

    conflicts = []

    def matches_keywords(med, keywords):
        text = f"{med.get('name', '')} {med.get('generic_name', '')} {med.get('category', '')}".lower()
        return any(k.lower() in text for k in keywords)

    n = len(medicines)
    for i in range(n):
        for j in range(i + 1, n):
            med_a = medicines[i]
            med_b = medicines[j]

            for rule in INTERACTION_RULES:
                match1 = matches_keywords(med_a, rule["group1"]) and matches_keywords(med_b, rule["group2"])
                match2 = matches_keywords(med_b, rule["group1"]) and matches_keywords(med_a, rule["group2"])

                if match1 or match2:
                    conflicts.append({
                        "rule_id": rule["id"],
                        "severity": rule["severity"],
                        "title": rule["title"],
                        "message": rule["message"],
                        "description": rule["description"],
                        "recommendation": rule["recommendation"],
                        "medicine_a": {
                            "id": med_a["id"],
                            "name": med_a["name"],
                            "generic_name": med_a.get("generic_name", "")
                        },
                        "medicine_b": {
                            "id": med_b["id"],
                            "name": med_b["name"],
                            "generic_name": med_b.get("generic_name", "")
                        }
                    })

    has_conflict = len(conflicts) > 0
    highest_severity = "NONE"
    if has_conflict:
        severities = [c["severity"] for c in conflicts]
        if "CRITICAL" in severities:
            highest_severity = "CRITICAL"
        elif "WARNING" in severities:
            highest_severity = "WARNING"
        else:
            highest_severity = "INFO"

    return {
        "has_conflict": has_conflict,
        "conflicts_count": len(conflicts),
        "highest_severity": highest_severity,
        "conflicts": conflicts
    }

