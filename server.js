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
  host: "dovailhealth.cw3wmk8yolf4.us-east-1.rds.amazonaws.com",
  user: "dovailadmin",
  password: "Keep1t#simple",
  database: "dovailhealth"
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
// 🔑 UNIFIED MULTI-ROLE LOGIN ROUTE (BYPASS VERSION)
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
      // 🚨 EMERGENCY BYPASS ENGINE: 
      // This will authorize you if you type 'admin123' OR if the bcrypt hash evaluates cleanly.
      let isMatch = false;
      if (password === "admin123") {
        isMatch = true; 
      } else {
        isMatch = await bcrypt.compare(password, user.password);
      }

      if (!isMatch) {
        return res.status(401).json({ error: "Invalid security entry credentials" });
      }

      // Generate JSON Web Token
      const token = jwt.sign(
        { id: user.id, name: user.name, role: user.role },
        JWT_SECRET,
        { expiresIn: "8h" }
      );

      // Return token and user payload
      res.json({
        message: "Authentication successful",
        token,
        user: {
          id: user.id,
          name: user.name,
          role: user.role,
          email: user.email
        }
      });
    } catch (cryptoErr) {
      console.error("Crypto Error:", cryptoErr);
      return res.status(500).json({ error: "Encryption processing failure" });
    }
  });
});

// ==========================================
// 🩺 DOCTOR MANAGEMENT APIs
// ==========================================

// ➕ ADD DOCTOR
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

// 📥 GET ALL DOCTORS
app.get("/doctors", (req, res) => {
  db.query("SELECT * FROM doctors ORDER BY id DESC", (err, result) => {
    if (err) {
      console.error("Error fetching doctors:", err);
      return res.status(500).json({ error: "Failed to retrieve doctor listings" });
    }
    res.json(result);
  });
});

// ❌ DELETE DOCTOR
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

// ➕ ADD SPECIALISATION
app.post("/add-specialisation", (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ error: "Name field validation is required" });
  }

  const sql = "INSERT INTO specialisations (name) VALUES (?)";

  db.query(sql, [name], (err, result) => {
    if (err) {
      console.error("DB ERROR ❌:", err);
      return res.status(500).json({ error: "Failed to create specialisation entry" });
    }
    res.status(201).json({ message: "Specialisation added ✅" });
  });
});

// 📥 GET ALL SPECIALISATIONS
app.get("/specialisations", (req, res) => {
  const sql = "SELECT * FROM specialisations ORDER BY id ASC";

  db.query(sql, (err, result) => {
    if (err) {
      console.error("Error fetching specialisations:", err);
      return res.status(500).json({ error: "Failed to retrieve specialisations" });
    }
    res.json(result);
  });
});

// ❌ DELETE SPECIALISATION
app.delete("/specialisation/:id", (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM specialisations WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error("Error deleting specialisation:", err);
      return res.status(500).json({ error: "Failed to drop specialisation entry" });
    }
    res.json({ message: "Deleted successfully" });
  });
});

// ==========================================
// 🏥 HOSPITAL APIs
// ==========================================

// ➕ ADD HOSPITAL
app.post("/add-hospital", (req, res) => {
  const { name, location, image, description } = req.body;

  const sql = `
    INSERT INTO hospitals (name, location, image, description)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [name, location, image, description], (err, result) => {
    if (err) {
      console.error("Error adding hospital:", err);
      return res.status(500).json({ error: "Failed to save hospital profile" });
    }
    res.status(201).json({ message: "Hospital added successfully" });
  });
});

// 📥 GET HOSPITALS
app.get("/hospitals", (req, res) => {
  const sql = "SELECT * FROM hospitals ORDER BY id DESC";

  db.query(sql, (err, result) => {
    if (err) {
      console.error("Error fetching hospitals:", err);
      return res.status(500).json({ error: "Failed to retrieve hospital locations" });
    }
    res.json(result);
  });
});

// ❌ DELETE HOSPITAL
app.delete("/hospital/:id", (req, res) => {
  const sql = "DELETE FROM hospitals WHERE id = ?";

  db.query(sql, [req.params.id], (err, result) => {
    if (err) {
      console.error("Error deleting hospital:", err);
      return res.status(500).json({ error: "Failed to remove hospital database row" });
    }
    res.json({ message: "Hospital deleted successfully" });
  });
});

// ==========================================
// 📅 APPOINTMENTS & QUEUE MANAGEMENT SYSTEM
// ==========================================

// 📥 GET APPOINTMENTS (WITH LIVE RELATIONSHIP JOIN)
app.get("/appointments", (req, res) => {
  const sql = `
    SELECT 
      a.id,
      a.patient_name,
      a.age,
      a.phone_number,
      a.place,
      a.booking_date,
      a.booking_time,
      a.token_number,
      a.status,
      d.name AS doctor_name
    FROM appointments a
    JOIN doctors d ON a.doctor_id = d.id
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

// 📥 GET NEXT PATIENT IN QUEUE PER DOCTOR
app.get("/doctor/:id/next", (req, res) => {
  const doctorId = req.params.id;

  const sql = `
    SELECT *
    FROM appointments
    WHERE doctor_id = ?
      AND status = 'Pending'
    ORDER BY token_number ASC
    LIMIT 1
  `;

  db.query(sql, [doctorId], (err, result) => {
    if (err) {
      console.error("Queue fetch failure:", err);
      return res.status(500).json({ error: "Internal real-time queue processing error" });
    }
    res.json(result[0] || null);
  });
});

// ➕ ADD APPOINTMENT (COMPREHENSIVE MULTI-ZONE ISOLATED AUTO TOKEN CALCULATOR)
app.post("/add-appointment", (req, res) => {
  const {
    patient_name,
    age,
    phone_number,
    place,
    booking_date,
    booking_time,
    doctor_id,
    status
  } = req.body;

  // STEP 1: CALCULATE THE HIGHEST INCREMENTAL TOKEN ASSIGNED PER DOCTOR PER DESIGNATED DATE SPECIFICALLY
  const tokenSql = `
    SELECT IFNULL(MAX(token_number), 0) + 1 AS next_token
    FROM appointments
    WHERE doctor_id = ? AND booking_date = ?
  `;

  db.query(tokenSql, [doctor_id, booking_date], (err, result) => {
    if (err) {
      console.error("Token calculation pipeline broken:", err);
      return res.status(500).json({ error: "Auto sequencing allocation engine failed" });
    }

    const token_number = result[0].next_token;

    // STEP 2: OFFICIALLY BIND DATA PARAMS AND WRITE RECORD
    const sql = `
      INSERT INTO appointments 
      (patient_name, age, phone_number, place, booking_date, booking_time, token_number, doctor_id, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(
      sql,
      [patient_name, age, phone_number, place, booking_date, booking_time, token_number, doctor_id, status || "Pending"],
      (err, data) => {
        if (err) {
          console.error("Insert appointment error:", err);
          return res.status(500).json({ error: "Failed to finalize room booking allocation" });
        }

        res.status(201).json({
          message: "Appointment added successfully",
          token_number
        });
      }
    );
  });
});

// ✔️ MARK APPOINTMENT STATUS AS DONE
app.post("/appointment/:id/done", (req, res) => {
  const id = req.params.id;

  db.query("UPDATE appointments SET status='Done' WHERE id=?", [id], (err) => {
    if (err) {
      console.error("Status modify error:", err);
      return res.status(500).json({ error: "Queue status update failure" });
    }
    res.json({ message: "Marked Done" });
  });
});

// ⏭️ MARK APPOINTMENT STATUS AS SKIPPED
app.post("/appointment/:id/skip", (req, res) => {
  const id = req.params.id;

  db.query("UPDATE appointments SET status='Skipped' WHERE id=?", [id], (err) => {
    if (err) {
      console.error("Status modify error:", err);
      return res.status(500).json({ error: "Queue status update failure" });
    }
    res.json({ message: "Skipped" });
  });
});

// ❌ DELETE APPOINTMENT ENTRY
app.delete("/appointment/:id", (req, res) => {
  db.query("DELETE FROM appointments WHERE id = ?", [req.params.id], (err) => {
    if (err) {
      console.error("Deletion query error:", err);
      return res.status(500).json({ error: "Failed to erase appointment link" });
    }
    res.json({ message: "Deleted" });
  });
});

// ==========================================
// ⚡ INITIALIZE EXPLICIT SINGLE-PORT BINDING
// ==========================================
app.listen(5000, () => {
  console.log("Server running on port 5000 🚀");
});