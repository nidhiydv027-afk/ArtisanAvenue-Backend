const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
    name: { type: String, required: true},
    price: {type: Number, required: true},
    tag: { type: String, required: true},
    emoji: { type: String, required: true},
    material: { type: String}
}, { timestamps: true});

module.exports = mongoose.model('Product', ProductSchema);