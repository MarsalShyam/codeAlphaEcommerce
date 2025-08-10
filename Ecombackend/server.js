// server.js (ES Module - using import/export)
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Sample Product Data (12 products) with HD Images from Unsplash
const products = [
  {
    id: 1,
    name: "MacBook Pro",
    price: 1999,
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600&h=400&fit=crop&crop=faces&cs=tinysrgb",
    desc: "High-performance laptop for pros"
  },
  {
    id: 2,
    name: "iPhone 15",
    price: 999,
    image: "https://images.unsplash.com/photo-1610226875046-1288217091be?w=600&h=400&fit=crop&crop=faces&cs=tinysrgb",
    desc: "Latest Apple smartphone"
  },
  {
    id: 3,
    name: "AirPods Pro",
    price: 249,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165c894?w=600&h=400&fit=crop&cs=tinysrgb",
    desc: "Noise-cancelling wireless earbuds"
  },
  {
    id: 4,
    name: "iPad Air",
    price: 599,
    image: "https://images.unsplash.com/photo-1591825729269-caeb344f6df2?w=600&h=400&fit=crop&cs=tinysrgb",
    desc: "Lightweight tablet with Apple Pencil support"
  },
  {
    id: 5,
    name: "Apple Watch",
    price: 399,
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&h=400&fit=crop&cs=tinysrgb",
    desc: "Smartwatch with health tracking"
  },
  {
    id: 6,
    name: "Dell XPS 13",
    price: 1299,
    image: "https://images.unsplash.com/photo-1606041011872-596597976b25?w=600&h=400&fit=crop&cs=tinysrgb",
    desc: "Ultra-thin Windows laptop"
  },
  {
    id: 7,
    name: "Samsung Galaxy S24",
    price: 899,
    image: "https://images.unsplash.com/photo-1610792648431-9348ac68a72c?w=600&h=400&fit=crop&cs=tinysrgb",
    desc: "Android flagship phone"
  },
  {
    id: 8,
    name: "Sony WH-1000XM5",
    price: 399,
    image: "https://images.unsplash.com/photo-1628694566500-42b11e53a6b0?w=600&h=400&fit=crop&cs=tinysrgb",
    desc: "Top-tier noise-cancelling headphones"
  },
  {
    id: 9,
    name: "Nintendo Switch",
    price: 299,
    image: "https://images.unsplash.com/photo-1559696189-039ec99d2e8f?w=600&h=400&fit=crop&cs=tinysrgb",
    desc: "Hybrid gaming console"
  },
  {
    id: 10,
    name: "GoPro Hero 12",
    price: 449,
    image: "https://images.unsplash.com/photo-1544817966-075c7a25b5d3?w=600&h=400&fit=crop&cs=tinysrgb",
    desc: "Action camera for adventures"
  },
  {
    id: 11,
    name: "Kindle Paperwhite",
    price: 139,
    image: "https://images.unsplash.com/photo-1606825803721-6282669b2591?w=600&h=400&fit=crop&cs=tinysrgb",
    desc: "E-reader with glare-free screen"
  },
  {
    id: 12,
    name: "Fitbit Charge 6",
    price: 159,
    image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&h=400&fit=crop&cs=tinysrgb",
    desc: "Fitness tracker with GPS"
  }
];

// GET all products
app.get('/api/products', (req, res) => {
  res.json(products);
});

// GET single product by ID
app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }
  res.json(product);
});

// POST order
app.post('/api/orders', (req, res) => {
  console.log("Order placed:", req.body);
  res.json({
    success: true,
    orderId: Date.now(),
    message: "Order placed successfully!"
  });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Backend running on http://localhost:${PORT}`);
  console.log(`📦 ${products.length} products loaded`);
});