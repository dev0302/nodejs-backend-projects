// schema //description of data.
const mongoose = require('mongoose');
const todoSchema = new mongoose.Schema (
    {
        title:{
            type:String,
            required:true,
            maxLength:50,
        },
        description:{
            type:String,
            required:true,
            maxLength:50,
        },
        createdAt:{
            type:Date,
            required:true,
            default:Date.now(),
        },
        updatedAt:{
            type:Date,
            required:true,
            default:Date.now(),
        
        }
        // {
        // timestamps: true  // ✅ Mongoose auto adds createdAt & updatedAt
        // }
        // Benefit: You don’t need to manually manage createdAt and  updatedAt. They’ll update automatically on create and save.
    }
);

// syntax for model -->
// module.exports = mongoose.model("ModelName", schemaObject);

module.exports = mongoose.model("Todo",todoSchema); //"Todo" ke name se access krskte hai.
// This creates a Mongoose model named "Todo" using the schema todoSchema.
// So now:
// Todo.create(...) inserts a document
// Todo.find(...) queries documents
// etc.

