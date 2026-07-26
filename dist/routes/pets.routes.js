import express from "express";
import { getPetById, getPets } from "../controllers/pets.controllers.js";
import { pleaseAuth, validateNumericId } from "../middleware/pets.middleware.js";
export const petRouter = express.Router();
petRouter.get("/", getPets);
petRouter.get("/:id", pleaseAuth, validateNumericId, getPetById);
