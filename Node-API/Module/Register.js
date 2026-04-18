const mongoose = require('mongoose');
const Schema = mongoose.Schema;


const registerSchema = new Schema({
  
  fullName: String,
  email: {
    type:String,
    unique:true
},
  password:String
});

const Register = mongoose.model('register', registerSchema);
module.exports = Register