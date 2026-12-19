import { Router } from "express";
import { acceptInvitation, calculateBudget, create, deleteById, getAll, getById, inviteCollaborator, update, uploadFile } from "../services/trip.js";
import { createTripValidator, updateTripValidator } from "../validators/trip.js";

export const TRIP_ROUTER = Router();

const multipartUpload = multer({Storage: multer.memoryStorage() });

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

TRIP_ROUTER.get("/budget", async (req, res, next)=> {
   
    try{
    const trip = await calculateBudget(req.user);
    res.status(200).json(trip);
    } 
    catch(e){
        console.log(e);
        next(e);
    }

})

TRIP_ROUTER.post("/:tripId/invite", async (req, res, next)=> {
   
    try{
    const trip = await inviteCollaborator(req.params.tripId, req.user, req.body.collaboratorEmail);
    res.status(200).json(trip);
    } 
    catch(e){
        console.log(e);
        next(e);
    }

})

TRIP_ROUTER.post("/:tripId/accept", async (req, res, next)=> {
   
    try{
    const trip = await acceptInvitation(req.body.token, req.user);
    res.status(200).json(trip);
    } 
    catch(e){
        console.log(e);
        next(e);
    }

})

TRIP_ROUTER.post("/:tripId/files", multipartUpload.single("file"), async (req, res, next)=> {
   
    try{
    const trip = await uploadFile(req.params.tripId, req.user, req.file);
    res.status(201).json(trip);
    } 
    catch(e){
        console.log(e);
        next(e);
    }

})