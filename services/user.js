import User from "../models/user"


export const create = async (data) => {
    const result = await User.create(data);

    const { password, ...user} = result.toObject();

    return user;
}