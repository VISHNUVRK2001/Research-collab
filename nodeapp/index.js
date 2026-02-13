const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');
const OpenApiValidator = require('express-openapi-validator');

const userRouter = require('./routers/userRouter');
const researchAreaProfileRouter = require('./routers/researchAreaProfileRouter');
const proposalSubmissionRouter = require('./routers/proposalSubmissionRouter');

dotenv.config();
const app = express();
const PORT = process.env.EXPRESS_PORT || 8080;
const MONGO_URI = process.env.MONGO_URI;

// 1. Load OpenAPI spec
const swaggerDocument = YAML.load('./openapi.yaml');

// 2. Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 3. Swagger UI Route (Expose docs before validation)
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// 4. OpenAPI Validator Middleware
app.use(
  OpenApiValidator.middleware({
    apiSpec: './openapi.yaml',
    validateRequests: true, // Validates body, query, and params
    validateResponses: false, // Optional: useful during development
    ignorePaths: /^\/proposalSubmission\/add/ 
  })
);

// 5. Database & Routes
mongoose.set('strictQuery', false); 

const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('✅ MongoDB Connected');
  } catch (error) {
    console.error(`❌ Connection Error: ${error.message}`);
    process.exit(1);
  }
};

app.get('/', (req, res) => res.send('Server Running! Check /api-docs for documentation.'));

app.use('/user', userRouter);
app.use('/researchAreaProfile', researchAreaProfileRouter);
app.use('/proposalSubmission', proposalSubmissionRouter);

// 6. Global Error Handler (Crucial for Catching Validation Errors)
app.use((err, req, res, next) => {
  res.status(err.status || 500).json({
    message: err.message || "Internal Server Error",
    errors: err.errors,
  });
});

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running: http://localhost:${PORT}`);
    console.log(`Swagger Docs: http://localhost:${PORT}/api-docs`);
  });
});