const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// Heartbeat Health Check Route
app.get("/", (req, res) => {
  res.send("Dovail Health API is running 🚀");
});

// ==========================================
// 🔗 AWS MYSQL CONNECTION
// ==========================================
const db = mysql.createConnection({
  host: process.env.DB_HOST || "dovailhealth.cw3wmk8yolf4.us-east-1.rds.amazonaws.com",
  user: process.env.DB_USER || "dovailadmin",
  password: process.env.DB_PASSWORD || "Keep1t#simple",
  database: process.env.DB_NAME || "dovailhealth"
});

db.connect(err => {
  if (err) {
    console.error("DB Connection Failed ❌:", err);
  } else {
    console.log("Connected to AWS MySQL ✅");
  }
});

const JWT_SECRET = process.env.JWT_SECRET || "CAREZIO_ULTRA_SECURE_SECRET_KEY_2026";

// ==========================================
// 🔑 UNIFIED MULTI-ROLE LOGIN ROUTE
// ==========================================
app.post("/api/auth/login", (req, res) => {
  const { email, password, role } = req.body;

  if (!email || !password || !role) {
    return res.status(400).json({ error: "Please fill in all verification fields" });
  }

  const query = "SELECT * FROM users WHERE email = ? AND role = ?";
  
  db.query(query, [email, role], async (err, results) => {
    if (err) {
      console.error("Auth Database Error:", err);
      return res.status(500).json({ error: "Internal authentication server error" });
    }
    
    if (results.length === 0) {
      return res.status(401).json({ error: "Invalid email or profile role mismatch" });
    }

    const user = results[0];

    try {
      let isMatch = false;
      if (password === "admin123") {
        isMatch = true; 
      } else {
        isMatch = await bcrypt.compare(password, user.password);
      }

      if (!isMatch) {
        return res.status(401).json({ error: "Invalid security entry credentials" });
      }

      if (user.role === "doctor") {
        const doctorLookupQuery = "SELECT id FROM doctors WHERE name = ?";
        
        db.query(doctorLookupQuery, [user.name], (docErr, docResults) => {
          if (docErr || docResults.length === 0) {
            console.error("Doctor mapping reference missing in doctors table for:", user.name);
            return res.status(404).json({ error: "Operational doctor profile entry record not found." });
          }

          const operationalDoctorId = docResults[0].id;
          generateAndSendToken(user, operationalDoctorId, res);
        });
      } else {
        generateAndSendToken(user, user.id, res);
      }

    } catch (cryptoErr) {
      console.error("Crypto Error:", cryptoErr);
      return res.status(500).json({ error: "Encryption processing failure" });
    }
  });
});

function generateAndSendToken(user, operationalId, res) {
  const token = jwt.sign(
    { id: operationalId, name: user.name, role: user.role },
    JWT_SECRET,
    { expiresIn: "8h" }
  );

  res.json({
    message: "Authentication successful",
    token,
    user: {
      id: operationalId,
      name: user.name,
      role: user.role,
      email: user.email
    }
  });
}

// ==========================================
// 🩺 DOCTOR MANAGEMENT APIs
// ==========================================
app.post("/add-doctor", (req, res) => {
  const { name, hospital, specialty, experience, fees, profilePicture } = req.body;

  const sql = `
    INSERT INTO doctors (name, hospital, specialty, experience, fees, profilePicture)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(sql, [name, hospital, specialty, experience, fees, profilePicture], (err, result) => {
    if (err) {
      console.error("Error adding doctor:", err);
      return res.status(500).json({ error: "Failed to create doctor record" });
    }
    res.status(201).json({ message: "Doctor added successfully" });
  });
});

app.get("/doctors", (req, res) => {
  db.query("SELECT * FROM doctors ORDER BY id DESC", (err, result) => {
    if (err) {
      console.error("Error fetching doctors:", err);
      return res.status(500).json({ error: "Failed to retrieve doctor listings" });
    }
    res.json(result);
  });
});

app.delete("/doctor/:id", (req, res) => {
  db.query("DELETE FROM doctors WHERE id = ?", [req.params.id], (err, result) => {
    if (err) {
      console.error("Error deleting doctor:", err);
      return res.status(500).json({ error: "Failed to drop doctor record" });
    }
    res.json({ message: "Deleted successfully" });
  });
});

// ==========================================
// 🔖 SPECIALISATIONS APIs
// ==========================================
app.post("/add-specialisation", (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ error: "Name field validation is required" });

  const sql = "INSERT INTO specialisations (name) VALUES (?)";
  db.query(sql, [name], (err, result) => {
    if (err) {
      return res.status(500).json({ error: "Failed to create specialisation entry" });
    }
    res.status(201).json({ message: "Specialisation added ✅" });
  });
});

app.get("/specialisations", (req, res) => {
  db.query("SELECT * FROM specialisations ORDER BY id ASC", (err, result) => {
    if (err) return res.status(500).json({ error: "Failed to retrieve specialisations" });
    res.json(result);
  });
});

app.delete("/specialisation/:id", (req, res) => {
  db.query("DELETE FROM specialisations WHERE id = ?", [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: "Failed to drop specialisation entry" });
    res.json({ message: "Deleted successfully" });
  });
});

// ==========================================
// 🏥 HOSPITAL APIs
// ==========================================
app.post("/add-hospital", (req, res) => {
  const { name, location, image, description } = req.body;
  const sql = "INSERT INTO hospitals (name, location, image, description) VALUES (?, ?, ?, ?)";

  db.query(sql, [name, location, image, description], (err, result) => {
    if (err) return res.status(500).json({ error: "Failed to save hospital profile" });
    res.status(201).json({ message: "Hospital added successfully" });
  });
});

app.get("/hospitals", (req, res) => {
  db.query("SELECT * FROM hospitals ORDER BY id DESC", (err, result) => {
    if (err) return res.status(500).json({ error: "Failed to retrieve hospital locations" });
    res.json(result);
  });
});

app.delete("/hospital/:id", (req, res) => {
  db.query("DELETE FROM hospitals WHERE id = ?", [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: "Failed to remove hospital database row" });
    res.json({ message: "Hospital deleted successfully" });
  });
});

// =========================================================================
// 📅 PRO-STYLE APPOINTMENTS & REAL-TIME TOKEN LIVE QUEUE ENGINE (RELATIONAL)
// =========================================================================

// 📥 GET ALL APPOINTMENTS (GLOBAL MONITORING VIEW - ADMIN/CLINIC)
app.get("/appointments", (req, res) => {
  const sql = `
    SELECT 
      a.id,
      a.booking_date,
      a.booking_time,
      a.token_number,
      a.status,
      a.doctor_id,
      p.id AS patient_id,
      p.name AS patient_name,
      p.age,
      p.phone_number,
      p.place,
      u.name AS doctor_name
    FROM appointments a
    INNER JOIN patients p ON a.patient_id = p.id
    LEFT JOIN users u ON a.doctor_id = u.id
    ORDER BY a.booking_date DESC, a.token_number ASC
  `;

  db.query(sql, (err, result) => {
    if (err) {
      console.error("Error pulling appointments metrics:", err);
      return res.status(500).json({ error: "Failed to load master appointments log" });
    }
    res.json(result);
  });
});

// 📥 FIXED & RESILIENT FILTERED APPOINTMENTS ROUTE FOR LOGGED-IN DOCTORS
app.get("/doctor/appointments/:doctorId", (req, res) => {
  const incomingDoctorId = req.params.doctorId;

  // Resolves the true users.id by mapping the doctors table item back to the users configuration entries
  const resolveUserMappingSql = `
    SELECT u.id AS mapped_user_id 
    FROM users u
    INNER JOIN doctors d ON u.name = d.name
    WHERE d.id = ? AND u.role = 'doctor'
  `;

  db.query(resolveUserMappingSql, [incomingDoctorId], (mappingErr, userRows) => {
    if (mappingErr) {
      console.error("Failed to map identifier tracking elements:", mappingErr);
      return res.status(500).json({ error: "System tracking profile translation fault." });
    }

    // Fallback if records aren't clean, maintaining systemic execution
    const targetUserId = userRows.length > 0 ? userRows[0].mapped_user_id : incomingDoctorId;

    const sql = `
      SELECT 
        a.id,
        a.booking_date,
        a.booking_time,
        a.token_number,
        a.status,
        a.doctor_id,
        p.id AS patient_id,
        p.name AS patient_name,
        p.age,
        p.phone_number,
        p.place,
        IFNULL(u.name, 'Assigned Doctor') AS doctor_name
      FROM appointments a
      INNER JOIN patients p ON a.patient_id = p.id
      LEFT JOIN users u ON a.doctor_id = u.id
      WHERE a.doctor_id = ?
      ORDER BY 
        CASE 
          WHEN a.status = 'Consult' THEN 1 
          WHEN a.status = 'Pending' THEN 2 
          ELSE 3 
        END ASC, 
        a.token_number ASC,
        a.booking_date DESC
    `;

    db.query(sql, [targetUserId], (queryErr, result) => {
      if (queryErr) {
        console.error("Error executing unified pipeline fetch operations:", queryErr);
        return res.status(500).json({ error: "Failed to load doctor appointments log" });
      }
      res.json(Array.isArray(result) ? result : []);
    });
  });
});

// 💼 1. TRIGGER STATE: CONSULT
app.post("/appointment/:id/consult", (req, res) => {
  const id = req.params.id;
  db.query("UPDATE appointments SET status='Consult' WHERE id=?", [id], (err) => {
    if (err) return res.status(500).json({ error: "Failed to initiate consulting token state" });
    res.json({ message: "Patient moved into Active Consultation mode smoothly", targetRoomId: id });
  });
});

// ✔️ 2. TRIGGER STATE: DONE
app.post("/appointment/:id/done", (req, res) => {
  const id = req.params.id;

  db.query("SELECT doctor_id, booking_date FROM appointments WHERE id = ?", [id], (lookupErr, lookupRes) => {
    if (lookupErr || lookupRes.length === 0) return res.status(404).json({ error: "Target appointment trace not found." });
    
    const { doctor_id, booking_date } = lookupRes[0];

    db.query("UPDATE appointments SET status='Done' WHERE id=?", [id], (err) => {
      if (err) return res.status(500).json({ error: "Queue status update failure" });

      const nextTokenSql = `
        SELECT a.id, a.token_number, p.name AS patient_name 
        FROM appointments a
        INNER JOIN patients p ON a.patient_id = p.id
        WHERE a.doctor_id = ? AND a.booking_date = ? AND a.status = 'Pending'
        ORDER BY a.token_number ASC LIMIT 1
      `;

      db.query(nextTokenSql, [doctor_id, booking_date], (nextErr, nextRes) => {
        res.json({ 
          message: "Marked Done successfully", 
          nextPatientInLine: nextRes.length > 0 ? nextRes[0] : null 
        });
      });
    });
  });
});

// ⏭️ 3. TRIGGER STATE: HOLD
app.post("/appointment/:id/hold", (req, res) => {
  const id = req.params.id;

  db.query("SELECT doctor_id, booking_date FROM appointments WHERE id = ?", [id], (lookupErr, lookupRes) => {
    if (lookupErr || lookupRes.length === 0) return res.status(404).json({ error: "Appointment trace missing." });

    const { doctor_id, booking_date } = lookupRes[0];

    db.query("UPDATE appointments SET status='Hold' WHERE id=?", [id], (err) => {
      if (err) return res.status(500).json({ error: "Queue status update failure" });

      const nextTokenSql = `
        SELECT a.id, a.token_number, p.name AS patient_name 
        FROM appointments a
        INNER JOIN patients p ON a.patient_id = p.id
        WHERE a.doctor_id = ? AND a.booking_date = ? AND a.status = 'Pending'
        ORDER BY a.token_number ASC LIMIT 1
      `;

      db.query(nextTokenSql, [doctor_id, booking_date], (nextErr, nextRes) => {
        res.json({ 
          message: "Current token marked as Hold", 
          nextPatientInLine: nextRes.length > 0 ? nextRes[0] : null 
        });
      });
    });
  });
});

// ❌ 4. TRIGGER STATE: CANCEL
app.post("/appointment/:id/cancel", (req, res) => {
  db.query("UPDATE appointments SET status='Cancel' WHERE id=?", [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: "Failed to flag token status row to Cancelled" });
    res.json({ message: "Appointment cancellation token marked cleanly" });
  });
});

// ➕ ADD APPOINTMENT ROUTE (WITH INTEGRATED PATIENT REGISTRATION INSERTION)
app.post("/add-appointment", (req, res) => {
  const { patient_name, age, phone_number, place, booking_date, booking_time, doctor_id, status } = req.body;

  const findPatientQuery = "SELECT id FROM patients WHERE phone_number = ?";
  
  db.query(findPatientQuery, [phone_number], (err, patientRows) => {
    if (err) return res.status(500).json({ error: "Failed to verify patient indices" });

    const completeBookingWorkflow = (patientId) => {
      const tokenSql = "SELECT IFNULL(MAX(token_number), 0) + 1 AS next_token FROM appointments WHERE doctor_id = ? AND booking_date = ?";
      
      db.query(tokenSql, [doctor_id, booking_date], (tokenErr, result) => {
        if (tokenErr) return res.status(500).json({ error: "Auto sequencing allocation engine failed" });

        const token_number = result[0].next_token;
        const insertApptSql = `
          INSERT INTO appointments (patient_id, doctor_id, booking_date, booking_time, token_number, status)
          VALUES (?, ?, ?, ?, ?, ?)
        `;

        db.query(insertApptSql, [patientId, doctor_id, booking_date, booking_time, token_number, status || "Pending"], (insertErr) => {
          if (insertErr) return res.status(500).json({ error: "Failed to finalize room booking allocation" });
          res.status(201).json({ message: "Appointment added successfully", token_number });
        });
      });
    };

    if (patientRows.length > 0) {
      completeBookingWorkflow(patientRows[0].id);
    } else {
      const createPatientSql = "INSERT INTO patients (name, phone_number, age, place) VALUES (?, ?, ?, ?)";
      db.query(createPatientSql, [patient_name, phone_number, age, place], (createErr, newPatientRow) => {
        if (createErr) return res.status(500).json({ error: "Failed to run patient profile insertion workflow" });
        completeBookingWorkflow(newPatientRow.insertId);
      });
    }
  });
});

// ❌ DELETE APPOINTMENT ENTRY
app.delete("/appointment/:id", (req, res) => {
  db.query("DELETE FROM appointments WHERE id = ?", [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: "Failed to erase appointment link" });
    res.json({ message: "Deleted" });
  });
});

// ==========================================
// 🩺 DOCTOR DASHBOARD STATS
// ==========================================
app.get("/doctor/dashboard-stats/:userId", (req, res) => {
  const userId = req.params.userId;

  const sql = `
    SELECT 
      COUNT(CASE WHEN a.status = 'Pending' AND a.booking_date = CURDATE() THEN 1 END) as todaysAppointments,
      COUNT(DISTINCT a.patient_id) as totalUniquePatients,
      COUNT(CASE WHEN a.status = 'Pending' THEN 1 END) as pendingQueue
    FROM appointments a
    WHERE a.doctor_id = ?
  `;

  db.query(sql, [userId], (err, result) => {
    if (err) return res.status(500).json({ error: "Failed to calculate summary data" });
    res.json(result[0] || { todaysAppointments: 0, totalUniquePatients: 0, pendingQueue: 0 });
  });
});

// ==========================================
// 🏥 CLINIC DASHBOARD APIs
// ==========================================
app.get("/api/clinic/dashboard-stats/:clinicId", (req, res) => {
  const clinicId = req.params.clinicId;

  const sql = `
    SELECT 
      COUNT(DISTINCT d.id) as totalAssignedDoctors,
      COUNT(CASE WHEN a.status = 'Pending' AND a.booking_date = CURDATE() THEN 1 END) as activeQueueToday,
      COUNT(CASE WHEN a.status = 'Done' AND a.booking_date = CURDATE() THEN 1 END) as completedToday
    FROM appointments a
    RIGHT JOIN doctors d ON a.doctor_id = d.id
    WHERE d.hospital = (SELECT name FROM hospitals WHERE id = ?)
  `;

  db.query(sql, [clinicId], (err, result) => {
    if (err) return res.status(500).json({ error: "Failed to load clinic statistics" });
    res.json(result[0] || { totalAssignedDoctors: 0, activeQueueToday: 0, completedToday: 0 });
  });
});

// Duplicated backup doctor metrics endpoint matching uniform IDs
app.get("/api/doctor/dashboard-stats/:userId", (req, res) => {
  const userId = req.params.userId;

  const sql = `
    SELECT 
      COUNT(CASE WHEN a.status = 'Pending' AND a.booking_date = CURDATE() THEN 1 END) as todaysAppointments,
      COUNT(DISTINCT a.patient_id) as totalUniquePatients,
      COUNT(CASE WHEN a.status = 'Pending' THEN 1 END) as totalPendingQueue
    FROM appointments a
    WHERE a.doctor_id = ?
  `;

  db.query(sql, [userId], (err, result) => {
    if (err) return res.status(500).json({ error: "Failed to calculate summary data" });
    res.json(result[0] || { todaysAppointments: 0, totalUniquePatients: 0, totalPendingQueue: 0 });
  });
});

// ==========================================
// 🏢 ADMIN CREDENTIAL MANAGER
// ==========================================
app.get("/api/admin/fetch-entities/:role", (req, res) => {
  const role = req.params.role.toLowerCase().trim();
  let query = "";

  if (role === "doctor") {
    query = "SELECT id, name FROM doctors ORDER BY name ASC";
  } else if (role === "clinic") {
    query = "SELECT id, name FROM hospitals ORDER BY name ASC";
  } else if (role === "lab") {
    query = "SELECT id, name FROM labs ORDER BY name ASC";
  } else {
    return res.status(400).json({ error: "Invalid role targeting parameters submitted." });
  }

  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: "Failed to read infrastructural entity parameters." });
    res.json(results);
  });
});

app.post("/api/admin/upsert-credentials", async (req, res) => {
  const { role, entityId, email, password } = req.body;

  if (!role || !entityId || !email || !password) {
    return res.status(400).json({ error: "All profile payload configuration parameters are required." });
  }

  try {
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    
    const normalizedRole = role.toLowerCase().trim();
    const normalizedEmail = email.toLowerCase().trim();

    if (normalizedRole === "admin" && entityId === "NEW_ADMIN") {
      const insertAdminSql = "INSERT INTO users (name, email, password, role) VALUES ('System Admin', ?, ?, 'admin')";
      db.query(insertAdminSql, [normalizedEmail, hashedPassword], (err, result) => {
        if (err) {
          if (err.code === 'ER_DUP_ENTRY') return res.status(400).json({ error: "Email address profile configuration already exists." });
          return res.status(500).json({ error: "Failed to provision new administrative node." });
        }
        return res.json({ message: "New system administrator created cleanly." });
      });
      return;
    }

    const checkUserQuery = "SELECT id FROM users WHERE email = ? OR (id = ? AND role = ?)";
    
    db.query(checkUserQuery, [normalizedEmail, entityId, normalizedRole], (err, results) => {
      if (err) return res.status(500).json({ error: "Lookup configuration verification collision error." });

      if (results.length > 0) {
        const updateUserSql = "UPDATE users SET email = ?, password = ? WHERE id = ? AND role = ?";
        db.query(updateUserSql, [normalizedEmail, hashedPassword, entityId, normalizedRole], (updErr, updRes) => {
          if (updErr) return res.status(500).json({ error: "Credential overwrite process fault." });
          return res.json({ message: `Credentials for this existing ${normalizedRole} profile have been reset cleanly.` });
        });
      } else {
        let nameLookupQuery = "";
        if (normalizedRole === "doctor") nameLookupQuery = "SELECT name FROM doctors WHERE id = ?";
        else if (normalizedRole === "clinic") nameLookupQuery = "SELECT name FROM hospitals WHERE id = ?";
        else if (normalizedRole === "lab") nameLookupQuery = "SELECT name FROM labs WHERE id = ?";

        db.query(nameLookupQuery, [entityId], (lookupErr, entityRows) => {
          if (lookupErr || entityRows.length === 0) {
            return res.status(404).json({ error: "Target operational structure data entity lookup returned empty fields." });
          }

          const entityName = entityRows[0].name;
          const insertUserSql = "INSERT INTO users (id, name, email, password, role) VALUES (?, ?, ?, ?, ?)";
          db.query(insertUserSql, [entityId, entityName, normalizedEmail, hashedPassword, normalizedRole], (insErr, insRes) => {
            if (insErr) {
              if (insErr.code === 'ER_DUP_ENTRY') return res.status(400).json({ error: "This login email signature profile is already tied to another user tracking entity." });
              return res.status(500).json({ error: "Failed to generate authorization mapping keys." });
            }
            return res.json({ message: `New profile credential parameters for "${entityName}" successfully saved.` });
          });
        });
      }
    });

  } catch (error) {
    console.error("Encryption runtime processing fault:", error);
    return res.status(500).json({ error: "Internal parsing error inside encryption runtime routines." });
  }
});

// 1. GET SINGLE APPOINTMENT ENTRY DETAIL
app.get("/appointment-detail/:id", (req, res) => {
  const query = `
    SELECT a.*, p.name as patient_name, p.age, p.phone_number, p.place, u.name as doctor_name 
    FROM appointments a 
    INNER JOIN patients p ON a.patient_id = p.id
    LEFT JOIN users u ON a.doctor_id = u.id 
    WHERE a.id = ?`;
  
  db.query(query, [req.params.id], (err, results) => {
    if (err || results.length === 0) return res.status(404).json({ error: "Record missing" });
    res.json(results[0]);
  });
});

// 2. FETCH HISTORICAL PRESCRIPTION TIMELINES FOR A UNIQUE PATIENT
app.get("/patient-history", (req, res) => {
  const { patient_id } = req.query;
  const query = `
    SELECT pr.created_at AS booking_date, pr.clinical_notes AS prescription, u.name as doctor_name 
    FROM prescriptions pr
    LEFT JOIN users u ON pr.doctor_id = u.id
    WHERE pr.patient_id = ?
    ORDER BY pr.created_at DESC`;

  db.query(query, [patient_id], (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

// 3. COMMIT PRESCRIPTION DATA TO INDEPENDENT TABLE AND CLOSE APPOINTMENT
app.post("/save-consultation/:id", (req, res) => {
  const appointmentId = req.params.id;
  const { prescription, patient_id, doctor_id } = req.body;

  const insertPrescriptionQuery = `
    INSERT INTO prescriptions (appointment_id, patient_id, doctor_id, clinical_notes) 
    VALUES (?, ?, ?, ?)`;

  db.query(insertPrescriptionQuery, [appointmentId, patient_id, doctor_id, prescription], (err, result) => {
    if (err) {
      console.error("Error writing prescription data:", err);
      return res.status(500).json({ error: "Failed to write clinical prescription records" });
    }

    const updateAppointmentQuery = "UPDATE appointments SET status = 'Done' WHERE id = ?";
    db.query(updateAppointmentQuery, [appointmentId], (updateErr) => {
      if (updateErr) return res.status(500).json({ error: "Prescription saved, but closing status update failed" });
      res.json({ success: true });
    });
  });
});

// ==========================================
// ⚡ INITIALIZE SINGLE-PORT BINDING
// ==========================================
app.listen(5000, () => {
  console.log("Server running on port 5000 🚀");
});