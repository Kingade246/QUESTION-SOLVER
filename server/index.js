require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const app = express();

app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});


// Routes
app.get('/', (req, res) => {
  res.send('Study Tracker API running');
});

const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);


const studyRoutes = require('./routes/study');
app.use('/api/study', studyRoutes);


const aiRoutes = require('./routes/ai');
app.use('/api/ai', aiRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
