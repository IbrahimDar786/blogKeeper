const mongoose = require("mongoose");

const postSchema = mongoose.Schema({

    user:{ 
        type: mongoose.Schema.Types. ObjectId,
        ref : "user"
        },
    date: {
  type: Date,
  default: Date.now  // ✅ No parentheses - it's a function reference
},
    content: String, 
    likes : [
        {type: mongoose.Schema.Types.ObjectId, ref: "user"}
    ]
})

module.exports = mongoose.model("post", postSchema);