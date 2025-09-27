const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const cors = require('cors');
const bodyParser = require('body-parser');
const authRoutes = require('./routes/authroutes');
const productRouter = require('./routes/productrouter');

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.json());

// Routes
// Root route
app.get('/', (req, res) => {
  res.send('Backend is running!');
});

app.use('/api/auth', authRoutes);
app.use('/products',productRouter);

// Health Check Route
app.get('/ping', (req, res) => {
  res.send('PONG');
});

// MongoDB Connection & Server Start
mongoose.connect(process.env.MONGO_URI, {
  // useNewUrlParser: true,
  // useUnifiedTopology: true
})
.then(() => {
  console.log('✅ Connected to MongoDB');
 
 
  const PORT = process.env.PORT || 8080;
  
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
})
.catch((err) => {
  console.error('❌ MongoDB connection failed:', err.message);
});
