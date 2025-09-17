
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
    {
        ProdName: {
            type: String,
            required: true,
            trim: true
        },
        ProdDescription: {
            type: String,
            trim: true
        },
        ProdPrice: {
            type: Number,
            required: true,
            min: 0
        }
    },
    { versionKey: false }
);

module.exports = mongoose.model('Product', productSchema);
