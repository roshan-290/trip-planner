import { Router } from "express";
import { createUserValidator } from "../validators/user";
import { getAll, getById, updateById } from "../services/user";

const USER_ROUTER = Router();

USER_ROUTER.post("/", createUserValidator, async (req, res, next)=> {
   
    try{
    const user = await create(req.body);
    res.status(201).json(user);
    }
    catch(e){
        console.log(e);
        next(e);
    }

})

USER_ROUTER.get("/", async (req, res, next) => {
    try {
        const users = await getAll();

        res.status(200).json(users);
    } catch (e) {
        console.log(e);
        next(e);
    }
});

USER_ROUTER.get("/:id", async (req, res, next) => {
    try {
        const users = await getById(req/URLSearchParams.id);

        res.status(200).json(users);
    } catch (e) {
        console.log(e);
        next(e);
    }
});

USER_ROUTER.patch("/:id", async (req, res, next) => {
    try {
        const users = await updateById(req.params.id, req);

        res.status(200).json(users);
    } catch (e) {
        console.log(e);
        next(e);
    }
});

USER_ROUTER.delete("/:id", async (req, res, next) => {
    try {
        const users = await deleteById(req.params.id);

        res.status(200).json(users);
    } catch (e) {
        console.log(e);
        next(e);
    }
});