const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(cors()); // Enable CORS
app.use(bodyParser.json());

// MongoDB connection
mongoose.connect("mongodb://localhost:27017/companyDB", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Schema
const companySchema = new mongoose.Schema({
  name: String,
  founded: Date,
  location: String,
});

const Company = mongoose.model("Company", companySchema);

// ➤ Get all companies
app.get("/companies", async (req, res) => {
  const companies = await Company.find();
  res.json(companies);
});

// ➤ Add a company
app.post("/companies", async (req, res) => {
  try {
    console.log("📩 Received body:", req.body); // debug log

    const { name, founded, location } = req.body;
    const company = new Company({ name, founded, location });
    await company.save();
    res.status(201).json(company);
  } catch (err) {
    console.error("❌ Error adding company:", err);
    res.status(500).json({ error: "Failed to add company" });
  }
});


// ➤ Remove a company by ID
app.delete("/companies/:id", async (req, res) => {
  try {
    const deleted = await Company.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Company not found" });
    res.json({ message: "Company removed successfully" });
  } catch (err) {
    res.status(400).json({ error: "Invalid ID" });
  }
});

// Start server
const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));

app.get('/', (req, res) => {
  res.send('✅ CompanyDB API is running successfully!');
});

