# **Xurya Project Management System**

## **Summary**

Platform manajemen proyek PLTS (Pembangkit Listrik Tenaga Surya) enterprise untuk PT Xurya Daya Indonesia yang menyelaraskan seluruh divisi internal (Sales & Marketing, Engineering, OPS/Project, SCM, O&M, Commercial, Legal, F&A, Gov't Relation, E&S) beserta pihak eksternal (EPC Contractor, Vendor, Client, Stakeholder) dalam satu sistem terpusat. Setiap divisi memiliki menu dan fitur sesuai jobdesk-nya, dan seluruh data terhubung ke database proyek sentral.

## **Project Lifecycle (Milestone Proyek PLTS)**

Setiap proyek PLTS mengikuti alur fase berikut, sesuai dokumen Project Flow Xurya:

| **#** | **Fase**                          | **Penanda / Trigger**                                                       |
| ----- | --------------------------------- | --------------------------------------------------------------------------- |
| 1     | Sales Lead                        | Potensi proyek masuk (dari ERP/referral/EPC)                                |
| ---   | ---                               | ---                                                                         |
| 2     | Sales Pitch                       | Pitchbook dibuat, Site Visit Preparation, data PLN diminta                  |
| ---   | ---                               | ---                                                                         |
| 3     | Feasibility Study                 | Preliminary Design & Structural Analysis selesai, Investment Pager dibuat   |
| ---   | ---                               | ---                                                                         |
| 4     | Negotiation                       | Term Sheet ditandatangani                                                   |
| ---   | ---                               | ---                                                                         |
| 5     | Due Diligence                     | Contract ditandatangani, EPC Tender, Final Structural Analysis              |
| ---   | ---                               | ---                                                                         |
| 6     | Detailed Engineering Design (DED) | DED di-review & di-approve oleh Engineering & EPC, DED QC Checklist selesai |
| ---   | ---                               | ---                                                                         |
| 7     | Construction                      | Installation → Interconnection → QC Check → System Test → PR Test           |
| ---   | ---                               | ---                                                                         |
| 8     | Commercial / BAST                 | BAST ditandatangani dengan Customer & EPC, proyek beroperasi                |
| ---   | ---                               | ---                                                                         |

Setiap fase memiliki document checklist per divisi (sesuai dokumen Project Flow halaman 1-2) yang harus diselesaikan sebelum proyek lanjut ke fase berikutnya.

## **Menu & Fitur per Divisi**

### **🏠 Dashboard (Semua User)**

- Summary cards: proyek aktif, task overdue, task selesai, milestone mendekati deadline
- KPI charts: progress proyek per fase, distribusi task per divisi
- Activity feed: aktivitas terbaru lintas divisi
- Quick access ke proyek & task yang di-assign

### **📁 Database Proyek (Menu Utama - Semua User)**

- Daftar Seluruh Proyek dalam tabel dengan filter: fase, status, divisi, prioritas, tanggal, PM
- Klik proyek → Detail Proyek yang menampilkan:
  - Info umum: nama proyek, lokasi, customer, kapasitas kWp, tanggal target commercial
  - Fase/Milestone tracker: visual progress dari Sales Lead → Commercial/BAST
  - Document Checklist per Fase: checklist dokumen yang harus diselesaikan tiap divisi di setiap fase
  - Tim yang terlibat: PM, Project Coordinator, Engineering, EPC, dll
  - Daftar task terkait proyek
  - Dokumen & file terlampir
  - Activity log / history
- CRUD penuh: buat proyek baru, edit, arsipkan

### **📊 Sales & Marketing**

- Sales Pipeline: daftar leads/prospek dengan status (Lead → Pitch → Negotiation → Won/Lost)
- Buat Sales Lead baru: input data customer, lokasi, estimasi kapasitas
- Pitchbook Management: upload & kelola pitchbook per proyek
- Site Visit Preparation: form persiapan site visit, request data dari client (PLN bill, as-built drawing)
- Investment Pager: buat & revisi Investment Pager, input Target IRR
- Term Sheet Tracker: status term sheet per proyek (draft → review → signed)
- Contract Tracker: status kontrak customer
- PLTS Establishment Data: input data untuk registrasi PLTS
- Customer Info Request List: tracking permintaan data ke customer
- Marketing Partner Management: form referral & tracking partner fee

### **🔧 Engineering**

- Preliminary Design Management: buat & kelola preliminary design per proyek
  - Initial Preliminary Design (fase Feasibility Study)
  - Revised Preliminary Design (fase Negotiation)
  - Final Preliminary Design (fase Due Diligence)
- Site Visit Report: buat laporan site visit dengan data struktural
- Structural Data Form: input data untuk analisa struktur
- DED (Detailed Engineering Design):
  - Review & Approval drawing dari EPC/Contractor
  - DED QC Checklist
  - Tanda tangan digital DED oleh Engineering & EPC
- Construction Drawing: review & approve construction drawing dari EPC
- RFP (Request for Proposal): buat & kelola RFP untuk EPC tender
- Xurya App Setup: setup & approve monitoring app per proyek
- O&M Handover Checklist: checklist serah terima ke O&M
- As-Built Drawing: upload & sign-off as-built drawing
- PR Test & System Test: dokumentasi hasil testing

### **🏗️ OPS / Project Team**

#### Project Coordinator / Project Manager

- Project Management Board:
  - Kanban Board: task per proyek (To Do → In Progress → Review → Done)
  - List View: tabel task dengan sort/filter
  - Timeline View: visualisasi jadwal task & milestone
- Cost Estimator: review & approve cost estimator, request adjustment di ERP
- EPC Tender Management:
  - Buat tender, undang EPC
  - EPC Tender Scoring
  - EPC Winner Form
  - Signed EPC Contract tracking
- Material Purchase Request: buat MPR (module only & all else)
- Project Kick-Off Meeting: minutes & checklist
- Construction Management:
  - Task assignment ke EPC per fase konstruksi
  - Daily & weekly progress update
  - Installation tracking
  - Interconnection tracking
  - QC Check scheduling & results
  - System Test scheduling & results
  - PR Test scheduling & results
- BAST Management:
  - BAST dengan Customer (upload & tracking tanda tangan)
  - BAST dengan EPC
- Project Permit: request & tracking permit
- Budget Monitoring: actual cost vs target budget per proyek
- Phase Breakdown: breakdown proyek per fase (jika needed)

#### Structural Engineer

- Structural Analysis: preliminary (in-house) & final (by consultant)
- Structural Consultant Management: assign & track pekerjaan konsultan
- Structural Report Review: review laporan dari konsultan

#### EPC Partnership

- EPC Database: daftar EPC partner dengan performance history
- EPC Onboarding: form onboarding EPC baru
- EPC Performance Review: scoring workmanship, project management, HSE, timeliness
- EPC Tender Scoring System: kelola sistem scoring tender

### **📦 SCM (Supply Chain Management)**

#### Procurement

- Purchase Request Management: daftar PR dari Project team, status tracking
- Purchase Order Management: buat PO, tracking status (Draft → Approved → Sent → Received)
- Vendor Management: database vendor, performance tracking, harga terakhir
- Material Price Comparison: bandingkan harga antar vendor
- Warranty Claims: tracking klaim garansi produk

#### Warehousing & Logistics

- Inventory Management: stok per warehouse, masuk/keluar, stock opname
- Material Delivery Tracking: tracking pengiriman material ke site
- Warehouse Management: daftar warehouse, kapasitas, kontrak

#### Payment Control

- Payment Request Management: buat & tracking payment request per proyek
- Cost Allocation: alokasi biaya per proyek (goods & services breakdown)
- Project Cost Summary: ringkasan biaya aktual vs budget per proyek
- Monthly Payment Planning: jadwal pembayaran bulanan

### **🔧 O&M (Operation & Maintenance)**

- O&M Revenue Review: review revenue O&M & approval VP O&M/CEO
- O&M Handover Checklist: approve & complete checklist serah terima dari Project
- Performance Report: buat laporan performa PLTS untuk customer
- After-Sales Service: tracking layanan after-sales
- MPG Report: buat & kelola MPG report
- Payment Retention Review: review retensi pembayaran dengan Project & F&A
- Training Handover: tracking handover training ke client

### **💰 Commercial**

- Investment Pager Review: review & approve Investment Pager (termasuk Target Project Budget)
- Term Sheet Review: review term sheet
- Contract Review: review kontrak customer
- PLTS Establishment Data Verification: verifikasi data PLTS
- MPG Report Review: review MPG report
- Realised IRR & Production: tracking IRR aktual & produksi aktual

### **⚖️ Legal**

- Term Sheet Review: review term sheet (deviasi dari standar)
- Contract Management: review kontrak customer (standard & with deviation)
- EPC Contract Review: review kontrak EPC
- Customer Registration Form Review: review form registrasi customer
- Permit Assistance: bantu project team untuk permit request
- BAST Review: review BAST dengan customer & EPC yang di-upload

### **💳 F&A (Finance & Accounting)**

- Customer Registration Review: review form registrasi customer
- Tariff Validation: validasi tarif dasar listrik customer
- Customer Profile Management: buat profil customer di Jurnal
- Project Cost Monitoring: monitoring biaya proyek vs target budget
- Jurnal Bundle: kelola jurnal bundle proyek
- Invoice Management: terbitkan invoice ke customer
- Collection Tracking: tracking pembayaran dari customer
- Payment Retention Review: review retensi dengan Project & O&M
- PLTS Establishment Data Verification: verifikasi data PLTS

### **🏛️ Government Relations**

- Permit Acquisition: tracking & management permit (PLN, ESDM, DJK, LIT)
- Permit Budget Management: tracking biaya permit per proyek
- Stakeholder Database: profiling stakeholder pemerintah
- Policy & Regulation Updates: database regulasi PV terkini
- Annual Report Submission: tracking laporan tahunan ke DJK & ESDM

### **🛡️ E&S (Environmental & Social)**

- E&S Policy Management: kelola kebijakan E&S sesuai IFC Performance Standards
- HSE Audit: jadwal & hasil audit HSE di site
- Safety Equipment Audit: audit peralatan safety di O&M
- Certification Management: tracking sertifikasi (ISO, B-Corp)
- E&S Reporting: laporan periodik ke shareholder
- HSE Training: tracking pelatihan HSE internal & external

### **🌐 Portal External (EPC / Vendor / Client)**

#### EPC Contractor Portal

- Lihat proyek yang di-assign
- Upload progress dokumentasi konstruksi per task
- Lihat DED & construction drawing
- Update status task (Installation, QC, System Test, dll)
- Upload deliverable & BAST

#### Client / Stakeholder Portal

- Lihat progress proyek mereka (read-only)
- Lihat milestone tracker per fase
- Lihat laporan ringkas & performance report
- Download dokumen yang di-share (BAST, as-built, dll)

#### Vendor / Supplier Portal

- Lihat PO yang diterbitkan untuk mereka
- Update status pengiriman material
- Upload dokumen pengiriman

## **Data yang Dibutuhkan**

Database dengan tabel-tabel berikut:

Core

- Users - semua pengguna (internal & external) dengan role, divisi, email, nama, jabatan
- Departments - divisi: Sales & Marketing, Engineering, OPS, SCM, O&M, Commercial, Legal, F&A, Gov't Relation, E&S
- Projects - proyek PLTS: nama, lokasi, customer, kapasitas kWp, fase aktif, PM, tanggal target commercial, status
- Project Phases - tracking fase per proyek (Sales Lead → Commercial) dengan tanggal mulai/selesai aktual
- Phase Document Checklist - checklist dokumen per divisi per fase per proyek

Task & Milestone

- Tasks - task dalam proyek: judul, deskripsi, assignee, divisi, prioritas, due date, status, fase terkait
- Sub Tasks - sub-task dari task utama
- Comments - komentar per task

Engineering

- Designs - preliminary design, DED, construction drawing, as-built per proyek
- Site Visit Reports - laporan site visit
- Structural Analysis - hasil analisa struktur (preliminary & final)

EPC & Tender

- EPC Partners - database EPC: nama, kontak, performance score, status
- EPC Tenders - tender per proyek: EPC yang diundang, scoring, winner
- EPC Contracts - kontrak EPC per proyek

SCM

- Purchase Requests - PR dari Project team
- Purchase Orders - PO ke vendor
- Vendors - database vendor/supplier
- Inventory - stok material per warehouse
- Payment Requests - request pembayaran per proyek
- Warehouses - daftar warehouse

Sales & Commercial

- Customers - database customer/client
- Sales Leads - pipeline penjualan
- Term Sheets - term sheet per proyek
- Contracts - kontrak customer per proyek
- Investment Pagers - investment pager per proyek
- Invoices - invoice ke customer

Permits & Compliance

- Permits - permit per proyek (PLN, ESDM, DJK, LIT)
- HSE Audits - hasil audit HSE
- Certifications - sertifikasi perusahaan

Documents & Activity

- Documents - file yang dilampirkan ke proyek/task/design
- Activity Log - history aktivitas per proyek
- Notifications - notifikasi per user

## **Struktur Role & Akses**

| **Role**                        | **Akses**                                                                    |
| ------------------------------- | ---------------------------------------------------------------------------- |
| Super Admin / VP                | Semua menu & data, kelola user & konfigurasi sistem                          |
| ---                             | ---                                                                          |
| Head of Project                 | Semua proyek, approve cost deviation (M2), BAST signing, EPC discipline      |
| ---                             | ---                                                                          |
| Project Manager                 | Proyek yang di-assign, approve cost deviation (M1), BAST signing, EPC tender |
| ---                             | ---                                                                          |
| Project Coordinator             | Proyek yang di-assign, approve cost deviation (S2), BAST signing             |
| ---                             | ---                                                                          |
| Engineering Lead                | Menu Engineering, structural consultant management, BAST struktural          |
| ---                             | ---                                                                          |
| Engineering Staff               | Menu Engineering (create & review preliminary structural)                    |
| ---                             | ---                                                                          |
| SCM Manager                     | Semua menu SCM, approve cost deviation (M1), vendor discipline               |
| ---                             | ---                                                                          |
| Procurement Staff               | Menu Procurement (PR, PO, vendor)                                            |
| ---                             | ---                                                                          |
| Warehouse Supervisor            | Menu Warehouse & Inventory                                                   |
| ---                             | ---                                                                          |
| Payment Control                 | Menu Payment Control & Cost Allocation                                       |
| ---                             | ---                                                                          |
| Sales & Marketing               | Menu Sales, pipeline, pitchbook, term sheet, contract                        |
| ---                             | ---                                                                          |
| Commercial                      | Menu Commercial, Investment Pager review, MPG review                         |
| ---                             | ---                                                                          |
| Legal                           | Menu Legal, review term sheet/contract/BAST                                  |
| ---                             | ---                                                                          |
| F&A                             | Menu F&A, tariff validation, invoice, collection, cost monitoring            |
| ---                             | ---                                                                          |
| O&M                             | Menu O&M, handover checklist, performance report, MPG                        |
| ---                             | ---                                                                          |
| Gov't Relation                  | Menu Permit Acquisition, Policy & Regulation                                 |
| ---                             | ---                                                                          |
| E&S                             | Menu E&S, HSE audit, safety, certification, reporting                        |
| ---                             | ---                                                                          |
| EPC Contractor (External)       | Portal EPC: lihat proyek, upload progress, update task status                |
| ---                             | ---                                                                          |
| Client / Stakeholder (External) | Portal Client: lihat progress & milestone (read-only)                        |
| ---                             | ---                                                                          |
| Vendor / Supplier (External)    | Portal Vendor: lihat PO, update status pengiriman                            |
| ---                             | ---                                                                          |

## **Asumsi**

- Aplikasi dibangun sebagai satu platform - internal & external users login ke URL yang sama, melihat menu berbeda sesuai role
- Branding menggunakan identitas Xurya (warna orange/kuning khas Xurya)
- Email integration diperlukan untuk notifikasi (undangan, reminder, approval request)
- Nomor dokumen (PO, PR, Invoice, dll) menggunakan auto-numbering system
- Data proyek menjadi pusat data - semua entitas (task, design, PR, PO, permit, dll) terhubung ke proyek

## **Fitur lainnya yang harus termasuk**

- Integrasi langsung ke ERP existing
- Time tracking & timesheet
- Budget approval matrix automation (manual approval)
- Chat real-time (hanya komentar per task)
- Native mobile app
- Integrasi kalender eksternal
- Xurya Calculator / cost estimator engine