const mongoose = require("mongoose");

const teamSchema = new mongoose.Schema(
  {
    teamId: {
      type: String,
      required: true,
      unique: true
    },
    teamName: {
      type: String,
      required: true
    },
    teamLeader: {
      type: String,
      required: true
    },
    teamMembers: {
      type: [String],   // array of strings
      required: true,
      validate: {
        validator: function (arr) {
          return arr.length > 0; // ensure at least one member
        },
        message: "A team must have at least one member."
      }
    },
    score: {
      type: Number,
      default: 0,
      min: 0
    },
    attempted: {
        type:Boolean,
        default:false
    }
    
  },
  {
    timestamps: true // adds createdAt and updatedAt
  }
);

module.exports = mongoose.model("Team", teamSchema);
