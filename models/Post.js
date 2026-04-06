const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
  location: String,
  review: String,
  rating: Number,
  image: String,

  likes: {
    type: Number,
    default: 0,
  },

  likedBy: [String],

  comments: [
    {
      user: String,
      text: String,
      time: {
        type: Date,
        default: Date.now,
      },
    },
  ],
});

module.exports = mongoose.model("Post", postSchema);