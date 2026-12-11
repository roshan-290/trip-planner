import { Router } from "express";
import { calculateBudget, create, deleteById, getAll, getById, update } from "../services/trip.js";
import { createTripValidator, updateTripValidator } from "../validators/trip.js";

export const TRIP_ROUTER = Router();

TRIP_ROUTER.post("/", createTripValidator, async (req, res, next)=> {
   
    try{
    const trip = await create({...req.body, user: req.user});
    res.status(201).json(trip);
    }
    catch(e){
        console.log(e);
        next(e);
    }

})

TRIP_ROUTER.get("/", async (req, res, next)=> {
   
    try{
    const trip = await getAll(req.user);
    res.status(200).json(trip);
    }
    catch(e){
        console.log(e);
        next(e);
    }

})


TRIP_ROUTER.get("/:tripId", async (req, res, next)=> {
   
    try{
    const trip = await getById(req.params.tripId, req.user);
    res.status(200).json(trip);
    } 
    catch(e){
        console.log(e);
        next(e);
    }

})


TRIP_ROUTER.patch("/:tripId",updateTripValidator, async (req, res, next)=> {
   
    try{
    const trip = await update(req.params.tripId, req.body, req.user);
    res.status(200).json(trip);
    } 
    catch(e){
        console.log(e);
        next(e);
    }

})

TRIP_ROUTER.delete("/:tripId", async (req, res, next)=> {
   
    try{
    const trip = await deleteById(req.params.tripId, req.user);
    res.status(200).json(trip);
    } 
    catch(e){
        console.log(e);
        next(e);
    }

})

TRIP_ROUTER.get("/", async (req, res, next)=> {
   
    try{
    const trip = await calculateBudget(req.user);
    res.status(200).json(trip);
    } 
    catch(e){
        console.log(e);
        next(e);
    }

})
