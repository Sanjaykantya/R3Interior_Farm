import express from "express";
const app = express();
const port = process.env.PORT || 5000;

app.get("/api/health", (req, res) => {
    console.log("Health check hit!");
    res.json({ status: "ok" });
});

app.use((req, res) => {
    console.log(`Other request hit: ${req.path}`);
    res.send("Debug server is running");
});

app.listen(port, "0.0.0.0", () => {
    console.log(`Debug server listening on port ${port}`);
});
