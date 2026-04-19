const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/brands', require('./routes/brandRoutes'));
app.use('/api/creators', require('./routes/creatorRoutes'));
app.use('/api/campaigns', require('./routes/campaignRoutes'));
app.use('/api/applications', require('./routes/applicationRoutes'));
app.use('/api/collaborations', require('./routes/collaborationRoutes'));
app.use('/api/submissions', require('./routes/submissionRoutes'));
app.use('/api/payments', require('./routes/paymentRoutes'));
app.use('/api/queries', require('./routes/queryRoutes'));

// Health check
app.get('/', (req, res) => {
  res.json({ message: '🚀 Brand Creator Collaboration Platform Backend is LIVE!' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});