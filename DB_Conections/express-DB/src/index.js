
require ('dotenv').config();
const express = require("express");
const mongoose = require("mongoose");
const carRouter = require('./routes/Cars')

const app = express();
app.use(express.json());

app.use('/api/cars', carRouter);

const PORT = process.env.PORT || 3000;

async function start(){
    try {
        await mongoose.connect(process.env.MONGO_URI)// it use to cannect mongoDB
        console.log("MongoDB Conected Successfully!!")
        app.listen(PORT, ()=> console.log(`server running at http://127.0.0.1:${PORT}`));
    } catch (error) {
        console.error(`Faild to connect with MongoDB`,error);
        process.exit(1);
    }
}
start();