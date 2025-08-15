import { Schema, models, model } from "mongoose";

// Define the schema for a user.  Stores the password as a hashed string
// and includes a role property for authorization.
const UserSchema = new Schema(
  {
    name: { type: String },
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ["user", "admin"], default: "user" },
  },
  { timestamps: true }
);

export default models.User || model("User", UserSchema);