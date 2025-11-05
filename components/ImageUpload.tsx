'use client';

import { useState, useRef } from 'react';
import { Upload, X, Image as ImageIcon } from 'lucide-react';
import toast from 'react-hot-toast';
import Image from 'next/image';

interface ImageUploadProps {
  onUpload: (url: string, publicId: string) => void;
  currentImage?: string;
  folder?: string;
  maxSize?: number; // in MB
  aspectRatio?: string;
}

export default function ImageUpload({
  onUpload,
  currentImage,
  folder = 'uploads',
  maxSize = 5,
  aspectRatio = 'aspect-video',
}: ImageUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState<string | null>(currentImage || null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast.error('Please select an image file');
      return;
    }

    // Validate file size
    const fileSizeMB = file.size / (1024 * 1024);
    if (fileSizeMB > maxSize) {
      toast.error(`Image size must be less than ${maxSize}MB`);
      return;
    }

    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result as string);
    };
    reader.readAsDataURL(file);

    // Upload to Cloudinary
    setUploading(true);
    try {
      const base64 = await convertToBase64(file);
      
      const res = await fetch('/api/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image: base64, folder }),
      });

      const data = await res.json();

      if (data.success) {
        onUpload(data.data.url, data.data.publicId);
        toast.success('Image uploaded successfully');
      } else {
        toast.error(data.error || 'Failed to upload image');
        setPreview(currentImage || null);
      }
    } catch (error) {
      console.error('Upload error:', error);
      toast.error('Failed to upload image');
      setPreview(currentImage || null);
    } finally {
      setUploading(false);
    }
  };

  const convertToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });
  };

  const handleRemove = () => {
    setPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-4">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
        disabled={uploading}
      />

      {preview ? (
        <div className="relative group">
          <div className={`relative ${aspectRatio} w-full overflow-hidden rounded-xl border-2 border-slate-200`}>
            <Image
              src={preview}
              alt="Preview"
              fill
              className="object-cover"
            />
          </div>
          <button
            onClick={handleRemove}
            className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors opacity-0 group-hover:opacity-100"
            disabled={uploading}
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <button
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading}
          className={`w-full ${aspectRatio} border-2 border-dashed border-slate-300 rounded-xl hover:border-primary-500 transition-colors flex flex-col items-center justify-center gap-3 bg-slate-50 hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          {uploading ? (
            <>
              <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
              <p className="text-sm text-slate-600">Uploading...</p>
            </>
          ) : (
            <>
              <div className="w-12 h-12 bg-slate-200 rounded-full flex items-center justify-center">
                <ImageIcon className="w-6 h-6 text-slate-600" />
              </div>
              <div className="text-center">
                <p className="text-sm font-semibold text-slate-700">
                  Click to upload image
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  PNG, JPG, GIF up to {maxSize}MB
                </p>
              </div>
            </>
          )}
        </button>
      )}
    </div>
  );
}
