const express = require("express");
const f2 = require("./routes/f2");

const app = express();
const PORT = 3001;

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        status: "success",
        message: "Motorsport Quiz API is running!"
    });
});

app.get("/api/f2/status", (req, res) => {
    res.json(f2.getF2Status());
});

app.get("/api/f2/calendar/:year", (req, res) => {
    res.json(f2.getF2Calendar(req.params.year));
});

app.get("/api/f2/schedule/:year", (req, res) => {
    res.json(f2.getF2Schedule(req.params.year));
});

app.get("/api/f2/schedule/:year/:round", (req, res) => {
    res.json(f2.getF2Schedule(req.params.year, req.params.round));
});

app.listen(PORT, () => {
    console.log(`Motorsport Quiz API running on port ${PORT}`);
});
