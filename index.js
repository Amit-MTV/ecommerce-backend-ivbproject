const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/ecommerceDB')
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.log(err));

    app.use('/api/auth', require('./routes/authRoutes'));
    app.use('/api/products', require('./routes/productRoutes'))

    app.listen(5000, () => {
        console.log('Server is running on port 5000');
    })