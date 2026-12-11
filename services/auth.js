import { compare } from "bcrypt";
import { create, getByEmail } from "./user.js"

export const login = async (username, password) => {
    const result = await getByEmail(Data.email);

    const check = await compare(data.password, result.password);

    if(!check) {
        throw new UnauthorizedError("Invalid credentials.");
    }

const token = await generateToken({userId: result._id, email: result.email});

return token;

}

export const register = async (data) => {
    const result = await create(data);

    const { password, ...user} = result.toObject();

    const token = await generateToken({userId: result._id, email: result.email});

    return token;
}

export const getProfile = async (id) => {
    const result = await getById(id);

    return result;
}