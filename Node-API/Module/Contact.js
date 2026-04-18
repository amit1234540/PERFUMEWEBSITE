const mongoose = require('mongoose');
const Schema = mongoose.Schema;


const contactSchema = new Schema({

    name: String,
    surname: String,
    email: {
        type: String,
        unique: true
    },
    message: String
});

const Contact = mongoose.model('contact', contactSchema);
module.exports = Contact