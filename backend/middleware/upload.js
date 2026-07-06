import multer from 'multer';
import path from 'path';
import fs from 'fs';

// Configuration helper for target upload directories
const getStorageConfig = (subfolder) => {
  return multer.diskStorage({
    destination: (req, file, cb) => {
      // Relative to backend base directory
      const dirPath = path.join('uploads', subfolder);
      if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
      }
      cb(null, dirPath);
    },
    filename: (req, file, cb) => {
      const ext = path.extname(file.originalname);
      const name = path.basename(file.originalname, ext).replace(/[^a-zA-Z0-9]/g, '_');
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
      cb(null, `${name}-${uniqueSuffix}${ext}`);
    }
  });
};

// File filters to ensure only valid files are uploaded
const imageFilter = (req, file, cb) => {
  const filetypes = /jpeg|jpg|png|gif|webp/;
  const mimetype = filetypes.test(file.mimetype);
  const extname = filetypes.test(path.extname(file.originalname).toLowerCase());

  if (mimetype && extname) {
    return cb(null, true);
  }
  cb(new Error('Only image files (jpeg, jpg, png, gif, webp) are allowed!'));
};

const pdfFilter = (req, file, cb) => {
  const filetypes = /pdf/;
  const mimetype = filetypes.test(file.mimetype);
  const extname = filetypes.test(path.extname(file.originalname).toLowerCase());

  if (mimetype && extname) {
    return cb(null, true);
  }
  cb(new Error('Only PDF documents are allowed!'));
};

const docFilter = (req, file, cb) => {
  const filetypes = /pdf|doc|docx/;
  const mimetype = filetypes.test(file.mimetype) || file.mimetype === 'application/msword' || file.mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
  const extname = filetypes.test(path.extname(file.originalname).toLowerCase());

  if (mimetype && extname) {
    return cb(null, true);
  }
  cb(new Error('Only CV formats (PDF, DOC, DOCX) are allowed!'));
};

// Configured Multer instances
export const uploadBlogs = multer({
  storage: getStorageConfig('blogs'),
  fileFilter: imageFilter,
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB
});

export const uploadGallery = multer({
  storage: getStorageConfig('gallery'),
  fileFilter: imageFilter,
  limits: { fileSize: 5 * 1024 * 1024 }
});

export const uploadPrograms = multer({
  storage: getStorageConfig('programs'),
  fileFilter: imageFilter,
  limits: { fileSize: 5 * 1024 * 1024 }
});

export const uploadCampaigns = multer({
  storage: getStorageConfig('campaigns'),
  fileFilter: imageFilter,
  limits: { fileSize: 5 * 1024 * 1024 }
});

export const uploadCv = multer({
  storage: getStorageConfig('cv'),
  fileFilter: docFilter,
  limits: { fileSize: 5 * 1024 * 1024 }
});

export const uploadEmployees = multer({
  storage: getStorageConfig('employees'),
  fileFilter: imageFilter,
  limits: { fileSize: 2 * 1024 * 1024 } // 2MB
});

export const uploadReports = multer({
  storage: getStorageConfig('reports'),
  fileFilter: pdfFilter,
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB
});

export const uploadRegistrations = multer({
  storage: getStorageConfig('registrations'),
  limits: { fileSize: 5 * 1024 * 1024 } // Images or PDFs allowed, handled dynamically in route
});
