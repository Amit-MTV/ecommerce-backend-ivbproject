const mongoose = require('mongoose');
const { privateDecrypt } = require('node:crypto');

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true,
    },
    stock: {
        type: Number,
        required: true
    }
})

module.exports = mongoose.model('Product', productSchema);