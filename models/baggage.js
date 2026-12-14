const baggageSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true
    },
    packed:{
        type:Boolean,
        default:false
    },
    quantity:{
        type:Number,
        required:true,
    },
    trip: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Trip',
        required: true
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
},
{
    timestamps:true,
}
)

const Baggage = mongoose.model('Baggage', baggageSchema);

export default Baggage;
