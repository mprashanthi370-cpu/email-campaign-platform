const express = require("express");
const cors = require("cors");

const app = express();


// =========================================
// MIDDLEWARE
// =========================================

app.use(cors());

app.use(express.json());


// =========================================
// ROUTES
// =========================================

const contactRoutes = require("./routes/contactRoutes");

const campaignRoutes = require("./routes/campaignRoutes");

app.use("/api/contacts", contactRoutes);

app.use("/api/campaigns", campaignRoutes);


// =========================================
// DEFAULT ROUTE
// =========================================

app.get("/", (req, res) => {

  res.json({
    message: "Email Campaign Platform API Running",
  });

});


// =========================================
// SERVER
// =========================================

const PORT = process.env.PORT || 5002;

app.listen(PORT, () => {

  console.log(`Server running on port ${PORT}`);

});