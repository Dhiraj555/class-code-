const express = require('express');
const router = express.Router();
const Car = require('../models/Car');

// Create a new Car
router.post('/', async (req, res) => {
    try {
        const car = await Car.create(req.body);
        res.status(201).json(car);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Get all Cars (Read)
router.get('/', async (req, res) => {    
    try {
        const cars = await Car.find({});
        res.json(cars);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch cars" });
    }
});

// Get single Car by ID
router.get("/:id", async (req, res) => {
    try {
        const car = await Car.findById(req.params.id);
        if (!car) {
            return res.status(404).json({ error: "Car Not Found!" });
        }
        res.json(car);
    } catch (error) {
        res.status(400).json({ error: "Invalid ID!" });
    }
});

module.exports = router;






// const express = require('express');
// const router = express.Router();
// const Car = require('../models/Car')

// //Create a new Car
// router.post('/', async(req,res)=>{
// try {
//     const car = await Car.create(req.body);
//     res.status(201).send(car);
// } catch (error) {
//     res.status(400).json({error: error.massage})
// }
// })

// //Get All Car(Read)
// router.get('/', async (res,req)=>{
//    try {
//      const car = await Car.find({});
//     res.json(car);
//    } catch (error) {
//     res.status(500).json({error:"Faild to fatch car"})
//    }
// });

// //Get Singel User ID
// router.get("/:id",async(req,res)=>{
//     try {
//         const car = await Car.findById(req.params.id);
//         if(!car){
//             return res.status(404).json({error:"Car Not Found!"})
//         }
//         res.json(car)
//     } catch (error) {
//         res.status(400).json({error:"Invalid ID!"})
//     }
// })

// module.exports = router;