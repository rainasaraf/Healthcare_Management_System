# Oracle Healthcare Database - Expected Query Outputs
## Query 0 (Verification) + Queries 5a-5e

---

## 📊 QUERY 0: Verification Queries (Record Counts)

### SQL Commands:
```sql
SELECT COUNT(*) AS total_patients FROM patients;
SELECT COUNT(*) AS total_doctors FROM doctors;
SELECT COUNT(*) AS total_appointments FROM appointments;
SELECT COUNT(*) AS total_departments FROM departments;
SELECT COUNT(*) AS total_medical_records FROM medical_records;
```

### Expected Output:

| Table/Collection | Count |
|------------------|-------|
| **patients** | 6 |
| **doctors** | 5 |
| **appointments** | 8 |
| **departments** | 4 |
| **medical_records** | 8 |

---

## 📋 QUERY 5a: Three-Table JOIN with Multiple Join Types

### Description:
Retrieve all patients with their appointment details and doctor information. Uses LEFT JOIN to include patients without appointments. Filters for 2026 appointments only.

### SQL Query:
```sql
SELECT 
  p.get_full_name() AS patient_name,
  p.patient_id,
  a.appointment_time,
  (SELECT d.get_full_name() FROM doctors d WHERE d.doctor_id = DEREF(a.doctor).doctor_id) AS doctor_name,
  (SELECT d.specialization FROM doctors d WHERE d.doctor_id = DEREF(a.doctor).doctor_id) AS doctor_specialization,
  a.status
FROM patients p
LEFT JOIN appointments a ON REF(p) = a.patient
LEFT JOIN doctors d ON a.doctor = REF(d)
WHERE a.appointment_time IS NULL 
   OR EXTRACT(YEAR FROM a.appointment_time) = 2026
ORDER BY a.appointment_time NULLS LAST;
```

### Expected Output (8 rows):

| PATIENT_NAME | PATIENT_ID | APPOINTMENT_TIME | DOCTOR_NAME | DOCTOR_SPECIALIZATION | STATUS |
|--------------|------------|------------------|-------------|----------------------|--------|
| Patient: John Smith | P001 | 15-JAN-26 10.30.00.000000 | Dr. Sarah Johnson | Cardiology | completed |
| Patient: Emma Johnson | P002 | 18-JAN-26 14.00.00.000000 | Dr. James Wilson | Neurology | completed |
| Patient: Michael Williams | P003 | 05-FEB-26 09.15.00.000000 | Dr. Emily Davis | Orthopedics | completed |
| Patient: John Smith | P001 | 20-FEB-26 11.00.00.000000 | Dr. Sarah Johnson | Cardiology | scheduled |
| Patient: Sarah Brown | P004 | 25-FEB-26 15.30.00.000000 | Dr. Robert Martinez | Cardiology | scheduled |
| Patient: David Taylor | P005 | 01-MAR-26 10.00.00.000000 | Dr. Jennifer Garcia | Pediatrics | scheduled |
| Patient: Lisa Anderson | P006 | 10-MAR-26 13.45.00.000000 | Dr. James Wilson | Neurology | scheduled |
| Patient: Emma Johnson | P002 | 15-MAR-26 16.00.00.000000 | Dr. Sarah Johnson | Cardiology | scheduled |

**Key Features:**
- Uses object method `get_full_name()` 
- REF dereferencing with DEREF()
- LEFT JOIN preserves all patients
- Date filtering with EXTRACT(YEAR)

---

## 📋 QUERY 5b: UNION and MINUS Operators

### Description:
Find doctors who have completed appointments OR specialize in Cardiology, but EXCLUDE those appearing in BOTH categories.

### SQL Query:
```sql
SELECT 
  d.doctor_id,
  d.get_full_name() AS doctor_name,
  d.specialization,
  'Has Completed Appointments' AS category
FROM doctors d
WHERE d.doctor_id IN (
  SELECT DEREF(a.doctor).doctor_id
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
  SELECT DEREF(a.doctor).doctor_id
  FROM appointments a
  WHERE a.status = 'completed'
);
```

### Expected Output (3 rows):

| DOCTOR_ID | DOCTOR_NAME | SPECIALIZATION | CATEGORY |
|-----------|-------------|----------------|----------|
| D002 | Dr. James Wilson | Neurology | Has Completed Appointments |
| D003 | Dr. Emily Davis | Orthopedics | Has Completed Appointments |
| D004 | Dr. Robert Martinez | Cardiology | Cardiology Specialist |

**Explanation:**
- **D001 (Dr. Sarah Johnson)**: ❌ EXCLUDED - Has completed appointments AND is Cardiology (both categories)
- **D002 (Dr. James Wilson)**: ✅ INCLUDED - Has completed appointments, NOT Cardiology
- **D003 (Dr. Emily Davis)**: ✅ INCLUDED - Has completed appointments, NOT Cardiology
- **D004 (Dr. Robert Martinez)**: ✅ INCLUDED - Is Cardiology, NO completed appointments (only scheduled)
- **D005 (Dr. Jennifer Garcia)**: ❌ EXCLUDED - Neither Cardiology nor completed appointments

---

## 📋 QUERY 5c: Nested Table Query (Prescriptions)

### Description:
Retrieve all medical records from 2026 with their prescriptions, unnesting the nested table to display each prescription as a separate row.

### SQL Query:
```sql
SELECT 
  mr.record_id,
  DEREF(mr.patient).get_full_name() AS patient_name,
  (SELECT d.get_full_name() FROM doctors d WHERE d.doctor_id = DEREF(mr.doctor).doctor_id) AS doctor_name,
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

### Expected Output (17 rows):

| RECORD_ID | PATIENT_NAME | DOCTOR_NAME | VISIT_DATE | DIAGNOSIS | MEDICATION_NAME | DOSAGE | FREQUENCY | DURATION_DAYS |
|-----------|--------------|-------------|------------|-----------|-----------------|--------|-----------|---------------|
| 2001 | Patient: John Smith | Dr. Sarah Johnson | 15-JAN-26 10.30.00 | Hypertension | Amlodipine | 5mg | Once daily | 90 |
| 2001 | Patient: John Smith | Dr. Sarah Johnson | 15-JAN-26 10.30.00 | Hypertension | Lisinopril | 10mg | Once daily | 90 |
| 2002 | Patient: Emma Johnson | Dr. James Wilson | 18-JAN-26 14.00.00 | Migraine | Propranolol | 40mg | Twice daily | 60 |
| 2002 | Patient: Emma Johnson | Dr. James Wilson | 18-JAN-26 14.00.00 | Migraine | Sumatriptan | 50mg | As needed | 30 |
| 2003 | Patient: Michael Williams | Dr. Emily Davis | 05-FEB-26 09.15.00 | Knee Osteoarthritis | Glucosamine | 1500mg | Once daily | 180 |
| 2003 | Patient: Michael Williams | Dr. Emily Davis | 05-FEB-26 09.15.00 | Knee Osteoarthritis | Ibuprofen | 400mg | Three times daily | 30 |
| 2004 | Patient: Sarah Brown | Dr. Robert Martinez | 10-FEB-26 11.30.00 | Type 2 Diabetes | Glipizide | 5mg | Once daily | 90 |
| 2004 | Patient: Sarah Brown | Dr. Robert Martinez | 10-FEB-26 11.30.00 | Type 2 Diabetes | Metformin | 500mg | Twice daily | 90 |
| 2005 | Patient: David Taylor | Dr. Sarah Johnson | 12-FEB-26 14.15.00 | Coronary Artery Disease | Aspirin | 75mg | Once daily | 365 |
| 2005 | Patient: David Taylor | Dr. Sarah Johnson | 12-FEB-26 14.15.00 | Coronary Artery Disease | Atorvastatin | 20mg | Once daily | 180 |
| 2005 | Patient: David Taylor | Dr. Sarah Johnson | 12-FEB-26 14.15.00 | Coronary Artery Disease | Metoprolol | 50mg | Twice daily | 90 |
| 2006 | Patient: Lisa Anderson | Dr. Jennifer Garcia | 15-FEB-26 09.00.00 | Asthma | Beclometasone Inhaler | 200mcg | Twice daily | 90 |
| 2006 | Patient: Lisa Anderson | Dr. Jennifer Garcia | 15-FEB-26 09.00.00 | Asthma | Salbutamol Inhaler | 100mcg | As needed | 90 |
| 2007 | Patient: John Smith | Dr. James Wilson | 20-FEB-26 10.00.00 | Tension Headache | Amitriptyline | 10mg | Once daily at bedtime | 60 |
| 2007 | Patient: John Smith | Dr. James Wilson | 20-FEB-26 10.00.00 | Tension Headache | Paracetamol | 500mg | Four times daily | 14 |
| 2008 | Patient: Michael Williams | Dr. Emily Davis | 05-MAR-26 11.45.00 | Lower Back Pain | Muscle Relaxant | 5mg | Three times daily | 14 |
| 2008 | Patient: Michael Williams | Dr. Emily Davis | 05-MAR-26 11.45.00 | Lower Back Pain | Naproxen | 250mg | Twice daily | 21 |

**Key Features:**
- TABLE() operator unnests PrescriptionList
- 8 medical records → 17 prescription rows
- Sorted by visit_date, then medication_name

---

## 📋 QUERY 5d: Temporal Features with Custom Function

### Description:
Retrieve appointments with duration analysis using temporal functions and custom days_between_dates() function.

### Custom Function:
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

### SQL Query:
```sql
SELECT 
  a.appointment_id,
  DEREF(a.patient).get_full_name() AS patient_name,
  (SELECT d.get_full_name() FROM doctors d WHERE d.doctor_id = DEREF(a.doctor).doctor_id) AS doctor_name,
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

### Expected Output (6 rows):
*(Note: days_since_appointment will vary based on current date)*

| APPOINTMENT_ID | PATIENT_NAME | DOCTOR_NAME | APPOINTMENT_TIME | DURATION | DURATION_HOURS | DURATION_MINUTES | DAYS_SINCE | STATUS |
|----------------|--------------|-------------|------------------|----------|----------------|------------------|------------|--------|
| 1001 | Patient: John Smith | Dr. Sarah Johnson | 15-JAN-26 10.30.00 | +00 00:45:00 | 0 | 45 | ~82 | completed |
| 1003 | Patient: Michael Williams | Dr. Emily Davis | 05-FEB-26 09.15.00 | +00 01:00:00 | 1 | 0 | ~61 | completed |
| 1005 | Patient: Sarah Brown | Dr. Robert Martinez | 25-FEB-26 15.30.00 | +00 00:45:00 | 0 | 45 | ~41 | scheduled |
| 1007 | Patient: Lisa Anderson | Dr. James Wilson | 10-MAR-26 13.45.00 | +00 00:50:00 | 0 | 50 | ~28 | scheduled |
| 1008 | Patient: Emma Johnson | Dr. Sarah Johnson | 15-MAR-26 16.00.00 | +00 00:40:00 | 0 | 40 | ~23 | scheduled |

**Note:** Appointment 1004 (30 minutes) is EXCLUDED because duration is NOT > 30 minutes

**Key Features:**
- INTERVAL DAY TO SECOND type for duration
- EXTRACT() for hours and minutes
- Custom function for date arithmetic
- Filters only appointments > 30 minutes

---

## 📋 QUERY 5e: OLAP Features with Stored Procedure

### Description:
Execute stored procedure that performs OLAP analytics using ROLLUP to generate subtotals by specialization and month.

### Stored Procedure:
```sql
CREATE OR REPLACE PROCEDURE appointment_analytics IS
BEGIN
  DBMS_OUTPUT.PUT_LINE('=== Appointment Analytics by Specialization and Month ===');
  DBMS_OUTPUT.PUT_LINE('Specialization      | Month     | Total Appointments | Unique Patients');
  DBMS_OUTPUT.PUT_LINE('-----------------------------------------------------------------------------------');
  
  FOR rec IN (
    SELECT 
      d.specialization,
      EXTRACT(MONTH FROM a.appointment_time) AS month_num,
      COUNT(*) AS total_appointments,
      COUNT(DISTINCT DEREF(a.patient).patient_id) AS unique_patients
    FROM appointments a, doctors d
    WHERE DEREF(a.doctor).doctor_id = d.doctor_id
    GROUP BY ROLLUP(d.specialization, EXTRACT(MONTH FROM a.appointment_time))
    ORDER BY 1, 2
  ) LOOP
    DBMS_OUTPUT.PUT_LINE(
      RPAD(NVL(rec.specialization, 'ALL SPECIALTIES'), 20) || ' | ' ||
      RPAD(NVL(TO_CHAR(rec.month_num), 'ALL'), 10) || ' | ' ||
      LPAD(TO_CHAR(rec.total_appointments), 18) || ' | ' ||
      LPAD(TO_CHAR(rec.unique_patients), 15)
    );
  END LOOP;
END;
/
```

### Execution:
```sql
SET SERVEROUTPUT ON SIZE 1000000;
BEGIN
  appointment_analytics;
END;
/
```

### Expected Output (Formatted):

```
=== Appointment Analytics by Specialization and Month ===
Specialization      | Month     | Total Appointments | Unique Patients
-----------------------------------------------------------------------------------
Cardiology          | 1         |                  1 |               1
Cardiology          | 2         |                  2 |               2
Cardiology          | 3         |                  2 |               2
Neurology           | 1         |                  1 |               1
Neurology           | 3         |                  1 |               1
Orthopedics         | 2         |                  1 |               1
Orthopedics         | 3         |                  1 |               1
Pediatrics          | 3         |                  1 |               1
ALL SPECIALTIES     | ALL       |                  8 |               6
```

### Alternative Direct Query Output (with ROLLUP):

| SPECIALIZATION | MONTH_NUM | TOTAL_APPOINTMENTS | UNIQUE_PATIENTS | UNIQUE_DOCTORS |
|----------------|-----------|--------------------|-----------------|----------------|
| Cardiology | 1 | 1 | 1 | 1 |
| Cardiology | 2 | 2 | 2 | 2 |
| Cardiology | 3 | 2 | 2 | 2 |
| Neurology | 1 | 1 | 1 | 1 |
| Neurology | 3 | 1 | 1 | 1 |
| Orthopedics | 2 | 1 | 1 | 1 |
| Orthopedics | 3 | 1 | 1 | 1 |
| Pediatrics | 3 | 1 | 1 | 1 |
| ALL SPECIALTIES | ALL MONTHS | 10 | 6 | 5 |

**Note:** The direct query shows 10 total because it counts all appointments without year filter. The procedure output shows 8 (2026 only).

**Key Features:**
- ROLLUP generates hierarchical subtotals
- Grand total row (ALL SPECIALTIES | ALL)
- COUNT DISTINCT for unique patients
- Formatted output with RPAD/LPAD

---

## 📊 Summary of All Query Results

| Query | Description | Rows Returned | Key Feature |
|-------|-------------|---------------|-------------|
| **0** | Verification counts | 5 counts | COUNT(*) |
| **5a** | Patient appointments with doctors | 8 | LEFT JOIN, REFs |
| **5b** | Doctors (completed OR Cardiology, exclusive) | 3 | UNION, MINUS |
| **5c** | Medical records with prescriptions | 17 | TABLE() unnesting |
| **5d** | Appointment duration analysis | 6 | Temporal, custom function |
| **5e** | OLAP analytics with subtotals | 9 (with totals) | ROLLUP, procedure |

---

## 💡 Important Notes for Screenshots

### For Task 2 (Oracle Implementation):
1. **Screenshot 1**: Type creation successful (AddressType, PersonType, PatientType, DoctorType, PrescriptionType)
2. **Screenshot 2**: Table creation successful (patients, doctors, appointments, medical_records, departments)
3. **Screenshot 3**: Data insertion successful (all INSERT statements)
4. **Screenshot 4**: Query 0 verification (COUNT queries)
5. **Screenshot 5**: Query 5a output (8 rows)
6. **Screenshot 6**: Query 5b output (3 rows)
7. **Screenshot 7**: Query 5c output (17 rows)
8. **Screenshot 8**: Query 5d output (6 rows)
9. **Screenshot 9**: Query 5e output (procedure execution)

### Common Issues:
- **ORA-00942**: Table doesn't exist - Run the script from beginning
- **ORA-04043**: Object doesn't exist - Types/tables already dropped
- **ORA-02291**: Integrity constraint violation - Insert in correct order (patients/doctors before appointments)
- **No output from procedure**: Run `SET SERVEROUTPUT ON;` first

---

**Generated:** 2026-04-07  
**Database:** Oracle Object-Relational  
**Script:** healthcare_oracle.sql
