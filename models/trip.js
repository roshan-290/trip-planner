import mongoose from 'mongoose';
const expenseSchema = new mongoose.Schema(
{
    name: {
        type: String,
        required: true,
        trim: true,
    },
    amount: {
        type: Number,
        required: true,
    },
    date: {
        type: Date,
        default: Date.now,
    }
}
)

const budgetSchema = new mongoose.Schema(
    {
        total: {
            type: Number,
            required: true,
        },
        spent: {
            type: Number,
            default: 0,
        },
        expenses: [expenseSchema],
    }
)

const tripSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },
        description: {
            type: String,
            trim: true,
        },
        startDate: {
            type: Date,
            required: true,
        },
        endDate: {
            type: Date,
            required: true,
        },
        destinations: [
            {
                type: String,
                required: true,
            }
        ],
        budget: budgetSchema,
        user: {
            type: mongoose.Schema.Types.ObjectId,
        },
        collaborators: [
            {
                type: mongoose.Schema.Types.ObjectId,
                required: true,
            }
        ],
        files: [
            {
                type: String,
            }
        ]

    },
    {
        timesstamps: true,
    }
)

const Trip = mongoose.model("Trip", tripSchema );

export default Trip;
