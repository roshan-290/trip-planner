import { sign, verify } from "jsonwebtoken"

export const generateToken = async (data) => {
    const token = await sign(data, process.env.JWT_SECRET_KEY, {expiresIn: process.env.JWT_EXPIRES_IN});

    return token;
}

export const verifyToken = async (token) => {
    const data = await verify(token, process.env.JWT_SECRET_KEY);

    return decoded.userId;
}