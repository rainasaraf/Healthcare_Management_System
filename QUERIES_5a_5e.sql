-- ============================================================
-- TASK 5: ORACLE ADVANCED QUERIES (5a - 5e)
-- Healthcare Management System
-- ============================================================

-- ============================================================
-- Query 5a: Three-table JOIN with multiple join types
-- Description: Retrieve all patients with their appointment 
-- details and doctor information. Include patients who have 
-- no appointments (LEFT JOIN). Only show appointments from 2026.
-- ============================================================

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


-- ============================================================
-- Query 5b: Query using UNION and MINUS operators
-- Description: Find doctors who have completed appointments 
-- OR work in Cardiology department, but exclude those who 
-- appear in both categories.
-- ============================================================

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


-- ============================================================
-- Query 5c: Query using nested table (prescriptions)
-- Description: Retrieve all medical records from 2026 with 
-- their associated prescriptions, unnesting the nested table
-- to display each prescription as a separate row.
-- ============================================================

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


-- ============================================================
-- Query 5d: Query using temporal features and custom function
-- Description: Retrieve appointments with duration analysis,
-- using temporal functions (EXTRACT, INTERVAL) and the custom
-- days_between_dates function to calculate time elapsed.
-- ============================================================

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


-- ============================================================
-- Query 5e: Query using OLAP features (ROLLUP) in procedure
-- Description: Execute the stored procedure that performs 
-- OLAP analysis on appointments using ROLLUP to provide 
-- subtotals by specialization and month.
-- ============================================================

-- Enable DBMS_OUTPUT to see the procedure output
SET SERVEROUTPUT ON SIZE 1000000;

-- Execute the stored procedure
BEGIN
  DBMS_OUTPUT.ENABLE(1000000);
  appointment_analytics;
END;
/

COMMIT;

-- Alternative direct query to show ROLLUP results (for screenshot purposes)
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
/
