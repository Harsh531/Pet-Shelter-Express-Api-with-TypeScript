import express from "express";
import cors from "cors";
import { petRouter } from "./routes/pets.routes.js";
const app = express();
const PORT = 8000;
app.use(cors());
app.use("/pets", petRouter);
app.use((req, res) => {
    res.status(404).json({ message: "No route found" });
});
app.listen(PORT, () => {
    console.log("Server running on port: ", PORT);
});
