# CET341 Assignment Two - Summary
## Healthcare Management System Database Implementation

---

## 📋 Assignment Overview

**Module:** CET341 - Database Systems  
**Academic Year:** 2025/26  
**System:** Healthcare Management System

---

## 🎯 Tasks Required

### **Task 1: UML Class Diagram and Rationale**
- Create UML class diagram showing:
  - **Person** (abstract base class) → **Patient**, **Doctor** (inheritance)
  - **MedicalRecord** with nested **Prescription**
  - **Appointment** (associative entity between Patient and Doctor)
  - **Department** (composition with Doctor)
- **200-word critical discussion** on rationale for complex relationships
- Include academic references

---

### **Task 2: Oracle Object-Relational Database Implementation**
Implement using Oracle advanced features:
- ✅ User-Defined Types (UDTs): AddressType, PrescriptionType
- ✅ Type Inheritance: PersonType → PatientType, DoctorType
- ✅ Object Tables: `patients OF PatientType`
- ✅ REF Types: Object references in appointments/medical_records
- ✅ Nested Tables: PrescriptionList for prescriptions
- ✅ Temporal Data: TIMESTAMP, INTERVAL DAY TO SECOND
- ✅ Member Functions: get_age(), get_full_name()
- ✅ Triggers for auto-ID generation and validation
- ✅ Stored Function: days_between_dates()
- ✅ Stored Procedure: appointment_analytics() with ROLLUP
- **Sample Data:** 6 patients, 5 doctors, 4 departments, 8 appointments, 8 medical records

**File:** `healthcare_oracle.sql` ✅ (Completed)

---

### **Task 3: MongoDB Document Store Implementation**
Implement using NoSQL features:
- ✅ Embedded Documents: Medical records in patients, department in doctors
- ✅ Arrays: Prescriptions in medical records, appointments in doctors
- ✅ Denormalization: Doctor info duplicated in medical records
- ✅ Flexible Schema: Varying structures allowed
- ✅ Temporal Data: ISODate objects
- ✅ Indexes: Unique and compound indexes
- **Collections:** 4 (patients, doctors, appointments, departments)

**File:** `healthcare_mongodb.js` ✅ (Completed)

---

### **Task 4: MongoDB Features Discussion**
- **300-word critical discussion** on converting Oracle to MongoDB
- Cover:
  - Denormalization vs Normalization
  - Nested tables → Arrays ($unwind)
  - Inheritance → Schema patterns
  - REF types → Embedded documents
  - JOINs → $lookup aggregation
  - Temporal data differences
  - Schema flexibility vs Type safety
- Include academic references

---

### **Task 5: Oracle Advanced Queries** (5 queries)

#### Query 5a: Three-Table JOIN
- LEFT JOIN patients, appointments, doctors
- Filter for 2026 appointments
- Use REF operators and object methods

#### Query 5b: UNION and MINUS
- Doctors with completed appointments OR Cardiology
- Exclude those in BOTH categories
- Use set operations

#### Query 5c: Nested Table Query
- Unnest prescriptions using TABLE() operator
- Filter medical records from 2026
- Use DEREF() and TREAT()

#### Query 5d: Temporal Features + Custom Function
- Use EXTRACT for time components
- INTERVAL comparisons
- Custom function: days_between_dates()

#### Query 5e: OLAP with Stored Procedure
- ROLLUP for subtotals by specialization and month
- Stored procedure with formatted output
- COUNT DISTINCT for unique patients

---

### **Task 6: MongoDB Equivalent Queries** (5 queries)

#### Query 6a: Equivalent to 5a
- $lookup for LEFT JOIN
- $unwind with preserveNullAndEmptyArrays
- Filter 2026 appointments

#### Query 6b: Equivalent to 5b
- $lookup with custom pipeline
- $cond for conditional logic
- $or for exclusive OR

#### Query 6c: Equivalent to 5c
- Double $unwind for nested arrays
- Dot notation for embedded documents
- $concat for string operations

#### Query 6d: Equivalent to 5d
- Date arithmetic with $subtract
- $divide and $floor for conversions
- new Date() for current timestamp

#### Query 6e: Equivalent to 5e
- $group for aggregation
- $addToSet for distinct counts
- $size for array length
- Manual subtotals (no ROLLUP)

---

## 📦 Deliverables

1. **Technical Report** (Technical_Report_Template.md)
   - Fill in all sections
   - Add screenshots of query executions
   - Include your name and student ID
   - Save as: `[YOUR_NAME]_Report.docx`

2. **Oracle SQL Script**: `healthcare_oracle.sql` ✅

3. **MongoDB Script**: `healthcare_mongodb.js` ✅

4. **Compression**: `[YOUR_FIRSTNAME_LASTNAME].zip`

5. **Assignment declaration form**

---

## ✅ Current Status

| Task | Status | File |
|------|--------|------|
| Task 1: UML Diagram | ⏳ To Do | Need to create diagram |
| Task 2: Oracle Implementation | ✅ Complete | healthcare_oracle.sql |
| Task 3: MongoDB Implementation | ✅ Complete | healthcare_mongodb.js |
| Task 4: MongoDB Discussion | ⏳ In Template | 300 words needed |
| Task 5: Oracle Queries | ✅ Complete | healthcare_oracle.sql (lines 660-796) |
| Task 6: MongoDB Queries | ✅ Complete | healthcare_mongodb.js (lines 676-920) |
| Technical Report | ⏳ To Complete | Technical_Report_Template.md |

---

## 📝 What You Still Need To Do

1. **Create UML Class Diagram** (Task 1)
   - Use tools like: Lucidchart, Draw.io, StarUML, or Visual Paradigm
   - Export as image and insert into report

2. **Add Screenshots** to Technical Report
   - Oracle: Type creation, table creation, data insertion, all 5 queries
   - MongoDB: Collections created, sample documents, all 5 queries

3. **Fill in Personal Details**
   - Student Name
   - Student ID

4. **Review and Polish**
   - Check word counts (Task 1: 200 words, Task 4: 300 words)
   - Verify all references are included
   - Format as Word document (.docx)

5. **Create ZIP File**
   - Compress all files
   - Name: `[YOUR_FIRSTNAME_LASTNAME].zip`

6. **Complete Declaration Form**

---

## 💡 Key Points for High Marks

✅ **Already Implemented:**
- Complex object-relational features in Oracle
- Document embedding and arrays in MongoDB
- All 5 equivalent query pairs
- Advanced features (inheritance, nested tables, aggregation, ROLLUP)
- Stored procedures and functions

📌 **Need to Demonstrate:**
- Understanding of design decisions
- Critical analysis (not just description)
- Academic references (Harvard style)
- Clear screenshots with explanations
- Comparison between paradigms

---

## 🎓 Academic References Required

**Already in Template:**
- Fowler (2003) - UML Distilled
- Kim & Natarajan (1995) - Object-oriented databases
- Rumbaugh et al. (1991) - Object-Oriented Modeling
- Banker et al. (2015) - MongoDB Guide
- Chodorow (2013) - MongoDB Guide
- Memon et al. (2020) - NoSQL study
- Date (2003) - Database Systems
- Sadalage & Fowler (2012) - NoSQL Distilled

---

## 🔧 Next Steps

1. Start MongoDB service: `Start-Service -Name MongoDB` (as Administrator)
2. Run MongoDB script to verify it works
3. Create UML diagram
4. Take screenshots of all query outputs
5. Complete the Technical Report
6. Export to Word format
7. Create ZIP file
8. Submit!

---

**Good luck with your assignment! 🚀**
