import React, { useRef } from 'react';
import { Upload, ImagePlus, AlertTriangle } from 'lucide-react';

interface ManualUploadProps {
  onUpload: (files: FileList) => void;
  errorMessage?: string;
  onRetry?: () => void;
}

const ManualUpload: React.FC<ManualUploadProps> = ({ onUpload, errorMessage, onRetry }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = React.useState(false);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onUpload(e.dataTransfer.files);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      {errorMessage && (
        <div className="mb-6 bg-amber-50 border border-amber-200 rounded-xl p-5">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-500 mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-semibold text-amber-800 mb-1">Couldn't fetch images automatically</p>
              <p className="text-sm text-amber-700">{errorMessage}</p>
              {onRetry && (
                <button
                  onClick={onRetry}
                  className="mt-3 text-sm font-medium text-amber-700 hover:text-amber-900 underline"
                >
                  Try again
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      <div
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        className={`relative border-2 border-dashed rounded-2xl transition-all p-10 text-center ${
          dragActive
            ? 'border-violet-400 bg-violet-50'
            : 'border-slate-200 hover:border-slate-300 bg-white'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/*"
          className="hidden"
          onChange={(e) => e.target.files && onUpload(e.target.files)}
        />

        <div className="flex flex-col items-center">
          <div className="w-16 h-16 bg-violet-50 rounded-2xl flex items-center justify-center mb-5">
            <ImagePlus className="w-8 h-8 text-violet-500" />
          </div>

          <h3 className="text-lg font-bold text-slate-900 mb-2">Upload Carousel Images Manually</h3>
          <p className="text-sm text-slate-500 max-w-sm mx-auto mb-6">
            Save or screenshot each slide from the Instagram carousel, then drag & drop them here or click to browse.
          </p>

          <button
            onClick={() => fileInputRef.current?.click()}
            className="bg-slate-900 text-white px-7 py-3 rounded-xl font-semibold text-sm hover:bg-slate-800 transition-all shadow-md flex items-center gap-2 active:scale-95"
          >
            <Upload className="w-4 h-4" />
            Select Images
          </button>

          <p className="mt-4 text-xs text-slate-400">Supports JPG, PNG, WebP • No file size limit</p>
        </div>
      </div>

      {/* Quick instructions */}
      <div className="mt-6 bg-slate-50 rounded-xl p-5 border border-slate-100">
        <p className="text-xs font-bold text-slate-600 uppercase tracking-wide mb-3">How to save Instagram carousel images:</p>
        <div className="space-y-2">
          {[
            'Open the Instagram post in your browser',
            'Right-click each image → "Save image as..." (or screenshot on mobile)',
            'Upload all saved images here',
            'Click "Download as PDF" to generate your document',
          ].map((step, i) => (
            <div key={i} className="flex items-start gap-2.5">
              <span className="flex-none w-5 h-5 bg-violet-100 text-violet-600 rounded-full flex items-center justify-center text-[10px] font-bold mt-0.5">
                {i + 1}
              </span>
              <span className="text-sm text-slate-600">{step}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ManualUpload;
