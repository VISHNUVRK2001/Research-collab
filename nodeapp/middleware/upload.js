const multer = require('multer');
const multerS3 = require('multer-s3');
const path = require('path');
const s3Client = require('../s3Client/s3Client');
const config = require('../config/config.json')

const renameFile = (file) => {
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

    return `proposals/${Date.now()}-${truncatedName}${fileExt}`;
}

const fileFilter = (req, file, cb) => {
    // Supported MIME types
    const allowedTypes = config.FILE_SETTINGS.CONTENT_TYPE;

    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true); // Accept the file
    } else {
        cb(new Error('Invalid file type. Only PDF, DOC, and DOCX are allowed!'), false); // Reject the file
    }
};

const upload = multer({
    storage: multerS3({
        s3: s3Client,
        bucket: process.env.AWS_BUCKET_NAME,
        contentType: multerS3.AUTO_CONTENT_TYPE,
        contentDisposition: 'inline',
        metadata: (req, file, cb) => {
            cb(null, { fieldName: file.fieldname });
        },
        key: (req, file, cb) => {
            const finalName = renameFile(file);
            cb(null, finalName);
        }
    }),
    fileFilter: fileFilter,
    limits: {
        fileSize: config.FILE_SETTINGS.FILE_SIZE_LIMIT
    }
});

module.exports = upload;