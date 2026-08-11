const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors")
const connectDB = require('./config/db');


const app = express();
dotenv.config();

// Connect to DB
connectDB();

// Middleware
app.use(express.json());
app.use(cors());

// Route
app.get('/', (requ,res)=>{
    res.send("API is Running...");
});

// Start The Server
const PORT = process.env.PORT || 5000;
app.listen(PORT,()=> console.log(`Server runnig on port ${PORT}`))