const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        require: true,
        unique: true,
        trim: true
    },
    password:{
        type: String,
        require: true
    },
    role:{
        type: String,
        enum: ["admin", "staff", "manager"],
        default: "staff"
    }
},{
    timestamps: true
});

//Hash password before saving
userSchema.pre("save", async function(next){
    if(!this.isModified("password")) return next();
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
   
});

//Compare password method
userSchema.methods.comparePassword = async function(password){
    return await bcrypt.compare(password, this.password);
};

module.exports = mongoose.model("User", userSchema);