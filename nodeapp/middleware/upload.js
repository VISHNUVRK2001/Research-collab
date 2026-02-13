const { S3Client } = require('@aws-sdk/client-s3');
const dotenv = require('dotenv');
const multer = require('multer');
const multerS3 = require('multer-s3');
const path = require('path'); // Node.js path module to handle extensions

dotenv.config();

const s3 = new S3Client({
    region: process.env.AWS_REGION,
    credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY,
        secretAccessKey: process.env.AWS_SECRET_KEY,
    },
});

const upload = multer({
    storage: multerS3({
        s3: s3,
        bucket: process.env.AWS_BUCKET_NAME,
        metadata: (req, file, cb) => {
            cb(null, { fieldName: file.fieldname });
        },
        key: (req, file, cb) => {
            // 1. Get the extension (e.g., .jpg, .pdf)
            const fileExt = path.extname(file.originalname);
            
            // 2. Get the name without extension, remove spaces, and replace with '-'
            // Also removes special characters except hyphens
            const baseName = path.basename(file.originalname, fileExt)
                .replace(/\s+/g, '-')           // Replace spaces with -
                .replace(/[^a-zA-Z0-9-]/g, '')   // Remove special characters
                .toLowerCase();                 // Optional: make lowercase for cleaner URLs

            // 3. Truncate name if it's longer than 20 characters
            const truncatedName = baseName.substring(0, 20);

            // 4. Combine: folder/timestamp-name.extension
            const finalName = `proposals/${Date.now()}-${truncatedName}${fileExt}`;

            cb(null, finalName);
        },
    }),
});

module.exports = upload;