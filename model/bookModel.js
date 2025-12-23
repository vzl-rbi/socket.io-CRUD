import mongoose from "mongoose";
// import { Schema } from "mongoose";
const Schema = mongoose.Schema;
const bookSchema = new Schema({
  bookName: {
    type: String,
    unique: true,
  },
  bookPrice: {
    type: Number,
  },
});
export const Book = mongoose.model("Book", bookSchema);
