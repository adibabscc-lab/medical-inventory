// Seed / demo data for MediCare HMS.
// Everything here is fictional sample data used to pre-populate the app.

export const seedUsers = [
  { id: 'U-ADMIN', username: 'admin', password: 'password123', role: 'admin', name: 'System Admin', linkedId: null },
  { id: 'U-DOC1', username: 'dr.sharma', password: 'password123', role: 'doctor', name: 'Dr. Anil Sharma', linkedId: 'D-1001' },
  { id: 'U-DOC2', username: 'dr.kaur', password: 'password123', role: 'doctor', name: 'Dr. Simran Kaur', linkedId: 'D-1002' },
  { id: 'U-NURSE1', username: 'nurse.kaur', password: 'password123', role: 'nurse', name: 'Nurse Harpreet Kaur', linkedId: 'S-2001' },
  { id: 'U-RECEP1', username: 'reception', password: 'password123', role: 'receptionist', name: 'Priya Verma', linkedId: 'S-2002' },
  { id: 'U-PHARM1', username: 'pharmacist', password: 'password123', role: 'pharmacist', name: 'Rajesh Kumar', linkedId: 'S-2003' },
  { id: 'U-LAB1', username: 'labtech', password: 'password123', role: 'labtech', name: 'Sunita Rani', linkedId: 'S-2004' },
  { id: 'U-PAT1', username: 'patient1', password: 'password123', role: 'patient', name: 'Ramandeep Singh', linkedId: 'P-1001' },
]

export const seedPatients = [
  { id: 'P-1001', name: 'Ramandeep Singh', age: 34, gender: 'Male', phone: '9876500001', address: 'Model Town, Bathinda', bloodGroup: 'B+', emergencyContactName: 'Jasbir Singh', emergencyContactPhone: '9876500011', registeredOn: '2026-01-12' },
  { id: 'P-1002', name: 'Simarjeet Kaur', age: 28, gender: 'Female', phone: '9876500002', address: 'Civil Lines, Bathinda', bloodGroup: 'O+', emergencyContactName: 'Manjeet Kaur', emergencyContactPhone: '9876500012', registeredOn: '2026-02-03' },
  { id: 'P-1003', name: 'Arjun Mehta', age: 45, gender: 'Male', phone: '9876500003', address: 'Sector 9, Chandigarh', bloodGroup: 'A+', emergencyContactName: 'Neha Mehta', emergencyContactPhone: '9876500013', registeredOn: '2026-03-15' },
  { id: 'P-1004', name: 'Kavita Sharma', age: 60, gender: 'Female', phone: '9876500004', address: 'Dugri, Ludhiana', bloodGroup: 'AB-', emergencyContactName: 'Rohit Sharma', emergencyContactPhone: '9876500014', registeredOn: '2026-04-02' },
  { id: 'P-1005', name: 'Gurpreet Singh', age: 52, gender: 'Male', phone: '9876500005', address: 'Guru Nanak Nagar, Bathinda', bloodGroup: 'O-', emergencyContactName: 'Baljeet Kaur', emergencyContactPhone: '9876500015', registeredOn: '2026-05-20' },
  { id: 'P-1006', name: 'Anjali Verma', age: 8, gender: 'Female', phone: '9876500006', address: 'Urban Estate, Patiala', bloodGroup: 'A-', emergencyContactName: 'Suresh Verma', emergencyContactPhone: '9876500016', registeredOn: '2026-06-11' },
  { id: 'P-1007', name: 'Mohammed Iqbal', age: 39, gender: 'Male', phone: '9876500007', address: 'Bhucho Road, Bathinda', bloodGroup: 'B-', emergencyContactName: 'Ayesha Iqbal', emergencyContactPhone: '9876500017', registeredOn: '2026-07-01' },
  { id: 'P-1008', name: 'Rani Devi', age: 71, gender: 'Female', phone: '9876500008', address: 'Malout Road, Muktsar', bloodGroup: 'O+', emergencyContactName: 'Suresh Kumar', emergencyContactPhone: '9876500018', registeredOn: '2026-07-22' },
]

export const seedDoctors = [
  { id: 'D-1001', name: 'Dr. Anil Sharma', specialization: 'Cardiologist', department: 'Cardiology', phone: '9988000001', email: 'anil.sharma@medicare.in', consultationFee: 700, availability: 'Mon-Sat, 9:00 AM - 2:00 PM', status: 'Active' },
  { id: 'D-1002', name: 'Dr. Simran Kaur', specialization: 'Gynecologist', department: 'Gynecology', phone: '9988000002', email: 'simran.kaur@medicare.in', consultationFee: 600, availability: 'Mon-Fri, 10:00 AM - 4:00 PM', status: 'Active' },
  { id: 'D-1003', name: 'Dr. Rakesh Gupta', specialization: 'Orthopedic', department: 'Orthopedics', phone: '9988000003', email: 'rakesh.gupta@medicare.in', consultationFee: 650, availability: 'Tue-Sun, 11:00 AM - 5:00 PM', status: 'Active' },
  { id: 'D-1004', name: 'Dr. Neha Bansal', specialization: 'Pediatrician', department: 'Pediatrics', phone: '9988000004', email: 'neha.bansal@medicare.in', consultationFee: 500, availability: 'Mon-Sat, 8:00 AM - 1:00 PM', status: 'Active' },
  { id: 'D-1005', name: 'Dr. Vikram Singh', specialization: 'General Physician', department: 'General Medicine', phone: '9988000005', email: 'vikram.singh@medicare.in', consultationFee: 400, availability: 'Mon-Sun, 9:00 AM - 9:00 PM', status: 'On Leave' },
]

export const seedAppointments = [
  { id: 'A-3001', patientId: 'P-1001', doctorId: 'D-1001', date: '2026-08-10', time: '10:00', reason: 'Chest pain follow-up', status: 'Confirmed', createdOn: '2026-08-05' },
  { id: 'A-3002', patientId: 'P-1002', doctorId: 'D-1002', date: '2026-08-10', time: '11:30', reason: 'Routine checkup', status: 'Pending', createdOn: '2026-08-06' },
  { id: 'A-3003', patientId: 'P-1003', doctorId: 'D-1003', date: '2026-08-09', time: '15:00', reason: 'Knee pain', status: 'Completed', createdOn: '2026-08-01' },
  { id: 'A-3004', patientId: 'P-1004', doctorId: 'D-1005', date: '2026-08-08', time: '09:30', reason: 'Fever', status: 'Completed', createdOn: '2026-08-07' },
  { id: 'A-3005', patientId: 'P-1006', doctorId: 'D-1004', date: '2026-08-10', time: '09:00', reason: 'Vaccination', status: 'Confirmed', createdOn: '2026-08-06' },
  { id: 'A-3006', patientId: 'P-1005', doctorId: 'D-1001', date: '2026-08-11', time: '12:00', reason: 'Blood pressure review', status: 'Pending', createdOn: '2026-08-08' },
  { id: 'A-3007', patientId: 'P-1007', doctorId: 'D-1003', date: '2026-08-03', time: '16:00', reason: 'Fracture review', status: 'Cancelled', createdOn: '2026-07-30' },
]

export const seedBeds = [
  { id: 'B-101', roomNumber: '101', type: 'General', chargePerDay: 800, status: 'Occupied' },
  { id: 'B-102', roomNumber: '102', type: 'General', chargePerDay: 800, status: 'Available' },
  { id: 'B-103', roomNumber: '103', type: 'General', chargePerDay: 800, status: 'Available' },
  { id: 'B-201', roomNumber: '201', type: 'Private', chargePerDay: 2500, status: 'Occupied' },
  { id: 'B-202', roomNumber: '202', type: 'Private', chargePerDay: 2500, status: 'Available' },
  { id: 'B-301', roomNumber: 'ICU-1', type: 'ICU', chargePerDay: 6000, status: 'Occupied' },
  { id: 'B-302', roomNumber: 'ICU-2', type: 'ICU', chargePerDay: 6000, status: 'Available' },
  { id: 'B-401', roomNumber: '401', type: 'Semi-Private', chargePerDay: 1500, status: 'Available' },
]

export const seedAdmissions = [
  { id: 'ADM-5001', patientId: 'P-1005', doctorId: 'D-1001', bedId: 'B-101', admitDate: '2026-08-05', reason: 'Cardiac observation', status: 'Admitted', dischargeDate: null, dischargeSummary: '' },
  { id: 'ADM-5002', patientId: 'P-1008', doctorId: 'D-1005', bedId: 'B-201', admitDate: '2026-08-07', reason: 'Severe dehydration', status: 'Admitted', dischargeDate: null, dischargeSummary: '' },
  { id: 'ADM-5003', patientId: 'P-1007', doctorId: 'D-1003', bedId: 'B-301', admitDate: '2026-08-08', reason: 'Post-surgery ICU care', status: 'Admitted', dischargeDate: null, dischargeSummary: '' },
  { id: 'ADM-5004', patientId: 'P-1003', doctorId: 'D-1003', bedId: 'B-102', admitDate: '2026-07-20', reason: 'Knee surgery recovery', status: 'Discharged', dischargeDate: '2026-07-28', dischargeSummary: 'Recovered well, advised physiotherapy for 4 weeks.' },
]

export const seedMedicines = [
  { id: 'M-9001', name: 'Paracetamol 500mg', category: 'Tablet', manufacturer: 'Cipla', unit: 'Strip', price: 20, stock: 240, lowStockThreshold: 50, expiryDate: '2027-03-01' },
  { id: 'M-9002', name: 'Amoxicillin 250mg', category: 'Capsule', manufacturer: 'Sun Pharma', unit: 'Strip', price: 45, stock: 30, lowStockThreshold: 40, expiryDate: '2026-11-15' },
  { id: 'M-9003', name: 'Cetirizine 10mg', category: 'Tablet', manufacturer: 'Mankind', unit: 'Strip', price: 15, stock: 120, lowStockThreshold: 30, expiryDate: '2027-06-01' },
  { id: 'M-9004', name: 'ORS Sachet', category: 'Sachet', manufacturer: 'FDC', unit: 'Piece', price: 10, stock: 300, lowStockThreshold: 100, expiryDate: '2027-01-01' },
  { id: 'M-9005', name: 'Insulin Glargine', category: 'Injection', manufacturer: 'Biocon', unit: 'Vial', price: 380, stock: 12, lowStockThreshold: 15, expiryDate: '2026-09-30' },
  { id: 'M-9006', name: 'Azithromycin 500mg', category: 'Tablet', manufacturer: 'Alkem', unit: 'Strip', price: 60, stock: 8, lowStockThreshold: 20, expiryDate: '2026-08-25' },
  { id: 'M-9007', name: 'Cough Syrup', category: 'Syrup', manufacturer: 'Himalaya', unit: 'Bottle', price: 85, stock: 55, lowStockThreshold: 20, expiryDate: '2027-02-14' },
]

export const seedMedicineTransactions = [
  { id: 'MT-1', medicineId: 'M-9002', type: 'Purchase', quantity: 50, date: '2026-07-01', amount: 2250 },
  { id: 'MT-2', medicineId: 'M-9001', type: 'Sale', quantity: 2, patientId: 'P-1001', date: '2026-08-05', amount: 40 },
  { id: 'MT-3', medicineId: 'M-9006', type: 'Sale', quantity: 1, patientId: 'P-1007', date: '2026-08-06', amount: 60 },
  { id: 'MT-4', medicineId: 'M-9004', type: 'Sale', quantity: 5, patientId: 'P-1006', date: '2026-08-07', amount: 50 },
]

export const seedLabTests = [
  { id: 'LT-701', name: 'Complete Blood Count (CBC)', category: 'Blood', price: 350, sampleType: 'Blood' },
  { id: 'LT-702', name: 'Blood Sugar (Fasting)', category: 'Blood', price: 150, sampleType: 'Blood' },
  { id: 'LT-703', name: 'Lipid Profile', category: 'Blood', price: 600, sampleType: 'Blood' },
  { id: 'LT-704', name: 'Urine Routine', category: 'Urine', price: 200, sampleType: 'Urine' },
  { id: 'LT-705', name: 'X-Ray Chest', category: 'Radiology', price: 500, sampleType: 'N/A' },
  { id: 'LT-706', name: 'ECG', category: 'Cardiology', price: 400, sampleType: 'N/A' },
]

export const seedLabBookings = [
  { id: 'LB-801', patientId: 'P-1001', doctorId: 'D-1001', testId: 'LT-706', bookingDate: '2026-08-09', status: 'Report Ready', result: 'Normal sinus rhythm, no abnormality detected.', reportDate: '2026-08-09' },
  { id: 'LB-802', patientId: 'P-1005', doctorId: 'D-1001', testId: 'LT-701', bookingDate: '2026-08-08', status: 'Sample Collected', result: '', reportDate: null },
  { id: 'LB-803', patientId: 'P-1004', doctorId: 'D-1005', testId: 'LT-702', bookingDate: '2026-08-08', status: 'Report Ready', result: 'Fasting glucose 96 mg/dL - within normal range.', reportDate: '2026-08-08' },
  { id: 'LB-804', patientId: 'P-1008', doctorId: 'D-1005', testId: 'LT-704', bookingDate: '2026-08-07', status: 'Pending', result: '', reportDate: null },
]

export const seedBills = [
  { id: 'BILL-4001', patientId: 'P-1001', type: 'OPD', date: '2026-08-05', items: [ { description: 'Consultation - Dr. Anil Sharma', amount: 700 }, { description: 'Medicine - Paracetamol 500mg x2', amount: 40 } ], total: 740, paymentStatus: 'Paid' },
  { id: 'BILL-4002', patientId: 'P-1004', type: 'OPD', date: '2026-08-08', items: [ { description: 'Consultation - Dr. Vikram Singh', amount: 400 }, { description: 'Lab - Blood Sugar (Fasting)', amount: 150 } ], total: 550, paymentStatus: 'Paid' },
  { id: 'BILL-4003', patientId: 'P-1003', type: 'Admission', date: '2026-07-28', admissionId: 'ADM-5004', items: [ { description: 'Room charges (8 days x General @ Rs.800)', amount: 6400 }, { description: 'Doctor charges', amount: 3500 }, { description: 'Surgery charges', amount: 25000 } ], total: 34900, paymentStatus: 'Paid' },
  { id: 'BILL-4004', patientId: 'P-1007', type: 'Lab', date: '2026-08-06', items: [ { description: 'Medicine - Azithromycin 500mg', amount: 60 } ], total: 60, paymentStatus: 'Pending' },
]

export const seedStaff = [
  { id: 'S-2001', name: 'Harpreet Kaur', role: 'Nurse', department: 'Cardiology', phone: '9977000001', joinDate: '2024-02-01', status: 'Active' },
  { id: 'S-2002', name: 'Priya Verma', role: 'Receptionist', department: 'Front Desk', phone: '9977000002', joinDate: '2023-11-10', status: 'Active' },
  { id: 'S-2003', name: 'Rajesh Kumar', role: 'Pharmacist', department: 'Pharmacy', phone: '9977000003', joinDate: '2022-06-15', status: 'Active' },
  { id: 'S-2004', name: 'Sunita Rani', role: 'Lab Technician', department: 'Laboratory', phone: '9977000004', joinDate: '2023-01-20', status: 'Active' },
  { id: 'S-2005', name: 'Manpreet Kaur', role: 'Nurse', department: 'ICU', phone: '9977000005', joinDate: '2024-05-05', status: 'Active' },
  { id: 'S-2006', name: 'Deepak Chawla', role: 'Receptionist', department: 'Front Desk', phone: '9977000006', joinDate: '2025-01-15', status: 'On Leave' },
]
