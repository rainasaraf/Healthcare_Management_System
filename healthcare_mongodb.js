// Healthcare Management System - MongoDB Document Store Database
// Complete JavaScript Script for Task 3 & Task 6
// This script implements a NoSQL document store with embedded documents,
// arrays, denormalization, and aggregation queries

// ============================================================
// PART 1: DROP EXISTING COLLECTIONS
// ============================================================

db.patients.drop();
db.doctors.drop();
db.appointments.drop();
db.departments.drop();

// ============================================================
// PART 2: CREATE COLLECTIONS WITH DOCUMENTS
// ============================================================

// -----------------------------------------------------------
// Patients Collection with Embedded Medical Records
// Demonstrates: embedded documents, arrays, nested documents
// -----------------------------------------------------------

db.patients.insertOne({
  patient_id: "P001",
  person_id: 1,
  first_name: "John",
  last_name: "Smith",
  dob: ISODate("1985-03-15T00:00:00Z"),
  address: {
    street: "123 Main Street",
    city: "London",
    postcode: "SW1A 1AA"
  },
  blood_type: "A+",
  emergency_contact: "07700900123",
  medical_records: [
    {
      record_id: "R2001",
      visit_date: ISODate("2026-01-15T10:30:00Z"),
      diagnosis: "Hypertension",
      doctor: {
        doctor_id: "D001",
        name: "Dr. Sarah Johnson",
        specialization: "Cardiology"
      },
      prescriptions: [
        {
          medication_name: "Lisinopril",
          dosage: "10mg",
          frequency: "Once daily",
          duration_days: 90
        },
        {
          medication_name: "Amlodipine",
          dosage: "5mg",
          frequency: "Once daily",
          duration_days: 90
        }
      ],
      notes: "Patient advised to reduce salt intake and exercise regularly"
    },
    {
      record_id: "R2007",
      visit_date: ISODate("2026-02-20T10:00:00Z"),
      diagnosis: "Tension Headache",
      doctor: {
        doctor_id: "D002",
        name: "Dr. James Wilson",
        specialization: "Neurology"
      },
      prescriptions: [
        {
          medication_name: "Paracetamol",
          dosage: "500mg",
          frequency: "Four times daily",
          duration_days: 14
        },
        {
          medication_name: "Amitriptyline",
          dosage: "10mg",
          frequency: "Once daily at bedtime",
          duration_days: 60
        }
      ],
      notes: "Stress management techniques discussed"
    }
  ]
});

db.patients.insertOne({
  patient_id: "P002",
  person_id: 2,
  first_name: "Emma",
  last_name: "Johnson",
  dob: ISODate("1990-07-22T00:00:00Z"),
  address: {
    street: "45 Park Avenue",
    city: "Manchester",
    postcode: "M1 2AB"
  },
  blood_type: "B+",
  emergency_contact: "07700900456",
  medical_records: [
    {
      record_id: "R2002",
      visit_date: ISODate("2026-01-18T14:00:00Z"),
      diagnosis: "Migraine",
      doctor: {
        doctor_id: "D002",
        name: "Dr. James Wilson",
        specialization: "Neurology"
      },
      prescriptions: [
        {
          medication_name: "Sumatriptan",
          dosage: "50mg",
          frequency: "As needed",
          duration_days: 30
        },
        {
          medication_name: "Propranolol",
          dosage: "40mg",
          frequency: "Twice daily",
          duration_days: 60
        }
      ],
      notes: "MRI scan recommended if symptoms persist"
    }
  ]
});

db.patients.insertOne({
  patient_id: "P003",
  person_id: 3,
  first_name: "Michael",
  last_name: "Williams",
  dob: ISODate("1978-11-30T00:00:00Z"),
  address: {
    street: "78 High Road",
    city: "Birmingham",
    postcode: "B2 4QA"
  },
  blood_type: "O-",
  emergency_contact: "07700900789",
  medical_records: [
    {
      record_id: "R2003",
      visit_date: ISODate("2026-02-05T09:15:00Z"),
      diagnosis: "Knee Osteoarthritis",
      doctor: {
        doctor_id: "D003",
        name: "Dr. Emily Davis",
        specialization: "Orthopedics"
      },
      prescriptions: [
        {
          medication_name: "Ibuprofen",
          dosage: "400mg",
          frequency: "Three times daily",
          duration_days: 30
        },
        {
          medication_name: "Glucosamine",
          dosage: "1500mg",
          frequency: "Once daily",
          duration_days: 180
        }
      ],
      notes: "Physiotherapy referral issued. Follow-up in 6 weeks"
    },
    {
      record_id: "R2008",
      visit_date: ISODate("2026-03-05T11:45:00Z"),
      diagnosis: "Lower Back Pain",
      doctor: {
        doctor_id: "D003",
        name: "Dr. Emily Davis",
        specialization: "Orthopedics"
      },
      prescriptions: [
        {
          medication_name: "Naproxen",
          dosage: "250mg",
          frequency: "Twice daily",
          duration_days: 21
        },
        {
          medication_name: "Muscle Relaxant",
          dosage: "5mg",
          frequency: "Three times daily",
          duration_days: 14
        }
      ],
      notes: "X-ray ordered. Avoid heavy lifting for 2 weeks"
    }
  ]
});

db.patients.insertOne({
  patient_id: "P004",
  person_id: 4,
  first_name: "Sarah",
  last_name: "Brown",
  dob: ISODate("1995-01-10T00:00:00Z"),
  address: {
    street: "12 Queen Street",
    city: "Leeds",
    postcode: "LS1 3AB"
  },
  blood_type: "AB+",
  emergency_contact: "07700900321",
  medical_records: [
    {
      record_id: "R2004",
      visit_date: ISODate("2026-02-10T11:30:00Z"),
      diagnosis: "Type 2 Diabetes",
      doctor: {
        doctor_id: "D004",
        name: "Dr. Robert Martinez",
        specialization: "Cardiology"
      },
      prescriptions: [
        {
          medication_name: "Metformin",
          dosage: "500mg",
          frequency: "Twice daily",
          duration_days: 90
        },
        {
          medication_name: "Glipizide",
          dosage: "5mg",
          frequency: "Once daily",
          duration_days: 90
        }
      ],
      notes: "Dietary consultation scheduled. Blood sugar monitoring required"
    }
  ]
});

db.patients.insertOne({
  patient_id: "P005",
  person_id: 5,
  first_name: "David",
  last_name: "Taylor",
  dob: ISODate("1982-06-18T00:00:00Z"),
  address: {
    street: "56 King Road",
    city: "Liverpool",
    postcode: "L1 8JQ"
  },
  blood_type: "A-",
  emergency_contact: "07700900654",
  medical_records: [
    {
      record_id: "R2005",
      visit_date: ISODate("2026-02-12T14:15:00Z"),
      diagnosis: "Coronary Artery Disease",
      doctor: {
        doctor_id: "D001",
        name: "Dr. Sarah Johnson",
        specialization: "Cardiology"
      },
      prescriptions: [
        {
          medication_name: "Atorvastatin",
          dosage: "20mg",
          frequency: "Once daily",
          duration_days: 180
        },
        {
          medication_name: "Aspirin",
          dosage: "75mg",
          frequency: "Once daily",
          duration_days: 365
        },
        {
          medication_name: "Metoprolol",
          dosage: "50mg",
          frequency: "Twice daily",
          duration_days: 90
        }
      ],
      notes: "Cardiac rehabilitation program recommended"
    }
  ]
});

db.patients.insertOne({
  patient_id: "P006",
  person_id: 6,
  first_name: "Lisa",
  last_name: "Anderson",
  dob: ISODate("1988-09-25T00:00:00Z"),
  address: {
    street: "89 Castle Street",
    city: "Edinburgh",
    postcode: "EH1 2NE"
  },
  blood_type: "B-",
  emergency_contact: "07700900987",
  medical_records: [
    {
      record_id: "R2006",
      visit_date: ISODate("2026-02-15T09:00:00Z"),
      diagnosis: "Asthma",
      doctor: {
        doctor_id: "D005",
        name: "Dr. Jennifer Garcia",
        specialization: "Pediatrics"
      },
      prescriptions: [
        {
          medication_name: "Salbutamol Inhaler",
          dosage: "100mcg",
          frequency: "As needed",
          duration_days: 90
        },
        {
          medication_name: "Beclometasone Inhaler",
          dosage: "200mcg",
          frequency: "Twice daily",
          duration_days: 90
        }
      ],
      notes: "Asthma action plan provided. Review in 3 months"
    }
  ]
});

// -----------------------------------------------------------
// Doctors Collection with Embedded Department Information
// Demonstrates: embedded documents, arrays for appointments
// -----------------------------------------------------------

db.doctors.insertOne({
  doctor_id: "D001",
  person_id: 7,
  first_name: "Sarah",
  last_name: "Johnson",
  dob: ISODate("1975-04-12T00:00:00Z"),
  address: {
    street: "10 Medical Centre",
    city: "London",
    postcode: "W1F 8QT"
  },
  specialization: "Cardiology",
  license_number: "MED12345",
  department: {
    dept_id: "DEPT01",
    dept_name: "Cardiology",
    location: "Building A, Floor 2"
  },
  appointments: [
    {
      appointment_id: 1001,
      patient_id: "P001",
      patient_name: "John Smith",
      appointment_time: ISODate("2026-01-15T10:30:00Z"),
      duration_minutes: 45,
      status: "completed"
    },
    {
      appointment_id: 1004,
      patient_id: "P001",
      patient_name: "John Smith",
      appointment_time: ISODate("2026-02-20T11:00:00Z"),
      duration_minutes: 30,
      status: "scheduled"
    }
  ]
});

db.doctors.insertOne({
  doctor_id: "D002",
  person_id: 8,
  first_name: "James",
  last_name: "Wilson",
  dob: ISODate("1980-08-30T00:00:00Z"),
  address: {
    street: "22 Hospital Lane",
    city: "Manchester",
    postcode: "M13 9WL"
  },
  specialization: "Neurology",
  license_number: "MED23456",
  department: {
    dept_id: "DEPT02",
    dept_name: "Neurology",
    location: "Building B, Floor 1"
  },
  appointments: [
    {
      appointment_id: 1002,
      patient_id: "P002",
      patient_name: "Emma Johnson",
      appointment_time: ISODate("2026-01-18T14:00:00Z"),
      duration_minutes: 30,
      status: "completed"
    },
    {
      appointment_id: 1007,
      patient_id: "P006",
      patient_name: "Lisa Anderson",
      appointment_time: ISODate("2026-03-10T13:45:00Z"),
      duration_minutes: 50,
      status: "scheduled"
    }
  ]
});

db.doctors.insertOne({
  doctor_id: "D003",
  person_id: 9,
  first_name: "Emily",
  last_name: "Davis",
  dob: ISODate("1983-12-05T00:00:00Z"),
  address: {
    street: "33 Health Avenue",
    city: "Birmingham",
    postcode: "B15 2TT"
  },
  specialization: "Orthopedics",
  license_number: "MED34567",
  department: {
    dept_id: "DEPT03",
    dept_name: "Orthopedics",
    location: "Building C, Floor 3"
  },
  appointments: [
    {
      appointment_id: 1003,
      patient_id: "P003",
      patient_name: "Michael Williams",
      appointment_time: ISODate("2026-02-05T09:15:00Z"),
      duration_minutes: 60,
      status: "completed"
    }
  ]
});

db.doctors.insertOne({
  doctor_id: "D004",
  person_id: 10,
  first_name: "Robert",
  last_name: "Martinez",
  dob: ISODate("1972-02-20T00:00:00Z"),
  address: {
    street: "44 Clinic Road",
    city: "Leeds",
    postcode: "LS2 9JT"
  },
  specialization: "Cardiology",
  license_number: "MED45678",
  department: {
    dept_id: "DEPT01",
    dept_name: "Cardiology",
    location: "Building A, Floor 2"
  },
  appointments: [
    {
      appointment_id: 1005,
      patient_id: "P004",
      patient_name: "Sarah Brown",
      appointment_time: ISODate("2026-02-25T15:30:00Z"),
      duration_minutes: 45,
      status: "scheduled"
    }
  ]
});

db.doctors.insertOne({
  doctor_id: "D005",
  person_id: 11,
  first_name: "Jennifer",
  last_name: "Garcia",
  dob: ISODate("1985-06-15T00:00:00Z"),
  address: {
    street: "55 Surgery Street",
    city: "Liverpool",
    postcode: "L3 5PP"
  },
  specialization: "Pediatrics",
  license_number: "MED56789",
  department: {
    dept_id: "DEPT04",
    dept_name: "Pediatrics",
    location: "Building A, Floor 1"
  },
  appointments: [
    {
      appointment_id: 1006,
      patient_id: "P005",
      patient_name: "David Taylor",
      appointment_time: ISODate("2026-03-01T10:00:00Z"),
      duration_minutes: 30,
      status: "scheduled"
    }
  ]
});

// -----------------------------------------------------------
// Appointments Collection (for query flexibility)
// Demonstrates: references, temporal data, status tracking
// -----------------------------------------------------------

db.appointments.insertMany([
  {
    appointment_id: 1001,
    patient_id: "P001",
    patient_name: "John Smith",
    doctor_id: "D001",
    doctor_name: "Dr. Sarah Johnson",
    doctor_specialization: "Cardiology",
    appointment_time: ISODate("2026-01-15T10:30:00Z"),
    duration_minutes: 45,
    status: "completed",
    dept_id: "DEPT01",
    dept_name: "Cardiology"
  },
  {
    appointment_id: 1002,
    patient_id: "P002",
    patient_name: "Emma Johnson",
    doctor_id: "D002",
    doctor_name: "Dr. James Wilson",
    doctor_specialization: "Neurology",
    appointment_time: ISODate("2026-01-18T14:00:00Z"),
    duration_minutes: 30,
    status: "completed",
    dept_id: "DEPT02",
    dept_name: "Neurology"
  },
  {
    appointment_id: 1003,
    patient_id: "P003",
    patient_name: "Michael Williams",
    doctor_id: "D003",
    doctor_name: "Dr. Emily Davis",
    doctor_specialization: "Orthopedics",
    appointment_time: ISODate("2026-02-05T09:15:00Z"),
    duration_minutes: 60,
    status: "completed",
    dept_id: "DEPT03",
    dept_name: "Orthopedics"
  },
  {
    appointment_id: 1004,
    patient_id: "P001",
    patient_name: "John Smith",
    doctor_id: "D001",
    doctor_name: "Dr. Sarah Johnson",
    doctor_specialization: "Cardiology",
    appointment_time: ISODate("2026-02-20T11:00:00Z"),
    duration_minutes: 30,
    status: "scheduled",
    dept_id: "DEPT01",
    dept_name: "Cardiology"
  },
  {
    appointment_id: 1005,
    patient_id: "P004",
    patient_name: "Sarah Brown",
    doctor_id: "D004",
    doctor_name: "Dr. Robert Martinez",
    doctor_specialization: "Cardiology",
    appointment_time: ISODate("2026-02-25T15:30:00Z"),
    duration_minutes: 45,
    status: "scheduled",
    dept_id: "DEPT01",
    dept_name: "Cardiology"
  },
  {
    appointment_id: 1006,
    patient_id: "P005",
    patient_name: "David Taylor",
    doctor_id: "D005",
    doctor_name: "Dr. Jennifer Garcia",
    doctor_specialization: "Pediatrics",
    appointment_time: ISODate("2026-03-01T10:00:00Z"),
    duration_minutes: 30,
    status: "scheduled",
    dept_id: "DEPT04",
    dept_name: "Pediatrics"
  },
  {
    appointment_id: 1007,
    patient_id: "P006",
    patient_name: "Lisa Anderson",
    doctor_id: "D002",
    doctor_name: "Dr. James Wilson",
    doctor_specialization: "Neurology",
    appointment_time: ISODate("2026-03-10T13:45:00Z"),
    duration_minutes: 50,
    status: "scheduled",
    dept_id: "DEPT02",
    dept_name: "Neurology"
  },
  {
    appointment_id: 1008,
    patient_id: "P002",
    patient_name: "Emma Johnson",
    doctor_id: "D001",
    doctor_name: "Dr. Sarah Johnson",
    doctor_specialization: "Cardiology",
    appointment_time: ISODate("2026-03-15T16:00:00Z"),
    duration_minutes: 40,
    status: "scheduled",
    dept_id: "DEPT01",
    dept_name: "Cardiology"
  }
]);

// -----------------------------------------------------------
// Departments Collection
// Demonstrates: references to doctors, embedded location data
// -----------------------------------------------------------

db.departments.insertMany([
  {
    dept_id: "DEPT01",
    dept_name: "Cardiology",
    location: "Building A, Floor 2",
    head_doctor_id: "D001",
    head_doctor_name: "Dr. Sarah Johnson",
    doctors: ["D001", "D004"]
  },
  {
    dept_id: "DEPT02",
    dept_name: "Neurology",
    location: "Building B, Floor 1",
    head_doctor_id: "D002",
    head_doctor_name: "Dr. James Wilson",
    doctors: ["D002"]
  },
  {
    dept_id: "DEPT03",
    dept_name: "Orthopedics",
    location: "Building C, Floor 3",
    head_doctor_id: "D003",
    head_doctor_name: "Dr. Emily Davis",
    doctors: ["D003"]
  },
  {
    dept_id: "DEPT04",
    dept_name: "Pediatrics",
    location: "Building A, Floor 1",
    head_doctor_id: "D005",
    head_doctor_name: "Dr. Jennifer Garcia",
    doctors: ["D005"]
  }
]);

// ============================================================
// PART 3: CREATE INDEXES
// ============================================================

db.patients.createIndex({ patient_id: 1 }, { unique: true });
db.patients.createIndex({ "medical_records.visit_date": 1 });
db.patients.createIndex({ blood_type: 1 });

db.doctors.createIndex({ doctor_id: 1 }, { unique: true });
db.doctors.createIndex({ specialization: 1 });

db.appointments.createIndex({ appointment_id: 1 }, { unique: true });
db.appointments.createIndex({ patient_id: 1 });
db.appointments.createIndex({ doctor_id: 1 });
db.appointments.createIndex({ appointment_time: 1 });
db.appointments.createIndex({ status: 1 });

db.departments.createIndex({ dept_id: 1 }, { unique: true });

// ============================================================
// PART 4: TASK 6 - MONGODB EQUIVALENT QUERIES
// ============================================================

// -----------------------------------------------------------
// Query 6a: Equivalent to Oracle Query 5a
// Description: Retrieve all patients with appointment details
// and doctor information using $lookup for joins (left outer
// join equivalent). Filter for 2026 appointments.
// -----------------------------------------------------------

db.appointments.aggregate([
  {
    $lookup: {
      from: "patients",
      localField: "patient_id",
      foreignField: "patient_id",
      as: "patient_info"
    }
  },
  {
    $unwind: {
      path: "$patient_info",
      preserveNullAndEmptyArrays: true
    }
  },
  {
    $lookup: {
      from: "doctors",
      localField: "doctor_id",
      foreignField: "doctor_id",
      as: "doctor_info"
    }
  },
  {
    $unwind: {
      path: "$doctor_info",
      preserveNullAndEmptyArrays: true
    }
  },
  {
    $match: {
      appointment_time: {
        $gte: ISODate("2026-01-01T00:00:00Z"),
        $lt: ISODate("2027-01-01T00:00:00Z")
      }
    }
  },
  {
    $project: {
      patient_name: "$patient_name",
      patient_id: 1,
      appointment_time: 1,
      doctor_name: "$doctor_name",
      doctor_specialization: 1,
      status: 1
    }
  },
  { $sort: { appointment_time: 1 } }
]);

// -----------------------------------------------------------
// Query 6b: Equivalent to Oracle Query 5b
// Description: Find doctors with completed appointments OR
// Cardiology specialization, excluding those in both categories.
// Uses $facet for parallel processing and set operations.
// -----------------------------------------------------------

// First approach: Using multiple queries with client-side logic
var doctorsWithCompleted = db.appointments.distinct("doctor_id", { status: "completed" });
var cardiologyDoctors = db.doctors.distinct("doctor_id", { specialization: "Cardiology" });

// Doctors with completed appointments
db.doctors.find({
  doctor_id: { $in: doctorsWithCompleted }
}).toArray();

// Cardiology doctors
db.doctors.find({
  specialization: "Cardiology"
}).toArray();

// Alternative: Aggregation with $facet
db.doctors.aggregate([
  {
    $lookup: {
      from: "appointments",
      let: { doc_id: "$doctor_id" },
      pipeline: [
        {
          $match: {
            $expr: {
              $and: [
                { $eq: ["$doctor_id", "$$doc_id"] },
                { $eq: ["$status", "completed"] }
              ]
            }
          }
        }
      ],
      as: "completed_appointments"
    }
  },
  {
    $project: {
      doctor_id: 1,
      doctor_name: { $concat: ["Dr. ", "$first_name", " ", "$last_name"] },
      specialization: 1,
      has_completed: {
        $cond: {
          if: { $gt: [{ $size: "$completed_appointments" }, 0] },
          then: true,
          else: false
        }
      },
      is_cardiology: {
        $cond: {
          if: { $eq: ["$specialization", "Cardiology"] },
          then: true,
          else: false
        }
      }
    }
  },
  {
    $match: {
      $or: [
        { has_completed: true, is_cardiology: false },
        { has_completed: false, is_cardiology: true }
      ]
    }
  }
]);

// -----------------------------------------------------------
// Query 6c: Equivalent to Oracle Query 5c
// Description: Retrieve medical records from 2026 with their
// prescriptions, unwinding nested arrays to display each
// prescription separately (nested table equivalent).
// -----------------------------------------------------------

db.patients.aggregate([
  { $unwind: "$medical_records" },
  {
    $unwind: "$medical_records.prescriptions"
  },
  {
    $match: {
      "medical_records.visit_date": {
        $gte: ISODate("2026-01-01T00:00:00Z")
      }
    }
  },
  {
    $project: {
      _id: 0,
      patient_name: { $concat: ["$first_name", " ", "$last_name"] },
      patient_id: 1,
      record_id: "$medical_records.record_id",
      visit_date: "$medical_records.visit_date",
      diagnosis: "$medical_records.diagnosis",
      doctor_name: "$medical_records.doctor.name",
      medication_name: "$medical_records.prescriptions.medication_name",
      dosage: "$medical_records.prescriptions.dosage",
      frequency: "$medical_records.prescriptions.frequency",
      duration_days: "$medical_records.prescriptions.duration_days"
    }
  },
  { $sort: { visit_date: 1, medication_name: 1 } }
]);

// -----------------------------------------------------------
// Query 6d: Equivalent to Oracle Query 5d
// Description: Retrieve appointments with duration analysis,
// using date arithmetic to calculate days elapsed since
// appointment (temporal features equivalent).
// -----------------------------------------------------------

db.appointments.aggregate([
  {
    $match: {
      appointment_time: { $gte: ISODate("2026-01-01T00:00:00Z") },
      duration_minutes: { $gt: 30 }
    }
  },
  {
    $project: {
      _id: 0,
      appointment_id: 1,
      patient_name: 1,
      doctor_name: 1,
      appointment_time: 1,
      duration_minutes: 1,
      duration_hours: { $floor: { $divide: ["$duration_minutes", 60] } },
      days_since_appointment: {
        $floor: {
          $divide: [
            { $subtract: [new Date(), "$appointment_time"] },
            1000 * 60 * 60 * 24
          ]
        }
      },
      status: 1
    }
  },
  { $sort: { appointment_time: 1 } }
]);

// -----------------------------------------------------------
// Query 6e: Equivalent to Oracle Query 5e
// Description: Perform OLAP-style analytics on appointments
// using aggregation pipeline with $group to provide subtotals
// by specialization and month (ROLLUP equivalent).
// -----------------------------------------------------------

db.appointments.aggregate([
  {
    $match: {
      appointment_time: {
        $gte: ISODate("2026-01-01T00:00:00Z"),
        $lt: ISODate("2027-01-01T00:00:00Z")
      }
    }
  },
  {
    $group: {
      _id: {
        specialization: "$doctor_specialization",
        month: { $month: "$appointment_time" }
      },
      total_appointments: { $sum: 1 },
      unique_patients: { $addToSet: "$patient_id" },
      unique_doctors: { $addToSet: "$doctor_id" }
    }
  },
  {
    $project: {
      _id: 0,
      specialization: "$_id.specialization",
      month: "$_id.month",
      total_appointments: 1,
      unique_patient_count: { $size: "$unique_patients" },
      unique_doctor_count: { $size: "$unique_doctors" }
    }
  },
  { $sort: { specialization: 1, month: 1 } }
]);

// ============================================================
// PART 5: VERIFICATION QUERIES
// ============================================================

// Verify patients count
db.patients.countDocuments();

// Verify doctors count
db.doctors.countDocuments();

// Verify appointments count
db.appointments.countDocuments();

// Verify departments count
db.departments.countDocuments();

// Sample patient query
db.patients.findOne({ patient_id: "P001" });

// Sample doctor query
db.doctors.findOne({ doctor_id: "D001" });

// Sample appointments query
db.appointments.find({ status: "scheduled" }).sort({ appointment_time: 1 });

print("Healthcare Management System MongoDB database created successfully!");
print("Collections created: patients, doctors, appointments, departments");
print("Total patients: " + db.patients.countDocuments());
print("Total doctors: " + db.doctors.countDocuments());
print("Total appointments: " + db.appointments.countDocuments());
print("Total departments: " + db.departments.countDocuments());
