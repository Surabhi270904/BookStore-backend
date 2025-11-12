import mongoose from "mongoose";
import bcrypt from "bcrypt"; //used for hashing the password

const userSchema = new mongoose.Schema({   // to make user schema
    username : {
        type : String,
        required : true,
        trim : true
    },
     email : {
        type : String,
        required : true,
        trim : true,
        unique : true,
    },
     password : {
        type : String,
        required : true,
        trim : true,
        minlength : 6
    },
    role : {
        type : String,
        enum : ["admin", "user"],
        default : "user"
    },
    orders : [{
        type : mongoose.Schema.Types.ObjectId,
        ref : "Order"
    }]
}) 

userSchema.pre("save", async function (next) { // after the schema this should run hence pre
   this.password = await bcrypt.hash(this.password,10 )  // password will be hashed and stored in password
})

userSchema.methods.matchPassword = async function (password) {  //to check if the hashed pass in database and the incoming password are same
return bcrypt.compare(password, this.password); 
}; 

const User = new mongoose.model('User', userSchema)  // model always in capital also pass the model name, schema name
export default User;

