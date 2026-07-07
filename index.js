const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

// Middleware 
app.use(cors());
app.use(express.json());

let artisanCollection = [
    {id: 101, name: "Stoneware Water Vessel", price: 85.00, tag: "Local Artisan", logo: "🏺", material: "Stoneware"},
    {id: 102, name: "Ceramic Bowl", price: 42.00, tag: "Pure Ceramic", logo: "🥣", material: "Clay"},
    {id: 103, name: "Organic Linen Apron", price: 55.00, tag: "Studio Apparel", logo: "👕", material: "Linen"}
];

let orders = [];

// GET ENDPOINT

app.get('/products', (req, res) => {
    console.log("GET Request Received: Retrieving product collection.");
    res.status(200).json(artisanCollection);
});

//POST ENDPOINT

app.post('/order', (req, res) => {
    console.log("POST Request Received: Validating order request.")
    const {productID, size, customerEmail} = req.body;

    //Check if mandatory fields exist

    if(!productID || !size || !customerEmail) {
        return res.status(400).json({
            sucess: false,
            message: "Validation Error: ProductID, Size and Email must be defined."
        });
    }

    const newOrder= {
        id: Date.now(),
        productID: productID,
        size: size,
        email: customerEmail,
        status: "Confirmed"
    };

    //Update data store

    orders.push(newOrder);

    //Confirmation HTTP response

    res.status(201).json({
        sucess:true,
        message: "Order State Confirmed.",
        order: newOrder
    });
});

app.listen(PORT, () => {
    console.log('HTTP API Server Listening ')
})