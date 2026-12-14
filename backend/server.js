const express = require("express");
const mysql = require("mysql2/promise")

const app = express();
const port = 6000;

app.get("/", (req, res) => {
    res.json({
        message: "Welcome to simple app"
    })
})

app.get("/health", (req, res) => {
    res.json({
        status: "ok"
    })
})

app.listen(port, "0.0.0.0", () => {
    console.log(`Backend running on port ${port}`);
})