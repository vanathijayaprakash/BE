const express = require("express");
const app = express();
app.use((req, res, next) => {
    console.log("Middleware Executed");
    next();
});
app.get("/", (req, res) => {
    res.send("Welcome to the Home Page");
});
app.listen(3000);              