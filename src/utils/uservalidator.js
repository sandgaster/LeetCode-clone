import validator from 'validator'


export const uservalidator = (data)=>{

    const mandatoryField = ['firstname', 'emaiId' , 'password'];

    const IsAllowed = mandatoryField.every((k)=> Object.keys(data).includes(k));

    if(!IsAllowed){
        throw new Error("some field missing");
    }

    if(!validator.isEmail(data.emailId))
        throw new Error("Invalid email");

    if(!validator.isStrongPassword(data.password))
        throw new Error("Invalid email");


}