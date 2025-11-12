import mongoose, { Types } from "mongoose";

const orderSchema = new mongoose.Schema({   // to make user schema
    user : {
        type : mongoose.Schema.Types.ObjectId,
        required : true,
        ref : 'User'
    },
     book : [{
        type : mongoose.Schema.Types.ObjectId,
        required : true,
        ref : 'Book'
    }],
     totalPrice : {
        type : Number,
        required : true
    },
    status : {
        type : String,
        enum : ["placed", "shift", "delivered", "cancelled"],
       default : "placed"
    }
}) 

const Order = new mongoose.model('Order', orderSchema)  // model always in capital also pass the model name, schema name
export default Order;

