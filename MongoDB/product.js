const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    price: {
        type: Number,
        required: true
    },
    category: {
        type: String,
        required: true
}}, { 
    timestamps: true,
    collection: 'products'
});

const Product = mongoose.model("Product", productSchema);

module.exports = Product;