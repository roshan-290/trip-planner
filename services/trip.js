import cloudinary from "../config/cloudinary.js";
import { generateToken, verifyToken } from "../config/jwt.js";
import transporter from "../config/mail.js";
import { NotFoundError } from "../erros/notFound.js";
import { ValidationError } from "../erros/validation.js";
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

export const inviteCollaborator = async (tripId, userId, collaboratorEmail) => {

    const trip = await getById(tripId, userId);

    if ( trip.collaborators.includes(collaboratorEmail) ){
        throw new ConflictError("User already a collaborator")
    }

    const token = generateToken({trip: trip._id, mail: collaboratorEmail})

    const subject = `Invitation to join Trip ${trip.title} - Trip Planner`;

    const body = `Click the link to join: http://localhost:3000/trips/${trip._id}invite?token=${token}`

    await transporter.sendMail({
        from: process.env.SMTP_USER,
        to: collaboratorEmail,
        subject,
        html: body,
    });

    return {message: "Mail sent successfully"};
}

export const acceptInvitation = async (token, userId) => {

    const tripId = await verifyToken(token);

    const trip = await Trip.findById(tripId);

    trip.collaborators.push(userId);
    await trip.save();

    return { message: "Invitation accepted successfully"}

}

export const uploadFile = async (tripId, userId, data) => {
    const trip = await getById(tripId, userId);

    if ( ! data.buffer){
        throw new ValidationError("A file or photo is required");
    }

    let result;

    try{
        const fileData = `data:${data.mimetype}; base64,${data.buffer.toString("base64")}`;

        result = await cloudinary.v2.uploader.upload(fileData, {
            resource_type: "auto"
        }
        )
    }catch(error){
        throw new Error("Cloudinary failed to upload");
    }

    trip.files.push(result.secure_url);

    await trip.save();

}

