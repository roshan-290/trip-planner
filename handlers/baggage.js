import { Router } from "express";
import { createBaggageValidator } from "../validators/baggage.js";
import { create, getAll } from "../services/baggage.js";

BAGGAGE_ROUTER = Router();

BAGGAGE_ROUTER.post("/:tripId", createBaggageValidator, 
    async (req, res, next) => {

        try{
            const baggage = await create(req.body, req.user, req.params.tripId);

            res.status(201).json(baggage);
        }catch(e){
            console.log(e);
            next(e);
        }
    })

BAGGAGE_ROUTER.get("/:tripId", async (req, res, next) => {

        try{
            const baggage = await getAll(req.user, req.params.tripId);

            res.status(200).json(baggage);
        }catch(e){
            console.log(e);
            next(e);
        }
        
    })