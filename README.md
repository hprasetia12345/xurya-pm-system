# Xurya Project Management System

A comprehensive full-stack project management system for Xurya renewable energy projects.

## 🚀 Features

### Frontend (React + Vite + Tailwind CSS)
- **Modern UI/UX** with Framer Motion animations
- **Responsive Design** with mobile-first approach
- **Role-based Access Control** with protected routes
- **Real-time Notifications** and updates
- **Interactive Dashboard** with KPI charts
- **Project Management** with phase tracking
- **Task Management** with assignment and tracking
- **Document Management** with file uploads
- **Team Collaboration** with comments and updates

### Backend (Node.js + Express + MySQL)
- **RESTful API** with comprehensive endpoints
- **JWT Authentication** with refresh tokens
- **Role-based Authorization** (RBAC)
- **Database Management** with optimized queries
- **File Upload** with secure handling
- **Error Handling** with proper logging
- **CORS Configuration** for frontend integration

### Modules
- **Project Management**: Full project lifecycle tracking
- **Task Management**: Assignment, tracking, and completion
- **SCM**: Supply chain and vendor management
- **Engineering**: Design and analysis tools
- **Commercial**: Contracts and financial management
- **EPC Portal**: Contractor management interface
- **Client Portal**: Stakeholder access
- **Vendor Portal**: Supplier management
- **Government Relations**: Permit and compliance tracking
- **E&S QHSE**: Environmental and safety management

## 🛠️ Technology Stack

### Frontend
- **React 18** with functional components
- **Vite** for fast development
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Recharts** for data visualization
- **Lucide React** for icons
- **Axios** for API calls
- **React Router** for navigation

### Backend
- **Node.js** with Express.js
- **MySQL** with optimized schema
- **JWT** for authentication
- **bcrypt** for password hashing
- **cors** for cross-origin requests
- **helmet** for security
- **morgan** for logging
- **compression** for performance

## 📦 Installation

### Prerequisites
- Node.js 16+ 
- MySQL 8.0+
- npm or yarn

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

### Backend Setup
```bash
cd backend
npm install
npm run dev
```

### Database Setup
```bash
mysql -u root -p xurya_pm < setup_db_clean.sql
```

## 🔧 Configuration

### Environment Variables
Create `.env` files in both frontend and backend directories:

**Frontend (.env)**
```
VITE_API_URL=http://localhost:3000/api
```

**Backend (.env)**
```
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=xurya_pm
JWT_SECRET=your-secret-key
```

## 🌐 Access Points

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3000/api
- **Health Check**: http://localhost:3000/health

## 👤 Default Users

### Admin Access
- **Email**: admin@xurya.com
- **Password**: admin123
- **Role**: Super Admin

## 📊 Project Structure

```
Xurya_PM/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   ├── contexts/        # React contexts
│   │   ├── pages/           # Page components
│   │   ├── hooks/           # Custom hooks
│   │   └── utils/           # Utility functions
│   ├── public/              # Static assets
│   └── package.json
├── backend/                  # Node.js backend application
│   ├── controllers/          # API controllers
│   ├── routes/              # API routes
│   ├── middleware/          # Express middleware
│   ├── config/              # Configuration files
│   └── scripts/             # Database scripts
├── infrastructure/            # DevOps and deployment
│   ├── deployment/          # Deployment scripts
│   └── backup/             # Backup scripts
└── README.md                # This file
```

## 🔐 Security Features

- **JWT Authentication** with refresh tokens
- **Password Hashing** with bcrypt
- **Role-based Access Control** (RBAC)
- **CORS Protection** with whitelist
- **Rate Limiting** for API protection
- **Input Validation** and sanitization
- **SQL Injection Prevention** with prepared statements

## 📈 Performance Optimizations

- **Database Indexing** for fast queries
- **Response Compression** for faster loading
- **Static Asset Caching** 
- **Lazy Loading** for components
- **Code Splitting** for smaller bundles
- **Image Optimization** and compression

## 🧪 Testing

### API Testing
```bash
cd backend
npm test
```

### Frontend Testing
```bash
cd frontend
npm test
```

## 🚀 Deployment

### Development
- Frontend: Vite dev server (port 5173)
- Backend: Node.js server (port 3000)
- Database: MySQL (port 3306)

### Production
- Frontend: Static files on web server
- Backend: Node.js with PM2
- Database: MySQL with replication

## 📝 API Documentation

### Authentication Endpoints
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - User logout

### Project Endpoints
- `GET /api/data/projects` - Get all projects
- `POST /api/data/projects` - Create project
- `PUT /api/data/projects/:id` - Update project
- `DELETE /api/data/projects/:id` - Delete project

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Make your changes
4. Add tests if applicable
5. Submit pull request

## 📄 License

This project is proprietary to Xurya Renewable Energy.

## 📞 Support

For support and questions:
- **Email**: support@xurya.com
- **Documentation**: Available in `/docs` folder

---

**Built with ❤️ for Xurya Renewable Energy**
|   |-- package.json          # Dependencies backend
|   |-- server.js             # Entry point backend
|   |-- config/               # Konfigurasi aplikasi
|   |-- controllers/          # Logic controllers
|   |-- models/               # Database models
|   |-- routes/               # API routes
|   |-- middleware/           # Custom middleware
|   |-- utils/                # Utility functions
|   |-- uploads/              # File uploads
|   |-- logs/                 # Application logs
|   |-- backups/              # Database backups
|   |-- tests/                # Unit tests
|   `-- scripts/              # Maintenance scripts
|
|-- frontend/
|   |-- package.json          # Dependencies frontend
|   |-- vite.config.js        # Vite configuration
|   |-- tailwind.config.js    # Tailwind CSS config
|   |-- src/
|   |   |-- components/       # React components
|   |   |-- pages/            # Page components
|   |   |-- hooks/            # Custom hooks
|   |   |-- services/         # API services
|   |   |-- utils/            # Utility functions
|   |   |-- contexts/         # React contexts
|   |   |-- assets/           # Static assets
|   |   `-- styles/           # CSS styles
|   `-- public/               # Public assets
|
`-- README.md                 # Documentation
```

## Prerequisites

1. **Node.js** (v16.0.0 atau lebih tinggi)
2. **npm** (v8.0.0 atau lebih tinggi)
3. **XAMPP** dengan MySQL aktif
4. **Git** untuk version control

## Quick Start

### 1. Clone Repository

```bash
git clone <repository-url>
cd Xurya_PM
```

### 2. Setup Backend

```bash
# Masuk ke folder backend
cd backend

# Install dependencies
npm install

# Setup database
npm run init-db
```

### 3. Setup Frontend

```bash
# Masuk ke folder frontend (dari root)
cd ../frontend

# Install dependencies
npm install

# Jalankan development server
npm run dev
```

### 4. Jalankan Backend

```bash
# Dari folder backend
npm run dev
```

Aplikasi akan tersedia di:
- Frontend: http://localhost:5173
- Backend API: http://localhost:3000

## Database Setup

### Otomatis (Recommended)

Gunakan script yang sudah disediakan:

```bash
cd backend
npm run init-db    # Inisialisasi database
npm run reset-db   # Reset database (drop & recreate)
```

### Manual

1. Start XAMPP MySQL
2. Buka phpMyAdmin (http://localhost/phpmyadmin)
3. Import file `backend/setup_db.sql`

### Konfigurasi Database

Edit file `backend/.env`:

```env
# Database Connection
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=xurya_pm
DB_PORT=3306
```

## Database Schema

Database terdiri dari tabel-tabel utama:

### Core Tables
- **users_profile** - Data pengguna (internal & external)
- **departments** - Divisi perusahaan
- **projects** - Data proyek PLTS
- **project_phases** - Tracking fase proyek
- **phase_document_checklist** - Checklist dokumen per fase

### Task & Milestone
- **tasks** - Task dalam proyek
- **sub_tasks** - Sub-task
- **comments** - Komentar per task

### Engineering
- **engineering_designs** - Design engineering
- **site_visit_reports** - Laporan site visit
- **structural_analysis** - Analisa struktur

### EPC & Tender
- **epc_partners** - Database EPC partner
- **epc_tenders** - Data tender EPC
- **epc_contracts** - Kontrak EPC

### SCM
- **purchase_requests** - Purchase request
- **purchase_orders** - Purchase order
- **vendors** - Database vendor
- **warehouses** - Data warehouse
- **inventory_items** - Inventory management
- **payment_requests** - Payment request

### Sales & Commercial
- **customers** - Database customer
- **sales_leads** - Sales pipeline
- **invoices** - Invoice management

### Permits & Compliance
- **permits** - Tracking permit
- **hse_audits** - Audit HSE
- **certifications** - Sertifikasi perusahaan

### Documents & Activity
- **documents** - File management
- **activity_log** - History aktivitas
- **notifications** - Notifikasi user

## Project Lifecycle

Setiap proyek PLTS mengikuti fase berikut:

1. **Sales Lead** - Potensi proyek masuk
2. **Sales Pitch** - Pitchbook dibuat, Site Visit
3. **Feasibility Study** - Preliminary Design & Investment Pager
4. **Negotiation** - Term Sheet ditandatangani
5. **Due Diligence** - Contract, EPC Tender, Final Structural
6. **DED** - Detailed Engineering Design review & approval
7. **Construction** - Installation, QC, System Test, PR Test
8. **Commercial/BAST** - BAST ditandatangani, proyek beroperasi

## Role & Access System

### Internal Roles
- **Super Admin / VP** - Akses penuh sistem
- **Head of Project** - Semua proyek, approve M2
- **Project Manager** - Proyek assigned, approve M1
- **Project Coordinator** - Proyek assigned, approve S2
- **Engineering Lead** - Menu Engineering, structural consultant
- **Engineering Staff** - Menu Engineering (create & review)
- **SCM Manager** - Menu SCM lengkap, approve M1
- **Procurement Staff** - Menu Procurement
- **Warehouse Supervisor** - Menu Warehouse & Inventory
- **Payment Control** - Menu Payment Control
- **Sales & Marketing** - Menu Sales, pipeline, contracts
- **Commercial** - Menu Commercial, Investment Pager review
- **Legal** - Menu Legal, review contracts
- **F&A** - Menu F&A, invoice, collection
- **O&M** - Menu O&M, handover, performance report
- **Gov't Relation** - Menu Permit Acquisition
- **E&S** - Menu E&S, HSE audit, certification

### External Roles
- **EPC Contractor** - Portal EPC: lihat proyek, upload progress
- **Client / Stakeholder** - Portal Client: lihat progress (read-only)
- **Vendor / Supplier** - Portal Vendor: lihat PO, update pengiriman

## API Documentation

API documentation tersedia di:
- Swagger UI: http://localhost:3000/api-docs
- API Reference: http://localhost:3000/api

## Development

### Backend Development

```bash
cd backend
npm run dev          # Development dengan auto-restart
npm test             # Jalankan unit tests
npm run lint         # ESLint check
npm run lint:fix     # Fix ESLint issues
```

### Frontend Development

```bash
cd frontend
npm run dev          # Development server
npm run build        # Build untuk production
npm run preview      # Preview build
npm run lint         # ESLint check
```

## Environment Variables

### Backend (.env)

```env
# Database
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=xurya_pm

# Application
NODE_ENV=development
PORT=3000
JWT_SECRET=your_secret_here

# Email
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password

# File Upload
UPLOAD_PATH=./uploads
MAX_FILE_SIZE=10485760
ALLOWED_FILE_TYPES=pdf,doc,docx,xls,xlsx,png,jpg,jpeg
```

### Frontend (.env)

```env
VITE_API_URL=http://localhost:3000
VITE_APP_NAME=Xurya PM System
```

## Testing

### Backend Tests

```bash
cd backend
npm test                    # Jalankan semua tests
npm run test:watch         # Watch mode
npm run test:coverage      # Coverage report
```

### Frontend Tests

```bash
cd frontend
npm test                   # Jalankan tests
npm run test:ui           # Visual testing
```

## Deployment

### Production Build

```bash
# Frontend
cd frontend
npm run build

# Backend
cd backend
npm start
```

### Environment Setup

Production environment variables:

```env
NODE_ENV=production
DB_HOST=your-production-db-host
DB_USER=your-production-user
DB_PASSWORD=your-production-password
JWT_SECRET=your-production-jwt-secret
```

## Maintenance

### Database Backup

```bash
cd backend
npm run backup
```

### Database Restore

```bash
mysql -u root -p xurya_pm < backup_file.sql
```

### Log Management

Logs tersimpan di `backend/logs/`:
- `app.log` - Application logs
- `error.log` - Error logs
- `access.log` - Access logs

## Troubleshooting

### Common Issues

1. **Database Connection Error**
   - Pastikan XAMPP MySQL aktif
   - Cek konfigurasi di `.env`
   - Verify database exists

2. **Port Already in Use**
   ```bash
   # Kill process on port 3000
   npx kill-port 3000
   ```

3. **Module Not Found**
   ```bash
   # Clear npm cache
   npm cache clean --force
   rm -rf node_modules package-lock.json
   npm install
   ```

4. **Permission Issues**
   - Pastikan folder `uploads/` writable
   - Cek file permissions untuk XAMPP

## Contributing

1. Fork repository
2. Create feature branch: `git checkout -b feature/new-feature`
3. Commit changes: `git commit -am 'Add new feature'`
4. Push to branch: `git push origin feature/new-feature`
5. Submit pull request

## License

MIT License - see LICENSE file for details

## Support

For support and questions:
- Email: support@xurya.com
- Documentation: [Wiki](link-to-wiki)
- Issues: [GitHub Issues](link-to-issues)

---

© 2024 PT Xurya Daya Indonesia. All rights reserved.
