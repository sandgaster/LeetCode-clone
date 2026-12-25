
import validator from 'validator';

export const uservalidator = (data) => {

    const mandatoryField = ['firstname','emailId', 'password'];

    const IsAllowed = mandatoryField.every((k) =>
        Object.keys(data).includes(k)
    );

    if (!IsAllowed) {
        throw new Error("Some field missing");
    }

    if (!validator.isEmail(data.emailId))
        throw new Error("Invalid email");

    if (!validator.isStrongPassword(data.password))
        throw new Error("Weak password");

};
