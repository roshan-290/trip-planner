import { Router } from "express";
import { create } from "../services/trip";
import { createTripValidator } from "../validators/trip";

export const TRIP_ROUTER = Router();

USER_ROUTER.post("/", createTripValidator, async (req, res, next)=> {
   
    try{
    const trip = await create({...req.body, user: req.user});
    res.status(201).json(trip);
    }
    catch(e){
        console.log(e);
        next(e);
    }

})