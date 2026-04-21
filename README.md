# EduTrack — Student Portal

A full-stack Student Management System built on **SAP Cloud Application Programming Model (CAP)**, deployed on **SAP Business Technology Platform (BTP)**.

**Author:** Pranjal Agarwal  
**Roll No:** 2305952  
**Program:** SAP BTP Developer — KIIT

---

## Tech Stack

| Layer | Technology |
|---|---|
| Backend Framework | SAP CAP (Node.js) |
| OData Protocol | OData v4 |
| Local Database | SQLite |
| Cloud Database | SAP HANA (HDI Container) |
| Authentication | SAP XSUAA |
| Deployment | SAP BTP Cloud Foundry + MTA |
| Frontend | Vanilla JS, HTML5, CSS3 |

---

## Features

- Add, Edit, Delete students (full CRUD via OData v4)
- Email field with validation
- Live search and filter by name or course
- Server-side input validation (CAP before handlers)
- BTP-ready MTA deployment descriptor
- Responsive UI with SAP Fiori-inspired design

---

## Project Structure

```
sapbtp/
├── app/                  # Frontend (HTML, CSS, JS)
│   ├── index.html
│   ├── script.js
│   └── styles.css
├── db/                   # Data model + seed data
│   ├── data-model.cds
│   └── csv/
│       └── Students.csv
├── srv/                  # CAP service layer
│   ├── cat-service.cds
│   └── student-service.js
├── .cdsrc.json
├── mta.yaml              # BTP deployment descriptor
├── package.json
└── serve-frontend.js
```

---

## How to Run Locally

### Prerequisites
- Node.js v18+
- SAP CDS CLI: `npm install -g @sap/cds-dk`

### Steps

```bash
# 1. Clone the repo
git clone https://github.com/<your-username>/edutrack-student-portal.git
cd edutrack-student-portal

# 2. Install dependencies
npm install

# 3. Start the CAP server (runs on port 4004)
cds watch

# 4. Open in browser
# http://localhost:4004
```

The app serves the frontend automatically via `.cdsrc.json` static file config.  
OData endpoint: `http://localhost:4004/catalog/Students`

---

## OData API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/catalog/Students` | List all students |
| POST | `/catalog/Students` | Add a student |
| PATCH | `/catalog/Students(ID)` | Update a student |
| DELETE | `/catalog/Students(ID)` | Delete a student |

---

## BTP Deployment

```bash
# Build MTA archive
npm run build

# Deploy to Cloud Foundry
cf login
npm run deploy
```

Requires an SAP BTP account with Cloud Foundry environment, HANA service, and XSUAA service instance.
