import { Router } from "express";


const HANDLERS = Router();

HANDLERS.use("/users", USER_ROUTER );

export default HANDLERS;

