const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const http = require('http');
const { Server } = require('socket.io');

// Load environment variables
dotenv.config();

// Models
const Product = require('./models/Product');

// Initialize App
const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "http://localhost:3000",
        methods: ["GET", "POST"]
    }
});

// Load Routes
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const adminRoutes = require('./routes/adminRoutes');
const orderRoutes = require('./routes/orderRoutes');
const newsRoutes = require('./routes/newsRoutes');

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/news', newsRoutes);

// Health Check
app.get('/', (req, res) => {
    res.json({ message: 'Welcome to ICT in Agriculture API' });
});

// Socket.io Connection
io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    // Join room for specific product
    socket.on('joinProduct', (productId) => {
        socket.join(productId);
        console.log(`User ${socket.id} joined product room: ${productId}`);
    });

    // Handle Bidding
    socket.on('placeBid', async ({ productId, bidAmount, userId, userName }) => {
        try {
            const product = await Product.findById(productId);
            if (!product) return;

            if (bidAmount > product.currentBid) {
                product.currentBid = bidAmount;
                product.highestBidder = userId;
                
                // Add bid history if needed, but for now just update current
                await product.save();

                // Broadcast update to everyone in the room
                io.to(productId).emit('bidUpdated', {
                    productId,
                    newBid: bidAmount,
                    highestBidderName: userName,
                    highestBidderId: userId
                });
            }
        } catch (error) {
            console.error('Bidding error:', error);
        }
    });

    socket.on('disconnect', () => {
        console.log('User disconnected');
    });
});

// Port & DB Setup
const PORT = process.env.PORT || 5001;
const MONGO_URI = process.env.MONGODB_URI || process.env.MONGO_URI || 'mongodb://localhost:27017/agriculture_support_db';

mongoose.connect(MONGO_URI)
    .then(() => {
        console.log('Successfully connected to MongoDB.');
        server.listen(PORT, () => {
            console.log(`Server is running on port: ${PORT}`);
        });
    })
    .catch((error) => {
        console.error('MongoDB connection error:', error.message);
        process.exit(1);
    });
