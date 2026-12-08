import { hash } from "bcrypt";
import mongoose from "mongoose";
import { name } from "nodemailer/lib/package-info.js";

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
            unique: true,
            lowercase: true,
            
        },
        email: {
            type: String,
            required: true,
            trim: true,
            unique: true,
            lowercase: true,
        },
        password: {
            type: String,
            required: true,
        },
        address: {
            type: String,
        }
    },
    {
        timestamps: true,
    }
);

userSchema.pre("save", async function(){
    if(this.isModified("password")){
        this.password = await hash(this.password, 10);
    }
})

userSchema.pre("findByIdAndUpdate", async function(){
    if(this.getUpdate().isModifid("password")){
        this.getUpdate().password = await hash(this.getUpdate().password, 10);
    }
})

const User = mongoose.model("User", userSchema);

export default User;