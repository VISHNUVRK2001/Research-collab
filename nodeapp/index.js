const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const userRouter = require('./routers/userRouter');
const researchAreaProfileRouter = require('./routers/researchAreaProfileRouter');
const proposalSubmissionRouter = require('./routers/proposalSubmissionRouter');

dotenv.config();

const app = express();
const PORT = process.env.EXPRESS_PORT || 8080;
const MONGO_URI = process.env.MONGO_URI;

// 2. Middleware
app.use(cors());
app.use(express.json());

// 3. Fix the Mongoose Deprecation Warning
mongoose.set('strictQuery', false); 

// 4. Enhanced Connection Logic with Error Handling
const connectDB = async () => {
  if (!MONGO_URI) {
    console.error("❌ Error: MONGO_URI is missing in .env file");
    process.exit(1);
  }

  try {
    await mongoose.connect(MONGO_URI);
    console.log('✅ MongoDB Connected Successfully');
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    process.exit(1);
  }
};

app.get('/', (req, res) => res.send('Server Running!'));
app.use('/user', userRouter);
app.use('/researchAreaProfile', researchAreaProfileRouter);
app.use('/proposalSubmission', proposalSubmissionRouter);

// 5. Run it
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on PORT: ${PORT}`);
  });
});