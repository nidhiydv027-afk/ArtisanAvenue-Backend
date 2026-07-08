const mongoose = require('mongoose');

const OrderSchema = new mongoose.Schema({
    productID: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true},
    size: { type: String, required: true},
    customerEmail: { type: String , required: true},
    status: { type: String, default: "Confirmed"},
}, { timestamps: true });

module.exports = mongoose.model('Order', OrderSchema);