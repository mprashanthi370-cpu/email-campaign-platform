const express = require("express");

const cors = require("cors");

require("dotenv").config();


// =========================================
// IMPORT ROUTES
// =========================================

const authRoutes = require("./routes/authRoutes");

const contactRoutes = require("./routes/contactRoutes");

const templateRoutes = require("./routes/templateRoutes");

const campaignRoutes = require("./routes/campaignRoutes");

const listRoutes = require("./routes/listRoutes");

const segmentRoutes = require("./routes/segmentRoutes");





// =========================================
// CREATE EXPRESS APP
// =========================================

const app = express();


// =========================================
// MIDDLEWARE
// =========================================

app.use(cors());

app.use(express.json());


// =========================================
// TEST ROUTE
// =========================================

app.get("/", (req, res) => {

  res.send("Backend Running");

});


// =========================================
// AUTH ROUTES
// =========================================

app.use("/api/auth", authRoutes);


// =========================================
// CONTACT ROUTES
// =========================================

app.use("/api", contactRoutes);


// =========================================
// TEMPLATE ROUTES
// =========================================

app.use("/api", templateRoutes);
 
// =========================================
// CAMPAIGN ROUTES
// =========================================  

app.use("/api/campaigns", campaignRoutes);

// =========================================
// LIST ROUTES
// =========================================

app.use("/api/lists", listRoutes);

// =========================================
// SEGMENT ROUTES
// =========================================

app.use("/api/segments", segmentRoutes);

// =========================================
// SERVER
// =========================================

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {

  console.log(`Server running on port ${PORT}`);

});