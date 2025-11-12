import express from 'express'; // after import is variable 
import connectDB from '../config/db.js';  
import authRoutes from '../routes/auth.routes.js'
import bookRoutes from '../routes/book.routes.js'
import orderRoutes from '../routes/order.routes.js'
import aiRoutes from "../routes/ai.routes.js"

const app = express(); // will act as server

app.use(express.json()); // data from postman in json format is converted into js and to acess data of the client from backend
connectDB()

const PORT = 3000; // port to interract with client and server

app.get('/',(req, res)=>{
    res.send("Bookstore API is running!!")
})

app.use("/api/auth", authRoutes)  // mounting the routes used in testing api
app.use("/api/books", bookRoutes)
app.use("/api/order", orderRoutes)
app.use("/api/ai", aiRoutes)


app.listen(PORT, ()=>{ // listen method help in staring the server two parameters port & callback
 console.log(`Server is running at ${PORT}`);
})

