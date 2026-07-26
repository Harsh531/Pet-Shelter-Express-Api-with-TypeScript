import express from "express";
import type { Express, Request, Response } from "express"
import cors from "cors"

import { petRouter } from "./routes/pets.routes.js";

const app: Express = express();
const PORT = 8000;

app.use(cors())

app.use("/pets", petRouter);


app.use((req: Request, res: Response<{ message: string }>): void => {
    res.status(404).json({ message: "No route found" })
})

app.listen(PORT, (): void => {
    console.log("Server running on port: ", PORT)
})