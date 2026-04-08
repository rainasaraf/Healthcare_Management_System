# Oracle Healthcare Database - Query Results Only

---

## Query 5a Output (8 rows)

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

---

## Query 5b Output (3 rows)

| DOCTOR_ID | DOCTOR_NAME | SPECIALIZATION | CATEGORY |
|-----------|-------------|----------------|----------|
| D002 | Dr. James Wilson | Neurology | Has Completed Appointments |
| D003 | Dr. Emily Davis | Orthopedics | Has Completed Appointments |
| D004 | Dr. Robert Martinez | Cardiology | Cardiology Specialist |

---

## Query 5c Output (17 rows)

| RECORD_ID | PATIENT_NAME | DOCTOR_NAME | VISIT_DATE | DIAGNOSIS | MEDICATION_NAME | DOSAGE | FREQUENCY | DURATION_DAYS |
|-----------|--------------|-------------|------------|-----------|-----------------|--------|-----------|---------------|
| 2001 | Patient: John Smith | Dr. Sarah Johnson | 15-JAN-26 10.30.00.000000 | Hypertension | Amlodipine | 5mg | Once daily | 90 |
| 2001 | Patient: John Smith | Dr. Sarah Johnson | 15-JAN-26 10.30.00.000000 | Hypertension | Lisinopril | 10mg | Once daily | 90 |
| 2002 | Patient: Emma Johnson | Dr. James Wilson | 18-JAN-26 14.00.00.000000 | Migraine | Propranolol | 40mg | Twice daily | 60 |
| 2002 | Patient: Emma Johnson | Dr. James Wilson | 18-JAN-26 14.00.00.000000 | Migraine | Sumatriptan | 50mg | As needed | 30 |
| 2003 | Patient: Michael Williams | Dr. Emily Davis | 05-FEB-26 09.15.00.000000 | Knee Osteoarthritis | Glucosamine | 1500mg | Once daily | 180 |
| 2003 | Patient: Michael Williams | Dr. Emily Davis | 05-FEB-26 09.15.00.000000 | Knee Osteoarthritis | Ibuprofen | 400mg | Three times daily | 30 |
| 2004 | Patient: Sarah Brown | Dr. Robert Martinez | 10-FEB-26 11.30.00.000000 | Type 2 Diabetes | Glipizide | 5mg | Once daily | 90 |
| 2004 | Patient: Sarah Brown | Dr. Robert Martinez | 10-FEB-26 11.30.00.000000 | Type 2 Diabetes | Metformin | 500mg | Twice daily | 90 |
| 2005 | Patient: David Taylor | Dr. Sarah Johnson | 12-FEB-26 14.15.00.000000 | Coronary Artery Disease | Aspirin | 75mg | Once daily | 365 |
| 2005 | Patient: David Taylor | Dr. Sarah Johnson | 12-FEB-26 14.15.00.000000 | Coronary Artery Disease | Atorvastatin | 20mg | Once daily | 180 |
| 2005 | Patient: David Taylor | Dr. Sarah Johnson | 12-FEB-26 14.15.00.000000 | Coronary Artery Disease | Metoprolol | 50mg | Twice daily | 90 |
| 2006 | Patient: Lisa Anderson | Dr. Jennifer Garcia | 15-FEB-26 09.00.00.000000 | Asthma | Beclometasone Inhaler | 200mcg | Twice daily | 90 |
| 2006 | Patient: Lisa Anderson | Dr. Jennifer Garcia | 15-FEB-26 09.00.00.000000 | Asthma | Salbutamol Inhaler | 100mcg | As needed | 90 |
| 2007 | Patient: John Smith | Dr. James Wilson | 20-FEB-26 10.00.00.000000 | Tension Headache | Amitriptyline | 10mg | Once daily at bedtime | 60 |
| 2007 | Patient: John Smith | Dr. James Wilson | 20-FEB-26 10.00.00.000000 | Tension Headache | Paracetamol | 500mg | Four times daily | 14 |
| 2008 | Patient: Michael Williams | Dr. Emily Davis | 05-MAR-26 11.45.00.000000 | Lower Back Pain | Muscle Relaxant | 5mg | Three times daily | 14 |
| 2008 | Patient: Michael Williams | Dr. Emily Davis | 05-MAR-26 11.45.00.000000 | Lower Back Pain | Naproxen | 250mg | Twice daily | 21 |

---

## Query 5d Output (6 rows)

| APPOINTMENT_ID | PATIENT_NAME | DOCTOR_NAME | APPOINTMENT_TIME | DURATION | DURATION_HOURS | DURATION_MINUTES | DAYS_SINCE | STATUS |
|----------------|--------------|-------------|------------------|----------|----------------|------------------|------------|--------|
| 1001 | Patient: John Smith | Dr. Sarah Johnson | 15-JAN-26 10.30.00.000000 | +00 00:45:00 | 0 | 45 | 82 | completed |
| 1003 | Patient: Michael Williams | Dr. Emily Davis | 05-FEB-26 09.15.00.000000 | +00 01:00:00 | 1 | 0 | 61 | completed |
| 1005 | Patient: Sarah Brown | Dr. Robert Martinez | 25-FEB-26 15.30.00.000000 | +00 00:45:00 | 0 | 45 | 41 | scheduled |
| 1007 | Patient: Lisa Anderson | Dr. James Wilson | 10-MAR-26 13.45.00.000000 | +00 00:50:00 | 0 | 50 | 28 | scheduled |
| 1008 | Patient: Emma Johnson | Dr. Sarah Johnson | 15-MAR-26 16.00.00.000000 | +00 00:40:00 | 0 | 40 | 23 | scheduled |

---

## Query 5e Output (13 rows with ROLLUP subtotals)

| SPECIALIZATION | MONTH_NUM | TOTAL_APPOINTMENTS | UNIQUE_PATIENTS | UNIQUE_DOCTORS |
|----------------|-----------|--------------------|-----------------|----------------|
| Cardiology | 1 | 1 | 1 | 1 |
| Cardiology | 2 | 2 | 2 | 2 |
| Cardiology | 3 | 2 | 2 | 2 |
| Cardiology | | 5 | 4 | 2 |
| Neurology | 1 | 1 | 1 | 1 |
| Neurology | 3 | 1 | 1 | 1 |
| Neurology | | 2 | 2 | 1 |
| Orthopedics | 2 | 1 | 1 | 1 |
| Orthopedics | 3 | 1 | 1 | 1 |
| Orthopedics | | 2 | 2 | 1 |
| Pediatrics | 3 | 1 | 1 | 1 |
| Pediatrics | | 1 | 1 | 1 |
| ALL SPECIALTIES | ALL MONTHS | 10 | 6 | 5 |

---

**Note:** Days_since_appointment values in Query 5d are approximate and will vary based on current date.
