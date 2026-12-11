import jwt from "jsonwebtoken"

export const generateToken = async (data) => {
    const token = await jwt.sign(data, process.env.JWT_SECRET_KEY, {expiresIn: process.env.JWT_EXPIRES_IN});

    return token;
}

export const verifyToken = async (token) => {
    const data = await jwt.verify(token, process.env.JWT_SECRET_KEY);

    return decoded.userId;
}