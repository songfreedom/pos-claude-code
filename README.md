# POS System - ລະບົບຂາຍໜ້າຮ້ານ

Modern Point of Sale System with AI Integration

## ຄຸນສົມບັດຫຼັກ (Key Features)

### 🛒 ການຂາຍ (Sales)
- ✅ ສະແກນບາໂຄດແບບທົ່ວໄປ
- ✅ ສະແກນບາໂຄດຈາກເຄື່ອງຊັ່ງນໍ້າໜັກ (Weight Scale Barcode)
- ✅ ຮອງຮັບການຊຳລະເງິນຫຼາຍຮູບແບບ (ເງິນສົດ, ບັດ, QR Code)
- ✅ ຄິດເງິນທອນອັດຕະໂນມັດ
- ⏳ ລະບົບໂປຣໂມຊັນ (ສ່ວນຫຼຸດ, ຊື້ X ແຖມ Y, ຊຸດສິນຄ້າ)
- ⏳ ພິມໃບເສັດຮັບເງິນ

### 📦 ການຈັດການສິນຄ້າ (Product Management)
- ✅ ສິນຄ້າທົ່ວໄປ (Simple Products)
- ✅ ສິນຄ້າຊັ່ງນໍ້າໜັກ (Weighted Products)
- ✅ ແພັກເກັດສິນຄ້າ (Package/Bundle)
- ✅ ສິນຄ້າຜະລິດເອງ (Manufactured Products)
- ✅ ຫຼາຍບາໂຄດຕໍ່ສິນຄ້າ
- ✅ ຈັດກຸ່ມສິນຄ້າ (Categories)

### 🏪 ຫຼາຍສາງ - ຫຼາຍສາຂາ (Multi-Store & Multi-Warehouse)
- ✅ ຮອງຮັບຫຼາຍບໍລິສັດ (Multi-Company)
- ✅ ຮອງຮັບຫຼາຍສາຂາ (Multi-Store)
- ✅ ຮອງຮັບຫຼາຍສາງ (Multi-Warehouse)
- ✅ 1 ສາຂາສາມາດມີຫຼາຍສາງ
- ⏳ ໂອນສິນຄ້າລະຫວ່າງສາຂາ/ສາງ

### 📊 ການຈັດການສາງ (Inventory Management)
- ✅ ຕິດຕາມສາງແບບ Real-time
- ✅ ບັນທຶກການເຄື່ອນໄຫວສິນຄ້າທຸກຄັ້ງ
- ⏳ ນັບສາງ (Stock Counting)
- ⏳ ປັບປຸງສາງ (Stock Adjustment)
- ⏳ ແຈ້ງເຕືອນເມື່ອສິນຄ້າໃກ້ໝົດ

### 🏭 ການຜະລິດ (Production/Manufacturing)
- ✅ ເບີກວັດຖຸດິບໄປຜະລິດ
- ✅ ບັນທຶກສູດການຜະລິດ
- ⏳ ຕິດຕາມການຜະລິດ
- ⏳ ລາຍງານຕົ້ນທຶນການຜະລິດ

### 💰 ບັນຊີພື້ນຖານ (Basic Accounting)
- ✅ ລູກໜີ້ (Accounts Receivable)
- ✅ ເຈົ້າໜີ້ (Accounts Payable)
- ⏳ ລາຍງານກຳໄລ-ຂາດທຶນ
- ⏳ ລາຍງານກະແສເງິນສົດ

### 👥 ການຈັດການຂໍ້ມູນ (Data Management)
- ✅ ຂໍ້ມູນລູກຄ້າ
- ✅ ຂໍ້ມູນຜູ້ສະໜອງ
- ✅ ຂໍ້ມູນພະນັກງານ
- ✅ ສິດທິການເຂົ້າໃຊ້ງານຕາມບົດບາດ (Role-based Access)

### 🤖 AI Integration
- ⏳ AI ຊ່ວຍວິເຄາະການຂາຍ
- ⏳ AI ແນະນຳການສັ່ງຊື້
- ⏳ AI ຊ່ວຍຈັດການສາງ
- ⏳ AI ຕອບຄຳຖາມ

## ເທັກໂນໂລຢີທີ່ໃຊ້ (Tech Stack)

### Frontend
- **Next.js 14** - React Framework with App Router
- **TypeScript** - Type Safety
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI Components
- **React Query** - Data Fetching & Caching
- **Zustand** - State Management

### Backend
- **Next.js API Routes** - API Backend
- **Prisma ORM** - Database ORM
- **PostgreSQL** - Database
- **NextAuth.js** - Authentication

### AI
- **Anthropic Claude** - AI Assistant

## ການຕິດຕັ້ງ (Installation)

### ຄວາມຕ້ອງການ (Prerequisites)
- Node.js 18+
- PostgreSQL 14+
- npm or yarn

### ຂັ້ນຕອນການຕິດຕັ້ງ (Setup Steps)

1. **Clone Repository**
```bash
git clone <repository-url>
cd pos-claude-code
```

2. **ຕິດຕັ້ງ Dependencies**
```bash
npm install
```

3. **ຕັ້ງຄ່າ Database**
```bash
# ສ້າງ database ໃໝ່
createdb pos_db

# ແກ້ໄຂ .env ໃຫ້ຖືກຕ້ອງ
cp .env.example .env
# ແກ້ໄຂ DATABASE_URL ໃນ .env
```

4. **Setup Database Schema**
```bash
npm run db:push
```

5. **ເຮັດວຽກ Development Server**
```bash
npm run dev
```

6. **ເປີດໃນ Browser**
```
http://localhost:3000
```

## ໂຄງສ້າງໂຟນເດີ (Project Structure)

```
pos-claude-code/
├── app/                    # Next.js App Router
│   ├── api/               # API Routes
│   ├── pos/               # POS Page
│   ├── products/          # Products Management
│   ├── inventory/         # Inventory Management
│   ├── reports/           # Reports & Analytics
│   └── layout.tsx         # Root Layout
├── components/            # React Components
│   ├── ui/               # UI Components (shadcn/ui)
│   └── providers.tsx     # Context Providers
├── lib/                   # Utility Functions
│   ├── prisma.ts         # Prisma Client
│   └── utils.ts          # Helper Functions
├── prisma/               # Database
│   └── schema.prisma     # Database Schema
├── hooks/                # Custom React Hooks
└── public/               # Static Files
```

## Database Schema

### ຕາຕະລາງຫຼັກ (Main Tables)

1. **Company** - ບໍລິສັດ
2. **Store** - ສາຂາຮ້ານ
3. **Warehouse** - ສາງສິນຄ້າ
4. **User** - ຜູ້ໃຊ້ງານ
5. **Product** - ສິນຄ້າ
6. **ProductBarcode** - ບາໂຄດສິນຄ້າ
7. **PackageItem** - ແພັກເກັດ
8. **Stock** - ຍອດສາງ
9. **StockMovement** - ການເຄື່ອນໄຫວສາງ
10. **StockTransfer** - ໂອນສິນຄ້າ
11. **StockCount** - ນັບສາງ
12. **Sale** - ການຂາຍ
13. **SaleItem** - ລາຍການຂາຍ
14. **ProductionOrder** - ການຜະລິດ
15. **Customer** - ລູກຄ້າ
16. **Supplier** - ຜູ້ສະໜອງ
17. **Promotion** - ໂປຣໂມຊັນ
18. **AccountReceivable** - ລູກໜີ້
19. **AccountPayable** - ເຈົ້າໜີ້

## ການໃຊ້ງານ Weight Scale Barcode

ລະບົບຮອງຮັບບາໂຄດຈາກເຄື່ອງຊັ່ງນໍ້າໜັກແບບມາດຕະຖານ:

**ຮູບແບບ: [Prefix 2][Product Code 5][Weight/Price 5][Check 1]**

- **Prefix 20-29**: ນໍ້າໜັກ
- **Prefix 21**: ນໍ້າໜັກເປັນກິໂລ (3 ທົດສະນິຍົມ)
- **Prefix 20**: ນໍ້າໜັກເປັນກຣາມ

ຕົວຢ່າງ:
- `2100001012340` = ສິນຄ້າລະຫັດ 00001, ນໍ້າໜັກ 1.234 kg

## ການພັດທະນາຕໍ່ (Roadmap)

### Phase 1 - Core POS ✅ (ສຳເລັດແລ້ວ)
- [x] Database Schema
- [x] Basic UI Components
- [x] POS Interface
- [x] Barcode Scanning
- [x] Weight Scale Support

### Phase 2 - Product & Inventory (ກຳລັງເຮັດ)
- [ ] Product CRUD
- [ ] Package Management
- [ ] Stock Management
- [ ] Stock Transfer
- [ ] Stock Counting

### Phase 3 - Sales & Promotion
- [ ] Complete Sales Flow
- [ ] Receipt Printing
- [ ] Promotion System
- [ ] Returns & Refunds

### Phase 4 - Production
- [ ] Production Orders
- [ ] Bill of Materials
- [ ] Production Tracking

### Phase 5 - Accounting & Reports
- [ ] AR/AP Management
- [ ] Financial Reports
- [ ] Sales Analytics
- [ ] Inventory Reports

### Phase 6 - AI Integration
- [ ] Sales Forecasting
- [ ] Smart Ordering
- [ ] Inventory Optimization
- [ ] AI Assistant

## Scripts

```bash
# Development
npm run dev          # Start dev server

# Database
npm run db:push      # Push schema to database
npm run db:migrate   # Create migration
npm run db:studio    # Open Prisma Studio

# Build & Production
npm run build        # Build for production
npm run start        # Start production server

# Linting
npm run lint         # Run ESLint
```

## ການປະກອບສ່ວນ (Contributing)

ຍິນດີຕ້ອນຮັບການປະກອບສ່ວນທຸກຮູບແບບ! ກະລຸນາ:

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

MIT License

## ຕິດຕໍ່ (Contact)

ຫາກມີຄຳຖາມຫຼືຕ້ອງການຄວາມຊ່ວຍເຫຼືອ ກະລຸນາສ້າງ Issue ໃນ GitHub

---

**Status**: 🚧 Under Active Development

**Legend**: ✅ Completed | ⏳ In Progress | ❌ Not Started
