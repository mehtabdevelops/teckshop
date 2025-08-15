import { Schema, models, model } from "mongoose";

// Define the schema for a product.  Includes a few basic properties and
// uses timestamps to automatically record createdAt and updatedAt.
const ProductSchema = new Schema(
  {
    name: { type: String, required: true },
    category: {
      type: String,
      enum: ["phones", "laptops", "accessories"],
      required: true,
    },
    price: { type: Number, required: true },
    stock: { type: Number, default: 0 },
    releaseDate: { type: Date },
    specifications: { type: Object, default: {} },
    imageUrl: { type: String },
  },
  { timestamps: true }
);

export default models.Product || model("Product", ProductSchema);