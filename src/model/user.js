import monggose from "mongoose";



const userSchema = new monggose.Schema({
    firstname: {
        type: String,
        required: true,
        minlength: 3,
        maxlength: 20,
    },
    lastname: {
        type: String,
        minlength: 3,
        maxlength: 20,
    },
    gender: {
        type: String,
        enum: ['male', 'female', 'other'],
    },
    emailId: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        immutable: true,
    },
    age: {
        type: Number,
        min: 8,
        max: 80,
    },
    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user',
    },
    problemsSolved: {
        type: [String]
    },
    password: {
        type: String,
        required: true,
        minlength: 8,
        maxlength: 40,
    },
},{timestamps: true});


export const UserSchema = monggose.model('User', userSchema);