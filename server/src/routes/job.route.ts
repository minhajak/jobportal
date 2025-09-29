// routes/job.route.ts - Updated with status counts endpoint
import express from 'express';
import { 
    createJob, 
    saveDraft, 
    getUserJobs, 
    getAllJobs, 
    getJobById, 
    updateJob, 
    deleteJob, 
    getAllUserJobs,
    getJobStatusCounts  // NEW: Import the new method
} from '../controllers/job.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import multer from 'multer';
import path from 'path';
import fs from 'fs';

const router = express.Router();

// Create uploads directory if it doesn't exist
const uploadDir = 'uploads/documents/';
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

// Configure multer for file uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({ 
    storage: storage,
    limits: {
        fileSize: 10 * 1024 * 1024, // 10MB limit
    },
    fileFilter: (req, file, cb) => {
        const allowedTypes = /pdf|doc|docx|txt|rtf|xls|xlsx|ppt|pptx/;
        const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
        const mimetype = allowedTypes.test(file.mimetype);

        if (mimetype && extname) {
            return cb(null, true);
        } else {
            cb(new Error('Only document files are allowed!'));
        }
    }
});

// PUBLIC ROUTES (no auth required)
router.get('/', getAllJobs); 

// PROTECTED ROUTES (auth required) - More specific routes FIRST
router.get('/my-jobs/counts', authMiddleware, getJobStatusCounts);  // NEW: Status counts endpoint
router.get('/my-jobs/all', authMiddleware, getAllUserJobs);         // Load all jobs
router.get('/my-jobs', authMiddleware, getUserJobs);               // Paginated jobs with optional status filter

// Draft route - supports file uploads
router.post('/draft', authMiddleware, upload.fields([{ name: 'document', maxCount: 1 }]), saveDraft);

// Create/publish job with file upload
router.post('/', authMiddleware, upload.fields([{ name: 'document', maxCount: 1 }]), createJob);

// Dynamic routes LAST (to avoid conflicts)
router.get('/:id', authMiddleware, getJobById);
router.put('/:id', authMiddleware, upload.fields([{ name: 'document', maxCount: 1 }]), updateJob);
router.delete('/:id', authMiddleware, deleteJob);

export default router;