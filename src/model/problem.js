import mongoose from "mongoose";

const problemSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    difficulty: {
        type: String,
        enum: ["Easy", "Medium", "Hard"],
        required: true
    },

    tags: {
        type: [String],
        required: true
    },

    visibleTestCases: [
        {
            input: String,
            output: String,
            explanation: String
        }
    ],

    hiddenTestCases: [
        {
            input: String,
            output: String
        }
    ],

    startCode: [
        {
            language: String,
            initialCode: String
        }
    ],

    referenceSolution: [
        {
            language: String,
            completeCode: String
        }
    ],

    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }

}, { timestamps: true });

export const Problem = mongoose.model("Problem", problemSchema);