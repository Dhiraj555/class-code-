const mongoose = require("mongoose");
const bcrypt = require("bcryptjs")

const userSchema = new mongoose.Schema({
    name: {
        type: String,
    required: [true,"Please Enter your name"],
    },
    email: {
        type:String,
        required: [true, "Please Inster your email"],
        unique: true,
        match:[
         /^\w+([\.-]?\w+)@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
         "Please enter the valied email"
        ],
    },
    password:{
        type: String,
        required: [true,"please enter the passwords"],
        minLength:6,
        maxLength:15,
    },
    isAdmin:{
        type: Boolean,
        default: false,
    }  ,

},
{timestamps: true}
);

// Encrypt the passwords before saving the pass into database
userSchema.pre("save", async function(next){
    if(!this.isModified("password")){
        return next();
    }
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password,salt)
    next();
});


//Compare passwords for login
userSchema.methods.matchPassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword,this.password)
};

module.exports = mongoose.model("User", userSchema);