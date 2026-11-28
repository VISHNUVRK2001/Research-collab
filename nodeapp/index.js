const dotenv = require('dotenv');
dotenv.config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');
const OpenApiValidator = require('express-openapi-validator');

const userRouter = require('./routers/userRouter');
const authRouter = require('./routers/authRoutes');
const researchAreaProfileRouter = require('./routers/researchAreaProfileRouter');
const proposalSubmissionRouter = require('./routers/proposalSubmissionRouter');
const connectDB = require('./dbConnect');


const app = express();
const PORT = process.env.PORT || process.env.EXPRESS_PORT || 8080;

const swaggerDocument = YAML.load('./openapi.yaml');

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Health check and root endpoints (accessible without OpenAPI validation)
app.get('/', (req, res) => res.status(200).send('Server Running! Check /api-docs for documentation.'));
app.get('/health', (req, res) => res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() }));

// OpenAPI Validator Middleware
app.use(
  OpenApiValidator.middleware({
    apiSpec: './openapi.yaml',
    // Matches paths starting with /proposalSubmission/ followed by add OR update, or root / and /health
    ignorePaths: /^\/($|health|api-docs|proposalSubmission\/(add|update))/, 
    validateRequests: true,
    validateResponses: false
  })
);

// 5. Database & Routes
mongoose.set('strictQuery', false); 

app.use('/user', userRouter);
app.use('/auth', authRouter);
app.use('/researchAreaProfile', researchAreaProfileRouter);
app.use('/proposalSubmission', proposalSubmissionRouter);

// 6. Global Error Handler (Crucial for Catching Validation Errors)
app.use((err, req, res, next) => {
  console.log(err);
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