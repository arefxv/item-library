require('dotenv').config();
const express = require('express');
const connectToDB = require('./database/db');
const bookRoutes = require('./routes/book-routes');
const productRoutes = require('./routes/product-routes');

const app = express();
app.use(express.json());

connectToDB();

app.use('/reference', bookRoutes);
app.use('/products', productRoutes);

PORT = process.env.PORT;

app.listen(PORT, ()=>{
    console.log(`Server Is Running On Port: ${PORT}`);
});