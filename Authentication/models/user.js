const mongoose = require('mongoose');
const validator = require('validator');


const userSchema = new mongoose.Schema({
    firstName: {
        // required: true,
        type: String,
        min: 3,
        max: 30,
        trim: true
    },
    lastName: {
        type: String,
        min: 3,
        max: 30,
        trim: true
    }, 
    email: {
        unique: true,
        type: String,
        required: true,
       
        validate(value){
            if(!validator.isEmail(value)){
                throw new Error('invalid email');
            }
        }
    },
    password: {
        type: String,
        required: true,
        validate(value){
            if(!validator.isStrongPassword(value)){
                throw new Error('Make your password strong');
            }
        }
    }
})

const User = mongoose.model('User', userSchema);


module.exports = {
    User,
}