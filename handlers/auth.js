import { Router } from "express";
import { createUserValidator } from "../validators/user.js";
import { getProfile, login, register } from "../services/auth.js";

export const AUTH_ROUTER = Router();

AUTH_ROUTER.post("/login", async (req, res, next)=> {
   
    try{
    const user = await login(req.body);
    res.status(201).json(user);
    }
    catch(e){
        console.log(e);
        next(e);
    }

})

AUTH_ROUTER.post("/register", createUserValidator, async (req, res, next)=> {
   
    try{
    const user = await register(req.body);
    res.status(201).json(user);
    }
    catch(e){
        console.log(e);
        next(e);
    }

})

AUTH_ROUTER.get("/profile", createUserValidator, async (req, res, next)=> {
   
    try{
    const user = await getProfile(req.user);
    res.status(201).json(user);
    }
    catch(e){
        console.log(e);
        next(e);
    }

})


