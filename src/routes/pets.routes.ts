import express from "express";
import type { Router, Request, Response } from "express";
import { getPetById, getPets } from "../controllers/pets.controllers.js";
import { pleaseAuth, validateNumericId } from "../middleware/pets.middleware.js";


export const petRouter: Router = express.Router();


petRouter.get("/", getPets)
petRouter.get("/:id", pleaseAuth, validateNumericId, getPetById)