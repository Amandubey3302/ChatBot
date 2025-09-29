import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import chatbotRoutes from './routes/chatbot.routes.js';
import cors from 'cors';

dotenv.config();  // Load env vars early

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(cors());

// Test route
app.get('/', (req, res) => {
  res.send('Hello World!');
});

// Database connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log(" Connected to MongoDB Atlas");
})
.catch((error) => {
  console.error(" Error connecting to MongoDB:", error.message);
});

// Routes
app.use("/bot/v1", chatbotRoutes);

app.listen(port, () => {
  console.log(` Server running on:${port}`);
});
