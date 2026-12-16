import { verifyToken } from "../config/JWT.JS";

const publicRoutes = [ '/auth/login', '/auth/register'];

export const authMiddleware = async (req, res, next) => {

    if(publicRoutes.includes(req.path)){
        next();
    }


        const [ type, token ] = req.headers.authorization?.split(" ");

        if( !token || type !== "Bearer" ){
            return res.status(401).json({message: "Unauthorized"});
        }

        const userId = await verifyToken(token);

        req.userId = userId;

        next();

    }