import { Router } from "express";
import { asyncHandler } from "utils/catch-async";
import * as usersController from "../controllers/users.controllers";

const router = Router();

router.get("/", asyncHandler(usersController.getUsers));

export default router;
