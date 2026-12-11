// Donna Mae V. Yaun BSIT B1

// importing necessary modules
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const PORT = process.env.PORT 

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
    res.status(200).json({
        status: 'OK',
        message: "SIA donna Middleware Operational",
        timestamp: new Date().toISOSting(),
    });
});
app.listen(PORT, () =>
    console.log(`Yaun's Server is running in PORT $(PORT)`),
);

