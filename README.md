# MediCare - Hospital Management System (React)

A full-featured Hospital Management System front-end built with React + Vite.
Data is persisted in the browser via localStorage (no backend required) so it
runs immediately after `npm install`.

## Modules included
1. Patient Management (registration, profile, UHID, history, emergency contact, visit history)
2. Doctor Management (registration, specialization, department, availability)
3. Appointment Management (booking, status workflow, history)
4. Bed & Room Management (room types, occupancy, allocation)
5. Admission & Discharge (admit, assign bed/doctor, discharge summary, final bill)
6. Pharmacy Management (medicine master, stock, purchase, sale/issue, expiry & low-stock alerts)
7. Laboratory Management (test master, booking, sample status, results, lab billing)
8. Billing & Payments (consolidated invoice: consultation + room + medicine + lab + other charges)
9. Staff Management (nurses, receptionists, pharmacists, lab technicians, attendance)
10. Login & Role Management (Admin, Doctor, Nurse, Receptionist, Pharmacist, Lab Technician, Patient)
11. Dashboard & Reports (live stats + daily/monthly/revenue/appointment/pharmacy/admission reports)

## Getting started

```bash
npm install
npm run dev
```

Open the printed local URL (usually http://localhost:5173).

## Demo logins

All demo accounts use the password `password123`.

| Role          | Username        |
|---------------|-----------------|
| Admin         | admin           |
| Doctor        | dr.sharma       |
| Nurse         | nurse.kaur      |
| Receptionist  | reception       |
| Pharmacist    | pharmacist      |
| Lab Technician| labtech         |
| Patient       | patient1        |

## Notes
- This is a self-contained demo/prototype: all data lives in the browser's
  localStorage under the `hms_*` keys. Clearing site data resets everything
  back to the seeded demo data.
- To connect it to a real backend, replace the functions in
  `src/context/DataContext.jsx` with API calls.
