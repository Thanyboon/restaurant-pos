# ครัวดี POS — Restaurant & Cafe

โครงเริ่มต้นระบบ POS แบบ PWA สำหรับร้านอาหารและคาเฟ่ รองรับหลายสาขาและหลายอุปกรณ์ โดยใช้ Next.js + Supabase (PostgreSQL/Auth/Realtime/Storage) และออกแบบให้ต่อ Google Sheets/Excel ได้

## สถานะความพร้อม

นี่คือ **starter implementation** ที่มีโครง Next.js, หน้าภาพรวม, หน้าขายพร้อมตะกร้า +/-, หน้าครัว, หน้าออเดอร์, หน้าตั้งค่า, customer menu placeholder, API สร้างออเดอร์ และ SQL schema/RLS เบื้องต้นแล้ว ยังไม่ใช่ระบบ production ที่เปิดรับเงินจริงได้ทันที: ต้องตั้งค่า Supabase, สร้างองค์กร/สาขา/สมาชิก, เติมสินค้า, ทำ flow ตรวจสลิป/ชำระเงินจริง, ต่อ realtime, printer bridge และ Google Sheets ก่อนเปิดร้าน

## ต้องมี
- Node.js 20.9+
- Git และบัญชี GitHub
- โปรเจกต์ Supabase
- บัญชี Vercel (หรือโฮสต์ Next.js ที่รองรับ)

## ติดตั้งในเครื่อง

```bash
cp .env.example .env.local
npm install
npm run dev
```

เติมค่า `NEXT_PUBLIC_SUPABASE_URL` และ `NEXT_PUBLIC_SUPABASE_ANON_KEY` ใน `.env.local` จาก Supabase Project Settings > API จากนั้นเปิด http://localhost:3000

## สร้างฐานข้อมูล

1. สร้าง Supabase project
2. เปิด SQL Editor แล้วรัน `supabase/migrations/0001_initial.sql`
3. เปิด Authentication และตั้งค่า provider ที่ต้องการ
4. สร้าง organization, branch และ membership ให้ผู้ใช้ (การสร้างผู้ใช้แรก/เจ้าของร้านควรทำผ่าน SQL Editor ที่เชื่อถือได้หรือ server-side admin script เท่านั้น)
5. เพิ่มหมวดหมู่และสินค้าในสาขา

ตัวอย่างสร้างองค์กรและสาขา (แทน UUID ผู้ใช้ด้วย `auth.users.id` จริง):

```sql
insert into public.organizations(name) values ('ร้านของฉัน') returning id;
insert into public.branches(organization_id,name,slug) values ('ORG_UUID','สาขาหลัก','main') returning id;
insert into public.memberships(organization_id,branch_id,user_id,role)
values ('ORG_UUID','BRANCH_UUID','AUTH_USER_UUID','owner');
```

## Deploy ด้วย GitHub + Vercel

1. สร้าง GitHub repository แล้ว push โฟลเดอร์นี้
2. ใน Vercel เลือก Add New Project > Import Git Repository
3. เพิ่ม Environment Variables ตาม `.env.example` (อย่าใส่ service role key ใน `NEXT_PUBLIC_*`)
4. Deploy
5. ตั้งค่า Supabase Auth Site URL และ Redirect URLs เป็นโดเมน Vercel ของคุณ

## ข้อควรระวังด้านธุรกรรม

- อย่าถือว่ารูปสลิปเป็นหลักฐานยืนยันเงินจริงโดยอัตโนมัติ ต้องตรวจด้วยพนักงานหรือผู้ให้บริการตรวจสอบธุรกรรม
- QR แบบกำหนดยอดต้องสร้าง PromptPay payload ที่ถูกต้องจากหมายเลขพร้อมเพย์/ข้อมูลผู้รับ ไม่ใช่แค่แปะรูป QR คงที่
- โค้ดนี้ยังไม่เปิด public anonymous ordering; ต้องเพิ่ม public menu endpoint ที่ตรวจ token/branch/table และป้องกัน spam ก่อนเปิดใช้งาน
- ห้ามเปิดใช้เงินจริงจนกว่าจะทดสอบ payment reconciliation, RLS, concurrent orders, backup/restore และ printer workflow
- Google Sheets เป็นปลายทางซิงก์/รายงาน ไม่ใช่ฐานข้อมูลหลัก

## เส้นทางสำคัญ

- `/` ภาพรวม
- `/pos` หน้าขาย (UI starter)
- `/kitchen` หน้าครัว (UI starter)
- `/orders` รายการออเดอร์
- `/settings` ตั้งค่าร้าน
- `/menu/[branchSlug]` หน้าเมนูลูกค้า (placeholder)
- `POST /api/orders` สร้างออเดอร์ผ่าน RPC ที่ตรวจ branch membership

## คำสั่ง

```bash
npm run dev
npm run typecheck
npm run build
```
