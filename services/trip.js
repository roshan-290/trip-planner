import Trip from "../models/trip.js";

export const create = async (data) => {
    const result = await Trip.create(data);

    return result;
}

export const getAll = async (userId) => {
    const result = await Trip.find(
    { $or: [{user: userId}, {collaborators: userId}] }
    );
    
    return result;
}

export const getById = async (id) => {
    const result = await Trip.findOne(
        { _id: id },
        { $or: [{user: userId}, {collaborators: userId}] }
    );

    if (!result) {
        throw new NotFoundError("Trip not found.");
    }

    return result;
}

export const update = async (id, data, userId) => {
    const result = await Trip.findOneAndUpdate(
        {_id: id, user: userId},
        data,
    );

    if(!result) {
        throw new NotFoundError("Trip not found.");
    }

    return result;
}

export const deleteById = async (id, userId) => {
    const result = await Trip.findOneAndDelete(
        {_id: id, user: userId}
    );
    if (!result) {
        throw new NotFoundError("Trip not found.");
    }

    return result;
};

export const calculateBudget = async (userId) => {
    const result = await Trip.find({user: userId});

    let total = 0;
    let spent = 0;

    result.forEach((trip) => {
        total = total + trip.budget.total;
        spent = spent + trip.budget.spent;
    });

    return {total, spent};
}