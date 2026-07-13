const mongoose = require("mongoose");

const foodSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Food name is required"],
      trim: true
    },
    description: {
      type: String,
      required: [true, "Description is required"]
    },
    category: {
      type: String,
      enum: ["Starters", "Main Course", "Desserts", "Drinks"],
      required: [true, "Category is required"]
    },
    price: {
      type: Number,
      required: [true, "Price is required"]
    },
    image: {
      type: String,
      required: [true, "Image url is required"]
    },
    rating: {
      type: Number,
      default: 4.8,
      min: 0,
      max: 5
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("FoodItem", foodSchema);
