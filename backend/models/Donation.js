const mongoose = require("mongoose");

const donationSchema = new mongoose.Schema(
  {
    // 🔗 Who added this donation
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    name: {
      type: String,
      trim: true,
      required: true,
    },

    quantity: {
      type: String, // e.g. "10 meals", "5 packets"
      required: true,
    },

    weight: {
      type: Number, // in kg
      required: true,
    },

    avatar: {
      url: {
        type: String,
        default:
          "https://res.cloudinary.com/demo/image/upload/v1690000000/default-avatar.png",
      },
      publicId: {
        type: String,
        default: null,
      },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Donation", donationSchema);