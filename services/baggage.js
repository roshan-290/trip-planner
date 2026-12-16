import { NotFoundError } from "../erros/notFound";
import Baggage from "../models/baggage.js"
import { getById } from "./trip.js";

export const create = async (data, userId, tripId,) => {

    await getById(tripId, userId);

    const result = await Baggage.create({...data, user: userId, trip: tripId});

    return result;
}

export const getAll = async (userId, tripId) => {
    const result = await Baggage.find({trip: tripId, user: userId});
}

export const getById = async (id, userId) => {
    const result = await Baggage.findOne({_id: id, user: userId});

    if( !result ){
        throw new NotFoundError("Baggage not found");
    }

    return result;
}

export const update = async (id, userId, data) => {
    const result = await Baggage.findOneAndUpdate({_id: id, user: userId}, data );

    if ( !result ){
        throw new NotFoundError("Baggage not found while updating");
    }

    return result;
}

export const deleteById = async (id, userId) => {
    const result = await Baggage.findOneAndDelete({_id: id, user: userId})

        if ( !result ){
        throw new NotFoundError("Baggage not found while deleting");
    }

    return result;
}

}