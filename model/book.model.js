import mongoose from "mongoose"; //package used for integrating mongodb and node.js


const bookSchema = new mongoose.Schema({   // to make book schema
    title : {
        type : String,
        required : true
    },
     author : {
        type : String,
        required : true
    },
     price : {
        type : Number,
        required : true
    },
    desc : {
        type : String,
        required : true
    },
     stock : {
        type : Number,
        required : true
    },
     language : {
        type : String,
        required : true
    },
     imageUrl : {
        type : String
    }
}) 
//model
const Book = new mongoose.model('Book', bookSchema)  // model always in capital also pass the model name, schema name
export default Book;

