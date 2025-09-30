const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    name: {type: String, required: true},
    email : {type: String, unique: true, required: true},
    city: {type: String, required: true},
    address: {type: String, required: true},
    password: {type: String, required: true},
},{
    timestamps : true
} );
const UserModel = mongoose.model("Users", UserSchema);
module.exports = UserModel;