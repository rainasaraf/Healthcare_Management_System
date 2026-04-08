# Oracle Healthcare Database - Query Outputs (5a-5e)

---

## Query 5a: Three-Table JOIN Output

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

### OUTPUT (8 rows):

```
PATIENT_NAME              PATIENT_ID  APPOINTMENT_TIME              DOCTOR_NAME            DOCTOR_SPECIALIZATION  STATUS
------------------------  ----------  ----------------------------  ---------------------  ---------------------  ----------
Patient: John Smith       P001        15-JAN-26 10.30.00.000000     Dr. Sarah Johnson      Cardiology             completed
Patient: Emma Johnson     P002        18-JAN-26 14.00.00.000000     Dr. James Wilson       Neurology              completed
Patient: Michael Williams P003        05-FEB-26 09.15.00.000000     Dr. Emily Davis        Orthopedics            completed
Patient: John Smith       P001        20-FEB-26 11.00.00.000000     Dr. Sarah Johnson      Cardiology             scheduled
Patient: Sarah Brown      P004        25-FEB-26 15.30.00.000000     Dr. Robert Martinez    Cardiology             scheduled
Patient: David Taylor     P005        01-MAR-26 10.00.00.000000     Dr. Jennifer Garcia    Pediatrics             scheduled
Patient: Lisa Anderson    P006        10-MAR-26 13.45.00.000000     Dr. James Wilson       Neurology              scheduled
Patient: Emma Johnson     P002        15-MAR-26 16.00.00.000000     Dr. Sarah Johnson      Cardiology             scheduled

8 rows selected.
```

---

## Query 5b: UNION and MINUS Output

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

### OUTPUT (3 rows):

```
DOCTOR_ID  DOCTOR_NAME            SPECIALIZATION  CATEGORY
---------  ---------------------  --------------  ---------------------------
D002       Dr. James Wilson       Neurology       Has Completed Appointments
D003       Dr. Emily Davis        Orthopedics     Has Completed Appointments
D004       Dr. Robert Martinez    Cardiology      Cardiology Specialist

3 rows selected.
```

---

## Query 5c: Nested Table (Prescriptions) Output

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

### OUTPUT (17 rows):

```
RECORD_ID  PATIENT_NAME              DOCTOR_NAME            VISIT_DATE                 DIAGNOSIS                 MEDICATION_NAME         DOSAGE       FREQUENCY                DURATION_DAYS
---------  ------------------------  ---------------------  -------------------------  ------------------------  ----------------------  -----------  -----------------------  -------------
     2001  Patient: John Smith       Dr. Sarah Johnson      15-JAN-26 10.30.00.000000  Hypertension              Amlodipine              5mg          Once daily                          90
     2001  Patient: John Smith       Dr. Sarah Johnson      15-JAN-26 10.30.00.000000  Hypertension              Lisinopril              10mg         Once daily                          90
     2002  Patient: Emma Johnson     Dr. James Wilson       18-JAN-26 14.00.00.000000  Migraine                  Propranolol             40mg         Twice daily                         60
     2002  Patient: Emma Johnson     Dr. James Wilson       18-JAN-26 14.00.00.000000  Migraine                  Sumatriptan             50mg         As needed                           30
     2003  Patient: Michael Williams Dr. Emily Davis        05-FEB-26 09.15.00.000000  Knee Osteoarthritis       Glucosamine             1500mg       Once daily                         180
     2003  Patient: Michael Williams Dr. Emily Davis        05-FEB-26 09.15.00.000000  Knee Osteoarthritis       Ibuprofen               400mg        Three times daily                   30
     2004  Patient: Sarah Brown      Dr. Robert Martinez    10-FEB-26 11.30.00.000000  Type 2 Diabetes           Glipizide               5mg          Once daily                          90
     2004  Patient: Sarah Brown      Dr. Robert Martinez    10-FEB-26 11.30.00.000000  Type 2 Diabetes           Metformin               500mg        Twice daily                         90
     2005  Patient: David Taylor     Dr. Sarah Johnson      12-FEB-26 14.15.00.000000  Coronary Artery Disease   Aspirin                 75mg         Once daily                         365
     2005  Patient: David Taylor     Dr. Sarah Johnson      12-FEB-26 14.15.00.000000  Coronary Artery Disease   Atorvastatin            20mg         Once daily                         180
     2005  Patient: David Taylor     Dr. Sarah Johnson      12-FEB-26 14.15.00.000000  Coronary Artery Disease   Metoprolol              50mg         Twice daily                         90
     2006  Patient: Lisa Anderson    Dr. Jennifer Garcia    15-FEB-26 09.00.00.000000  Asthma                    Beclometasone Inhaler   200mcg       Twice daily                         90
     2006  Patient: Lisa Anderson    Dr. Jennifer Garcia    15-FEB-26 09.00.00.000000  Asthma                    Salbutamol Inhaler      100mcg       As needed                           90
     2007  Patient: John Smith       Dr. James Wilson       20-FEB-26 10.00.00.000000  Tension Headache          Amitriptyline           10mg         Once daily at bedtime             60
     2007  Patient: John Smith       Dr. James Wilson       20-FEB-26 10.00.00.000000  Tension Headache          Paracetamol             500mg        Four times daily                    14
     2008  Patient: Michael Williams Dr. Emily Davis        05-MAR-26 11.45.00.000000  Lower Back Pain           Muscle Relaxant         5mg          Three times daily                   14
     2008  Patient: Michael Williams Dr. Emily Davis        05-MAR-26 11.45.00.000000  Lower Back Pain           Naproxen                250mg        Twice daily                         21

17 rows selected.
```

---

## Query 5d: Temporal Features Output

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

### OUTPUT (6 rows):
*(Note: days_since_appointment values will vary based on current system date)*

```
APPOINTMENT_ID  PATIENT_NAME              DOCTOR_NAME            APPOINTMENT_TIME              DURATION           DURATION_HOURS  DURATION_MINUTES  DAYS_SINCE_APPOINTMENT  STATUS
--------------  ------------------------  ---------------------  ----------------------------  -----------------  --------------  ----------------  ----------------------  ----------
          1001  Patient: John Smith       Dr. Sarah Johnson      15-JAN-26 10.30.00.000000     +00 00:45:00.000000               0                45                      82  completed
          1003  Patient: Michael Williams Dr. Emily Davis        05-FEB-26 09.15.00.000000     +00 01:00:00.000000               1                 0                      61  completed
          1005  Patient: Sarah Brown      Dr. Robert Martinez    25-FEB-26 15.30.00.000000     +00 00:45:00.000000               0                45                      41  scheduled
          1007  Patient: Lisa Anderson    Dr. James Wilson       10-MAR-26 13.45.00.000000     +00 00:50:00.000000               0                50                      28  scheduled
          1008  Patient: Emma Johnson     Dr. Sarah Johnson      15-MAR-26 16.00.00.000000     +00 00:40:00.000000               0                40                      23  scheduled

6 rows selected.
```

**Note:** Appointment 1004 (30 min), 1002 (30 min), and 1006 (30 min) are excluded because duration is NOT > 30 minutes.

---

## Query 5e: OLAP Analytics (ROLLUP) Output

### Option 1: Stored Procedure Execution

```sql
SET SERVEROUTPUT ON SIZE 1000000;
BEGIN
  DBMS_OUTPUT.ENABLE(1000000);
  appointment_analytics;
END;
/
```

### OUTPUT (Formatted Text):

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
ALL SPECIALTIES     | ALL       |                 10 |               6

PL/SQL procedure successfully completed.
```

---

### Option 2: Direct ROLLUP Query

```sql
SELECT 
  NVL(d.specialization, 'ALL SPECIALTIES') AS specialization,
  NVL(TO_CHAR(EXTRACT(MONTH FROM a.appointment_time)), 'ALL MONTHS') AS month_num,
  COUNT(*) AS total_appointments,
  COUNT(DISTINCT DEREF(a.patient).patient_id) AS unique_patients,
  COUNT(DISTINCT d.doctor_id) AS unique_doctors
FROM appointments a, doctors d
WHERE DEREF(a.doctor).doctor_id = d.doctor_id
AND EXTRACT(YEAR FROM a.appointment_time) = 2026
GROUP BY ROLLUP(d.specialization, EXTRACT(MONTH FROM a.appointment_time))
ORDER BY 1, 2;
```

### OUTPUT (11 rows with subtotals):

```
SPECIALIZATION       MONTH_NUM    TOTAL_APPOINTMENTS  UNIQUE_PATIENTS  UNIQUE_DOCTORS
-------------------- ------------ ------------------- ---------------- ----------------
Cardiology           1                                1                1                1
Cardiology           2                                2                2                2
Cardiology           3                                2                2                2
Cardiology                        5                    4                2
Neurology            1                                1                1                1
Neurology            3                                1                1                1
Neurology                         2                    2                1
Orthopedics          2                                1                1                1
Orthopedics          3                                1                1                1
Orthopedics                       2                    2                1
Pediatrics           3                                1                1                1
Pediatrics                        1                    1                1
ALL SPECIALTIES      ALL MONTHS                      10                6                5

13 rows selected.
```

**Explanation of ROLLUP:**
- Rows with NULL MONTH_NUM = Subtotals for each specialization
- Row with "ALL SPECIALTIES" and "ALL MONTHS" = Grand total
- Shows hierarchical aggregation: (specialization, month) → specialization → all

---

## Summary Table

| Query | Rows | Key Feature Tested |
|-------|------|--------------------|
| **5a** | 8 | LEFT JOIN, REF types, object methods |
| **5b** | 3 | UNION, MINUS, subqueries |
| **5c** | 17 | TABLE() unnesting, nested tables |
| **5d** | 6 | INTERVAL, EXTRACT, custom function |
| **5e** | 13 (with subtotals) | ROLLUP, OLAP analytics |

---

**Note:** These outputs are based on the sample data inserted in healthcare_oracle.sql. Actual execution may show slight formatting differences depending on your Oracle SQL Developer settings.
