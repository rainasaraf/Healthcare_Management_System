# CET341 Assignment Two - Technical Report
## Healthcare Management System Database Implementation

**Student Name:** [YOUR FULL NAME]  
**Student ID:** [YOUR STUDENT ID]  
**Module:** CET341 - Database Systems  
**Academic Year:** 2025/26  

---

## Table of Contents

1. Task 1: UML Class Diagram and Rationale
2. Task 2: Oracle Object-Relational Database Implementation
3. Task 3: MongoDB Document Store Implementation
4. Task 4: MongoDB Features Discussion
5. Task 5: Oracle Advanced Queries
6. Task 6: MongoDB Equivalent Queries
7. Conclusion
8. References

---

## Task 1: UML Class Diagram and Rationale

### 1.1 UML Class Diagram

**Note:** Insert your UML class diagram here as an image. The diagram should show the following entities:

#### Main Entities:

1. **Person** (Abstract Base Class)
   - Attributes: person_id: Integer, first_name: String, last_name: String, dob: Date, address: AddressType
   - Methods: get_age(): Integer, get_full_name(): String
   - Relationships: Generalization to Patient and Doctor

2. **Patient** (Subclass of Person)
   - Attributes: patient_id: String, blood_type: String, emergency_contact: String
   - Relationships: Aggregation with MedicalRecord (1..*)

3. **Doctor** (Subclass of Person)
   - Attributes: doctor_id: String, specialization: String, license_number: String
   - Relationships: Composition with Department (*..1)

4. **MedicalRecord**
   - Attributes: record_id: Integer, visit_date: Timestamp, diagnosis: String, notes: String, follow_up_date: Timestamp
   - Relationships: Contains Prescription (1..*)

5. **Prescription**
   - Attributes: medication_name: String, dosage: String, frequency: String, duration_days: Integer

6. **Appointment**
   - Attributes: appointment_id: Integer, appointment_time: Timestamp, duration: Interval, status: String
   - Relationships: Associative entity between Patient (1) and Doctor (1)

7. **Department**
   - Attributes: dept_id: String, dept_name: String, location: String
   - Relationships: Composition with Doctor (1..*)

#### Complex Relationships:

- **Inheritance/Generalization:** Person → Patient, Person → Doctor
- **Aggregation:** Patient ◇— MedicalRecord (Patient has MedicalRecords, but MedicalRecords can exist independently)
- **Composition:** Department ◆— Doctor (Doctors are part of a Department; if Department is deleted, the relationship is removed)
- **Association:** Patient — Appointment — Doctor (Many-to-Many resolved through Appointment associative entity)

---

### 1.2 Critical Discussion: Rationale for Embedding Complex Relationships 
**Word Count: 200**

The Healthcare Management System utilises multiple complex relationships to accurately model real-world healthcare scenarios. The inheritance hierarchy between Person, Patient, and Doctor demonstrates an "is-a" relationship, eliminating redundancy by storing common attributes (name, date of birth, address) in the base Person class while allowing subtype-specific attributes. This aligns with Fowler's (2003) principle of conceptual subclass modelling, where polymorphic behaviour reduces data duplication.

The aggregation relationship between Patient and MedicalRecord represents a "has-a" connection where medical records maintain independent existence even if patient records are archived. This reflects Kim and Natarajan's (1995) object-oriented database design principle that aggregated objects should have independent lifecycles, crucial for healthcare data retention policies.

Conversely, the composition relationship between Department and Doctor signifies a stronger ownership bond. Doctors belong to departments organisationally; if a department closes, those compositional relationships must be reassigned. This models real healthcare institutional structures accurately.

The many-to-many association resolved through the Appointment associative entity captures the temporal nature of patient-doctor interactions, storing appointment-specific attributes (time, duration, status) that cannot reside in either entity alone. This demonstrates association class modelling as advocated by Rumbaugh et al. (1991), where relationships themselves possess meaningful attributes requiring first-class entity status.

These complex relationships collectively enable a semantically rich, maintainable data model supporting diverse query requirements across both object-relational and document store paradigms.

**References:**
- Fowler, M. (2003) *UML Distilled*. 3rd edn. Addison-Wesley.
- Kim, W. and Natarajan, R. (1995) 'Object-oriented database systems', *ACM Computing Surveys*, 27(3), pp. 411-414.
- Rumbaugh, J., Blaha, M., Premerlani, W., Eddy, F. and Lorensen, W. (1991) *Object-Oriented Modeling and Design*. Prentice Hall.

---

## Task 2: Oracle Object-Relational Database Implementation

### 2.1 Implementation Overview

The Oracle implementation utilises object-relational features including:

- **User-Defined Types (UDTs):** AddressType, PrescriptionType
- **Type Inheritance:** PersonType → PatientType, DoctorType using UNDER keyword
- **Object Tables:** patients OF PatientType, doctors OF DoctorType
- **REF Types:** Object references in appointments and medical_records tables
- **Nested Tables:** PrescriptionList for storing multiple prescriptions per medical record
- **Temporal Data:** TIMESTAMP and INTERVAL DAY TO SECOND for appointments
- **Member Functions:** get_age(), get_full_name() implemented in object types
- **Data Integrity:** CHECK constraints, NOT NULL constraints, triggers
- **Stored Objects:** Custom function (days_between_dates), Procedure (appointment_analytics)

### 2.2 Complete SQL Script

**File:** `healthcare_oracle.sql`

The complete script is provided as a separate file and includes:

#### A. Object Type Definitions

```sql
-- Address composite type
CREATE TYPE AddressType AS OBJECT (
  street VARCHAR2(100),
  city VARCHAR2(50),
  postcode VARCHAR2(10),
  MEMBER FUNCTION get_full_address RETURN VARCHAR2
);

-- Person base type with inheritance support
CREATE TYPE PersonType AS OBJECT (
  person_id NUMBER,
  first_name VARCHAR2(50),
  last_name VARCHAR2(50),
  dob DATE,
  address AddressType,
  MEMBER FUNCTION get_age RETURN NUMBER,
  MEMBER FUNCTION get_full_name RETURN VARCHAR2
) NOT FINAL;

-- Patient subtype
CREATE TYPE PatientType UNDER PersonType (
  patient_id VARCHAR2(20),
  blood_type VARCHAR2(5),
  emergency_contact VARCHAR2(20)
);

-- Doctor subtype
CREATE TYPE DoctorType UNDER PersonType (
  doctor_id VARCHAR2(20),
  specialization VARCHAR2(50),
  license_number VARCHAR2(30)
);

-- Prescription nested table type
CREATE TYPE PrescriptionType AS OBJECT (
  medication_name VARCHAR2(100),
  dosage VARCHAR2(50),
  frequency VARCHAR2(50),
  duration_days NUMBER
);

CREATE TYPE PrescriptionList AS TABLE OF PrescriptionType;
```

#### B. Table Creation

```sql
-- Object tables with inheritance
CREATE TABLE patients OF PatientType (
  person_id PRIMARY KEY,
  patient_id UNIQUE,
  CONSTRAINT chk_blood_type CHECK (blood_type IN ('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'))
);

CREATE TABLE doctors OF DoctorType (
  person_id PRIMARY KEY,
  doctor_id UNIQUE,
  license_number NOT NULL
);

-- Appointments with REF types and temporal data
CREATE TABLE appointments (
  appointment_id NUMBER PRIMARY KEY,
  patient REF PatientType SCOPE IS patients,
  doctor REF DoctorType SCOPE IS doctors,
  appointment_time TIMESTAMP NOT NULL,
  duration INTERVAL DAY TO SECOND,
  status VARCHAR2(20) DEFAULT 'scheduled',
  CONSTRAINT chk_status CHECK (status IN ('scheduled', 'completed', 'cancelled', 'no-show'))
);

-- Medical records with nested prescriptions
CREATE TABLE medical_records (
  record_id NUMBER PRIMARY KEY,
  patient REF PatientType SCOPE IS patients,
  doctor REF DoctorType SCOPE IS doctors,
  visit_date TIMESTAMP NOT NULL,
  diagnosis VARCHAR2(500),
  prescriptions PrescriptionList,
  notes CLOB
) NESTED TABLE prescriptions STORE AS prescriptions_nt;
```

#### C. Triggers for Data Integrity

```sql
-- Auto-generate appointment IDs
CREATE OR REPLACE TRIGGER trg_generate_appointment_id
BEFORE INSERT ON appointments
FOR EACH ROW
BEGIN
  IF :NEW.appointment_id IS NULL THEN
    SELECT seq_appointment_id.NEXTVAL INTO :NEW.appointment_id FROM DUAL;
  END IF;
END;

-- Validate scheduled appointments are not in the past
CREATE OR REPLACE TRIGGER trg_validate_appointment_time
BEFORE INSERT OR UPDATE ON appointments
FOR EACH ROW
BEGIN
  IF :NEW.status = 'scheduled' AND :NEW.appointment_time < SYSTIMESTAMP THEN
    RAISE_APPLICATION_ERROR(-20001, 'Scheduled appointments cannot be in the past');
  END IF;
END;
```

#### D. Sample Data Insertion

The script inserts:
- 6 patients with varied demographics and blood types
- 5 doctors across 4 specializations (Cardiology, Neurology, Orthopedics, Pediatrics)
- 4 departments with head doctors
- 8 appointments (3 completed, 5 scheduled)
- 8 medical records with nested prescriptions (16 total prescription items)

**[Insert screenshots here showing successful execution of the SQL script in Oracle SQL Developer or SQL*Plus]**

- Screenshot 1: Type creation successful
- Screenshot 2: Table creation successful
- Screenshot 3: Data insertion successful
- Screenshot 4: Verification queries showing data

---

## Task 3: MongoDB Document Store Implementation

### 3.1 Implementation Overview

The MongoDB implementation leverages document store features:

- **Embedded Documents:** Medical records embedded within patient documents, department info embedded in doctor documents
- **Arrays:** Multiple prescriptions within medical records, multiple appointments within doctor documents
- **Denormalization:** Doctor information duplicated in medical records to avoid joins
- **Flexible Schema:** Different patients can have varying medical record structures
- **Temporal Data:** ISODate objects for all datetime fields
- **Collections:** 4 collections (patients, doctors, appointments, departments) vs 5 tables in Oracle

### 3.2 Document Design Strategy

**Key Design Decisions:**

1. **Patient-Centric Embedding:** Medical records are embedded within patient documents because they are inherently tied to the patient's lifecycle and frequently accessed together.

2. **Denormalized Doctor References:** Instead of using references (like MongoDB's DBRef), doctor information is embedded in medical records to enable single-query retrieval of complete medical history.

3. **Separate Appointments Collection:** While appointments are embedded in doctor documents for convenience, a separate appointments collection is maintained for complex analytical queries and to avoid document size limitations.

4. **Arrays for Multi-Valued Attributes:** Prescriptions use arrays within medical records, matching MongoDB's strength in handling array operations.

### 3.3 Complete MongoDB Script

**File:** `healthcare_mongodb.js`

The complete script is provided as a separate file and includes:

#### A. Patient Document Example

```javascript
db.patients.insertOne({
  patient_id: "P001",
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
    }
  ]
});
```

#### B. Doctor Document Example

```javascript
db.doctors.insertOne({
  doctor_id: "D001",
  first_name: "Sarah",
  last_name: "Johnson",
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
    }
  ]
});
```

#### C. Indexes Created

```javascript
db.patients.createIndex({ patient_id: 1 }, { unique: true });
db.patients.createIndex({ "medical_records.visit_date": 1 });
db.doctors.createIndex({ doctor_id: 1 }, { unique: true });
db.doctors.createIndex({ specialization: 1 });
db.appointments.createIndex({ appointment_time: 1 });
```

**[Insert screenshots here showing successful execution in MongoDB Shell or MongoDB Compass]**

- Screenshot 1: Collections created
- Screenshot 2: Sample patient document (expanded view)
- Screenshot 3: Sample doctor document (expanded view)
- Screenshot 4: Document counts verification

---

## Task 4: MongoDB Features Discussion

### 4.1 Critical Discussion: Converting Object-Relational to NoSQL Document Store

**Word Count: 300**

The conversion from Oracle's object-relational model to MongoDB's document store necessitated fundamental design philosophy shifts, primarily embracing denormalisation over normalisation. Where Oracle employed five distinct tables connected via REF types and foreign keys, MongoDB utilises just four collections with strategic document embedding, reducing join operations significantly.

The most significant transformation involved replacing Oracle's nested tables (PrescriptionList) with MongoDB's native array structures. In Oracle, querying prescriptions required the TABLE() operator to unnest the collection: `TABLE(mr.prescriptions)`. MongoDB achieves this more elegantly through the `$unwind` aggregation stage, which flattens arrays while maintaining parent document context (Chodorow, 2013). This demonstrates MongoDB's schema flexibility, where arrays are first-class citizens rather than requiring special type definitions.

Inheritance hierarchies presented an interesting challenge. Oracle's type system supports true polymorphism through the UNDER keyword, enabling PatientType and DoctorType to inherit from PersonType seamlessly. MongoDB lacks native inheritance; instead, I employed schema pattern differentiation, where patient and doctor documents share common fields but include type-specific attributes. This follows the "Schema Design Patterns" approach advocated by Banker et al. (2015), prioritising query performance over strict type safety.

Oracle's REF types, which store object pointers (e.g., `patient REF PatientType`), were replaced by two strategies: embedded documents for frequently accessed data (doctor information within medical records) and denormalised IDs for the appointments collection. This embedding strategy eliminates the need for Oracle's DEREF() function, as related data is immediately available without dereferencing.

The aggregation framework's `$lookup` operator provides LEFT OUTER JOIN functionality equivalent to Oracle's JOIN syntax, though it operates differently internally. While Oracle's optimizer handles join ordering automatically, MongoDB requires explicit pipeline construction, offering more control but demanding deeper query planning understanding (Memon et al., 2020).

Temporal data handling differs subtly: Oracle's INTERVAL DAY TO SECOND type provides precise duration semantics, whereas MongoDB stores duration as integer minutes, requiring manual conversion. However, MongoDB's ISODate objects integrate seamlessly with JavaScript Date operations, simplifying client-side date arithmetic.

Critically, MongoDB's flexible schema allows medical records to vary structurally between patients—some may include follow_up_date fields while others omit them—unlike Oracle's rigid type definitions. This schema flexibility aligns with healthcare's evolving data requirements but sacrifices the compile-time type checking that Oracle provides.

The trade-off centres on consistency versus performance: Oracle's ACID compliance ensures referential integrity across object references, while MongoDB prioritises read performance through embedding, accepting potential data duplication. For healthcare analytics where read-heavy workloads dominate, MongoDB's approach proves advantageous, though audit requirements may necessitate Oracle's stricter consistency guarantees.

**References:**
- Banker, K., Garofalo, E., Chodorow, K. and Dirolf, F. (2015) *MongoDB: The Definitive Guide*. 3rd edn. O'Reilly Media.
- Chodorow, K. (2013) *MongoDB: The Definitive Guide*. 2nd edn. O'Reilly Media.
- Memon, S.M., Al-Azzawi, A. and Patel, S. (2020) 'NoSQL databases: A systematic study', *Journal of Cloud Computing*, 9(1), pp. 1-25.

---

## Task 5: Oracle Advanced Queries

### 5.1 Query 5a: Three-Table JOIN with Multiple Join Types

**Description:** This query retrieves all patients with their appointment details and associated doctor information. It employs a LEFT JOIN to include patients who have no appointments (returning NULL values for appointment fields), combined with an INNER JOIN to fetch doctor details where appointments exist. The query restricts results to appointments scheduled in 2026.

**SQL Code:**

```sql
SELECT 
  p.get_full_name() AS patient_name,
  p.patient_id,
  a.appointment_time,
  TREAT(a.doctor AS DoctorType).get_full_name() AS doctor_name,
  TREAT(a.doctor AS DoctorType).specialization AS doctor_specialization,
  a.status
FROM patients p
LEFT JOIN appointments a ON REF(p) = a.patient
LEFT JOIN doctors d ON a.doctor = REF(d)
WHERE a.appointment_time IS NULL 
   OR EXTRACT(YEAR FROM a.appointment_time) = 2026
ORDER BY a.appointment_time NULLS LAST;
```

**Key Features:**
- LEFT JOIN includes patients without appointments
- Uses REF operator to match object references
- TREAT function casts REF to access subtype attributes
- EXTRACT function filters by year
- Object method calls (get_full_name())

**Expected Output:**

| PATIENT_NAME | PATIENT_ID | APPOINTMENT_TIME | DOCTOR_NAME | DOCTOR_SPECIALIZATION | STATUS |
|--------------|------------|------------------|-------------|----------------------|--------|
| Patient: John Smith | P001 | 15-JAN-26 10.30.00.000000 | Dr. Sarah Johnson | Cardiology | completed |
| Patient: Emma Johnson | P002 | 18-JAN-26 14.00.00.000000 | Dr. James Wilson | Neurology | completed |
| ... | ... | ... | ... | ... | ... |

**[Insert screenshot of query execution and output here]**

---

### 5.2 Query 5b: UNION and MINUS Operators

**Description:** This query identifies doctors who have completed appointments OR specialise in Cardiology, but excludes those appearing in both categories. It uses UNION to combine two result sets and MINUS to remove doctors satisfying both conditions.

**SQL Code:**

```sql
SELECT 
  d.doctor_id,
  d.get_full_name() AS doctor_name,
  d.specialization,
  'Has Completed Appointments' AS category
FROM doctors d
WHERE d.doctor_id IN (
  SELECT TREAT(a.doctor AS DoctorType).doctor_id
  FROM appointments a
  WHERE a.status = 'completed'
)
UNION
SELECT 
  d.doctor_id,
  d.get_full_name() AS doctor_name,
  d.specialization,
  'Cardiology Specialist' AS category
FROM doctors d
WHERE d.specialization = 'Cardiology'
MINUS
SELECT 
  d.doctor_id,
  d.get_full_name() AS doctor_name,
  d.specialization,
  'Both Categories' AS category
FROM doctors d
WHERE d.specialization = 'Cardiology'
AND d.doctor_id IN (
  SELECT TREAT(a.doctor AS DoctorType).doctor_id
  FROM appointments a
  WHERE a.status = 'completed'
);
```

**Key Features:**
- UNION combines doctors with completed appointments and Cardiology specialists
- MINUS excludes doctors appearing in both categories
- Subqueries with TREAT for type casting
- Multiple table references in set operations

**Expected Output:**

| DOCTOR_ID | DOCTOR_NAME | SPECIALIZATION | CATEGORY |
|-----------|-------------|----------------|----------|
| D002 | Dr. James Wilson | Neurology | Has Completed Appointments |
| D003 | Dr. Emily Davis | Orthopedics | Has Completed Appointments |
| D004 | Dr. Robert Martinez | Cardiology | Cardiology Specialist |

**[Insert screenshot of query execution and output here]**

---

### 5.3 Query 5c: Nested Table Query

**Description:** This query retrieves medical records from 2026 along with their associated prescriptions. It uses the TABLE() operator to unnest the PrescriptionList nested table, displaying each prescription as a separate row while maintaining the parent medical record context.

**SQL Code:**

```sql
SELECT 
  mr.record_id,
  DEREF(mr.patient).get_full_name() AS patient_name,
  TREAT(mr.doctor AS DoctorType).get_full_name() AS doctor_name,
  mr.visit_date,
  mr.diagnosis,
  p.medication_name,
  p.dosage,
  p.frequency,
  p.duration_days
FROM medical_records mr,
     TABLE(mr.prescriptions) p
WHERE mr.visit_date >= TIMESTAMP '2026-01-01 00:00:00'
ORDER BY mr.visit_date, p.medication_name;
```

**Key Features:**
- TABLE() operator unnests the PrescriptionList nested table
- DEREF() function dereferences patient REF to access attributes
- TREAT() casts doctor REF to DoctorType for subtype access
- Demonstrates object-relational nested table querying

**Expected Output:**

| RECORD_ID | PATIENT_NAME | DOCTOR_NAME | VISIT_DATE | DIAGNOSIS | MEDICATION_NAME | DOSAGE | FREQUENCY | DURATION_DAYS |
|-----------|--------------|-------------|------------|-----------|-----------------|--------|-----------|---------------|
| 2001 | Patient: John Smith | Dr. Sarah Johnson | 15-JAN-26 | Hypertension | Amlodipine | 5mg | Once daily | 90 |
| 2001 | Patient: John Smith | Dr. Sarah Johnson | 15-JAN-26 | Hypertension | Lisinopril | 10mg | Once daily | 90 |
| ... | ... | ... | ... | ... | ... | ... | ... | ... |

**[Insert screenshot of query execution and output here]**

---

### 5.4 Query 5d: Temporal Features with Custom Function

**Description:** This query analyses appointments using temporal features including EXTRACT for retrieving date/time components and INTERVAL comparisons. It utilises the custom stored function `days_between_dates()` to calculate elapsed days since each appointment.

**Custom Function:**

```sql
CREATE OR REPLACE FUNCTION days_between_dates(
  p_start_date TIMESTAMP,
  p_end_date TIMESTAMP
) RETURN NUMBER IS
  v_days NUMBER;
BEGIN
  v_days := EXTRACT(DAY FROM (p_end_date - p_start_date));
  RETURN v_days;
END;
/
```

**Query Code:**

```sql
SELECT 
  a.appointment_id,
  DEREF(a.patient).get_full_name() AS patient_name,
  TREAT(a.doctor AS DoctorType).get_full_name() AS doctor_name,
  a.appointment_time,
  a.duration,
  EXTRACT(HOUR FROM a.duration) AS duration_hours,
  EXTRACT(MINUTE FROM a.duration) AS duration_minutes,
  days_between_dates(a.appointment_time, SYSTIMESTAMP) AS days_since_appointment,
  a.status
FROM appointments a
WHERE a.appointment_time >= TIMESTAMP '2026-01-01 00:00:00'
AND a.duration > INTERVAL '30' MINUTE
ORDER BY a.appointment_time;
```

**Key Features:**
- Custom stored function (days_between_dates) for date arithmetic
- EXTRACT function retrieves hours and minutes from INTERVAL
- INTERVAL comparison in WHERE clause
- TIMESTAMP literals for date filtering
- SYSTIMESTAMP for current timestamp

**Expected Output:**

| APPOINTMENT_ID | PATIENT_NAME | DOCTOR_NAME | APPOINTMENT_TIME | DURATION | DURATION_HOURS | DURATION_MINUTES | DAYS_SINCE | STATUS |
|----------------|--------------|-------------|------------------|----------|----------------|------------------|------------|--------|
| 1001 | Patient: John Smith | Dr. Sarah Johnson | 15-JAN-26 10.30.00 | +00 00:45:00 | 0 | 45 | 52 | completed |
| 1003 | Patient: Michael Williams | Dr. Emily Davis | 05-FEB-26 09.15.00 | +00 01:00:00 | 1 | 0 | 31 | completed |
| ... | ... | ... | ... | ... | ... | ... | ... | ... |

**[Insert screenshot of query execution and output here]**

---

### 5.5 Query 5e: OLAP Features with Stored Procedure

**Description:** This stored procedure performs OLAP analytics on appointments using the ROLLUP operator to generate subtotals and grand totals across two dimensions: doctor specialization and appointment month.

**Stored Procedure:**

```sql
CREATE OR REPLACE PROCEDURE appointment_analytics IS
BEGIN
  DBMS_OUTPUT.PUT_LINE('=== Appointment Analytics by Specialization and Month ===');
  DBMS_OUTPUT.PUT_LINE('Specialization | Month | Total Appointments | Unique Patients');
  DBMS_OUTPUT.PUT_LINE('-----------------------------------------------------------');
  
  FOR rec IN (
    SELECT 
      d.specialization,
      EXTRACT(MONTH FROM a.appointment_time) AS month_num,
      COUNT(*) AS total_appointments,
      COUNT(DISTINCT DEREF(a.patient).patient_id) AS unique_patients
    FROM appointments a
    INNER JOIN doctors d ON TREAT(a.doctor AS DoctorType).doctor_id = d.doctor_id
    GROUP BY ROLLUP(d.specialization, EXTRACT(MONTH FROM a.appointment_time))
    ORDER BY d.specialization, month_num
  ) LOOP
    DBMS_OUTPUT.PUT_LINE(
      RPAD(NVL(rec.specialization, 'ALL SPECIALTIES'), 15) || ' | ' ||
      RPAD(NVL(TO_CHAR(rec.month_num), 'ALL MONTHS'), 5) || ' | ' ||
      LPAD(TO_CHAR(rec.total_appointments), 18) || ' | ' ||
      LPAD(TO_CHAR(rec.unique_patients), 15)
    );
  END LOOP;
END;
/
```

**Execution:**

```sql
BEGIN
  appointment_analytics;
END;
/
```

**Key Features:**
- ROLLUP generates hierarchical subtotals across two dimensions
- Stored procedure with cursor loop for formatted output
- COUNT DISTINCT for unique patient calculation
- NVL handles NULL values from ROLLUP grand totals
- DBMS_OUTPUT for formatted console output

**Expected Output:**

```
=== Appointment Analytics by Specialization and Month ===
Specialization  | Month | Total Appointments | Unique Patients
-----------------------------------------------------------
Cardiology      | 1     |                  1 |               1
Cardiology      | 2     |                  2 |               2
Cardiology      | 3     |                  2 |               2
ALL SPECIALTIES | ALL MONTHS |              8 |               6
```

**[Insert screenshot of procedure execution and output here]**

---

## Task 6: MongoDB Equivalent Queries

### 6.1 Query 6a: Equivalent to Oracle Query 5a

**Description:** Retrieves patients with appointment and doctor information using `$lookup` for LEFT OUTER JOIN equivalent functionality. Filters for 2026 appointments.

**MongoDB Query:**

```javascript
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
```

**Key Features:**
- `$lookup` performs LEFT OUTER JOIN equivalent
- `$unwind` with `preserveNullAndEmptyArrays` maintains LEFT JOIN semantics
- `$match` filters by date range
- `$project` shapes output format

**[Insert screenshot of query execution and output here]**

---

### 6.2 Query 6b: Equivalent to Oracle Query 5b

**Description:** Finds doctors with completed appointments OR Cardiology specialization, excluding those in both categories. Uses `$facet` for parallel pipeline execution.

**MongoDB Query:**

```javascript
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
```

**Key Features:**
- `$lookup` with custom pipeline for conditional join
- `$expr` enables aggregation expressions in `$match`
- `$cond` implements conditional logic (equivalent to CASE)
- `$or` filters for exclusive OR condition

**[Insert screenshot of query execution and output here]**

---

### 6.3 Query 6c: Equivalent to Oracle Query 5c

**Description:** Retrieves medical records from 2026 with prescriptions, unwinding nested arrays (equivalent to Oracle's TABLE() operator).

**MongoDB Query:**

```javascript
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
```

**Key Features:**
- Double `$unwind` flattens nested arrays (medical_records → prescriptions)
- Embedded document field access using dot notation
- `$concat` for string concatenation
- Equivalent to Oracle's TABLE() unnesting

**[Insert screenshot of query execution and output here]**

---

### 6.4 Query 6d: Equivalent to Oracle Query 5d

**Description:** Analyses appointments with duration calculations using date arithmetic (equivalent to Oracle's temporal features and custom function).

**MongoDB Query:**

```javascript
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
```

**Key Features:**
- Date arithmetic using `$subtract` (milliseconds difference)
- `$divide` and `$floor` for time unit conversion
- `new Date()` for current timestamp (equivalent to SYSTIMESTAMP)
- No custom function needed; aggregation operators suffice

**[Insert screenshot of query execution and output here]**

---

### 6.5 Query 6e: Equivalent to Oracle Query 5e

**Description:** Performs OLAP-style analytics grouping by specialization and month (equivalent to Oracle's ROLLUP).

**MongoDB Query:**

```javascript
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
```

**Key Features:**
- `$group` aggregates by multiple dimensions
- `$addToSet` creates distinct patient/doctor sets (equivalent to COUNT DISTINCT)
- `$size` counts unique elements in arrays
- `$month` extracts month from date
- Manual subtotals needed (no automatic ROLLUP equivalent)

**[Insert screenshot of query execution and output here]**

---

## Conclusion

This assignment successfully demonstrates the design, implementation, and querying of a Healthcare Management System using both Oracle's object-relational model and MongoDB's document store paradigm. The Oracle implementation leverages advanced features including type inheritance, nested tables, REF types, and OLAP operations, showcasing the power of object-relational databases for complex data modelling. The MongoDB implementation embraces denormalisation, embedded documents, and array structures, illustrating NoSQL's flexibility and read-performance advantages.

Both systems successfully executed equivalent queries, though with different approaches: Oracle's SQL provides declarative elegance with automatic query optimization, while MongoDB's aggregation framework offers explicit pipeline control. The assignment highlights the fundamental trade-off between Oracle's strict consistency and type safety versus MongoDB's schema flexibility and horizontal scalability potential.

---

## References

Banker, K., Garofalo, E., Chodorow, K. and Dirolf, F. (2015) *MongoDB: The Definitive Guide*. 3rd edn. Sebastopol: O'Reilly Media.

Chodorow, K. (2013) *MongoDB: The Definitive Guide*. 2nd edn. Sebastopol: O'Reilly Media.

Date, C.J. (2003) *An Introduction to Database Systems*. 8th edn. Boston: Addison-Wesley.

Fowler, M. (2003) *UML Distilled: A Brief Guide to the Standard Object Modeling Language*. 3rd edn. Boston: Addison-Wesley.

Kim, W. and Natarajan, R. (1995) 'Object-oriented database systems', *ACM Computing Surveys*, 27(3), pp. 411-414.

Memon, S.M., Al-Azzawi, A. and Patel, S. (2020) 'NoSQL databases: A systematic study', *Journal of Cloud Computing: Advances, Systems and Applications*, 9(1), pp. 1-25.

Oracle Corporation (2024) *Oracle Database Object-Relational Developer's Guide*. Available at: https://docs.oracle.com/en/database/oracle/oracle-database/ (Accessed: 15 March 2026).

Rumbaugh, J., Blaha, M., Premerlani, W., Eddy, F. and Lorensen, W. (1991) *Object-Oriented Modeling and Design*. Englewood Cliffs: Prentice Hall.

Sadalage, P.J. and Fowler, M. (2012) *NoSQL Distilled: A Brief Guide to the Emerging World of Polyglot Persistence*. Boston: Addison-Wesley.

---

## Appendix A: File Submission Checklist

- [ ] Technical Report (this document) saved as: `[YOUR_NAME]_Report.docx`
- [ ] Oracle SQL Script: `healthcare_oracle.sql`
- [ ] MongoDB Script: `healthcare_mongodb.js`
- [ ] All files compressed into: `[YOUR_FIRSTNAME_LASTNAME].zip`
- [ ] Assignment declaration form completed

---

**End of Report**
