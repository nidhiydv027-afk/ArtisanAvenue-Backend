const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

// Import models

const Product = require('./models/Product');
const Order = require('./models/Order');

const app = express();
const PORT = 5000;

// Middleware 
app.use(cors());
app.use(express.json());

const DB_URI = "mongodb://localhost:27017/artisanavenue";
mongoose.connect(DB_URI)
.then(() => console.log("MongoDB securely linked and active"))
.catch(err => console.error("Database Connection Failure:", err));

//CREATE: POST /api/order 

app.post('/api/order', async (req, res) => {
    try {
        const { productID, size, customerEmail } = req.body;

    
        if (!productID , !size , !customerEmail) {
            return res.status(400).json({ success: false, message: "Validation parameters incomplete." });
        }

        const newOrder = new Order({ productID, size, customerEmail });
        await newOrder.save();

        res.status(201).json({ success: true, message: "Order written to persistence database.", data: newOrder });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});


   //READ: GET /api/products

app.get('/api/products', async (req, res) => {
    try {
        
        const catalog = await Product.find();
        res.status(200).json(catalog);
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

app.post('/api/products', async (req, res) => {
    try { 
        const { name, price, tag, emoji, material} = req.body;

        if (!name || !price || !tag || !emoji) {
            return res.status(400).json({success: false, message:"Missing tokens"});
        }

        //saving new data
        const newProduct =new Product({ name, price, tag, emoji, material});
        await newProduct.save();

        res.status(201).json({
            success: true,
            message:"New product record added.",
            data: newProduct
        });
    } catch(error) {
        res.status(500).json({ success:false, error: error.message});
    }
});

   //UPDATE: PUT /api/order/:id 

app.put('/api/order/:id', async (req, res) => {
    try {
        const { size, status } = req.body;
        
        // Find targeted document
        const updatedOrder = await Order.findByIdAndUpdate(
            req.params.id, 
            { size, status }, 
            { new: true, runValidators: true }
        );

        if (!updatedOrder) {
            return res.status(404).json({ success: false, message: "Target document not found." });
        }

        res.status(200).json({ success: true, message: "Document updated successfully.", data: updatedOrder });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

   //DELETE: DELETE /api/order/:id 
   
app.delete('/api/order/:id', async (req, res) => {
    try {
        
        const deletedOrder = await Order.findByIdAndDelete(req.params.id);

        if (!deletedOrder) {
            return res.status(404).json({ success: false, message: "Target document missing." });
        }

        res.status(200).json({ success: true, message: "Document safely removed from persistence layer." });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

app.listen(PORT, () => {
    console.log('State Persistence Mode.')
})




// 2nd project http server


/*let artisanCollection = [
    {id: 101, name: "Stoneware Water Vessel", price: 85.00, tag: "Local Artisan", logo: "🏺", material: "Stoneware"},
    {id: 102, name: "Ceramic Bowl", price: 42.00, tag: "Pure Ceramic", logo: "🥣", material: "Clay"},
    {id: 103, name: "Organic Linen Apron", price: 55.00, tag: "Studio Apparel", logo: "👕", material: "Linen"}
];

let orders = [];

// GET ENDPOINT

app.get('/api/products', (req, res) => {
    console.log("GET Request Received: Retrieving product collection.");
    res.status(200).json(artisanCollection);
});

//POST ENDPOINT

app.post('/api/order', (req, res) => {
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
        success:true,
        message: "Order State Confirmed.",
        order: newOrder
    });
});*/

