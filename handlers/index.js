import { Router } from "express";
import { USER_ROUTER } from "./user.js";


const HANDLERS = Router();

HANDLERS.use("/users", USER_ROUTER );
HANDLERS.use("/trips", TRIP_ROUTER );

export default HANDLERS;

