import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import multer from 'multer';
import { Readable } from 'stream';
import cloudinary from '../config/cloudinary.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const UPLOADS_ROOT = path.join(__dirname, '../../uploads');

const storage = multer.memoryStorage();
export const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'), false);
    }
  },
});

export const isCloudinaryConfigured = () => Boolean(
  process.env.CLOUDINARY_CLOUD_NAME
  && process.env.CLOUDINARY_API_KEY
  && process.env.CLOUDINARY_API_SECRET
);

export const uploadToCloudinary = (buffer, folder = 'bohoblockprinted') => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      { folder, resource_type: 'image' },
      (error, result) => {
        if (error) reject(error);
        else resolve(result);
      }
    );
    const readable = Readable.from(buffer);
    readable.pipe(uploadStream);
  });
};

const extFromMime = (mimetype = '') => {
  if (mimetype.includes('png')) return '.png';
  if (mimetype.includes('webp')) return '.webp';
  if (mimetype.includes('gif')) return '.gif';
  return '.jpg';
};

export const saveLocalImage = (buffer, folder = 'products', mimetype = 'image/jpeg') => {
  const filename = `${crypto.randomUUID()}${extFromMime(mimetype)}`;
  const dir = path.join(UPLOADS_ROOT, folder);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, filename), buffer);
  return {
    url: `/uploads/${folder}/${filename}`,
    publicId: null,
  };
};

export const uploadImage = async (file, folder = 'products') => {
  if (isCloudinaryConfigured()) {
    const result = await uploadToCloudinary(file.buffer, folder);
    return { url: result.secure_url, publicId: result.public_id };
  }
  return saveLocalImage(file.buffer, folder, file.mimetype);
};

export const deleteFromCloudinary = async (publicId) => {
  if (publicId) {
    await cloudinary.uploader.destroy(publicId);
  }
};

export const deleteImage = async (image) => {
  if (!image) return;
  if (image.publicId) {
    await deleteFromCloudinary(image.publicId);
    return;
  }
  if (image.url?.startsWith('/uploads/')) {
    const relative = image.url.replace(/^\/uploads\//, '');
    const filePath = path.join(UPLOADS_ROOT, relative);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
  }
};
