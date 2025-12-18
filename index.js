const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const mysql = require("mysql2"); 
const md5 = require("md5");      


const app = express();
const PORT = 3000;

// Middlewares
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));



// Database connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "workshop_db"
});

db.connect((err) => {
  if (err) {
    console.error("DB connection failed:", err);
  } else {
    console.log("Connected to MySQL ✅");
  }
});



// Test route
app.get("/", cors() , async (req, res) => {
  res.send(" This server is running !🚀");
});


// POST /login route
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Email and password are required"
    });
  }

  const hashedPassword = md5(password); // 🔐 تشفير الباسورد

  const query = "SELECT * FROM users WHERE email = ?";

  db.query(query, [email], (err, results) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: "Database error"
      });
    }

    if (results.length === 0) {
      return res.json({
        success: false,
        message: "User not found"
      });
    }

    const user = results[0];

    if (user.password === hashedPassword) {
      return res.json({
        success: true,
        message: "Login successful"
      });
    } else {
      return res.json({
        success: false,
        message: "Wrong password"
      });
    }
  });
});




// Start server
app.listen(PORT, () => {
  console.log(`We're listening to the server on http://localhost:${PORT}`);
});
