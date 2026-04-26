const mongoose = require("mongoose");

const connectionSchema = new mongoose.Schema({
  sender_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  receiver_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  domain_id: { type: mongoose.Schema.Types.ObjectId, ref: "Domain", required: true },
  status: {
    type: String,
    enum: ["pending", "accepted", "rejected"],
    default: "pending"
  }
}, { timestamps: true });

connectionSchema.index({ sender_id: 1, receiver_id: 1 }, { unique: true });

module.exports = mongoose.model("Connection", connectionSchema);