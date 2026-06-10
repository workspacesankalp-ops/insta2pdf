import React, { useRef, useState } from 'react';
import {
  ArrowUp,
  ArrowDown,
  Trash2,
  Plus,
  FileText,
  RotateCcw,

  Shield,
  ImageIcon,
} from 'lucide-react';
import { CarouselImage } from '../types';

interface ImagePreviewProps {
  images: CarouselImage[];
  postInfo?: { username?: string; caption?: string };
  onReorder: (images: CarouselImage[]) => void;
  onAddManual: (files: FileList) => void;
  onRemove: (id: string) => void;
  onGenerate: () => void;
  onReset: () => void;
  isGenerating: boolean;
  progress: { current: number; total: number } | null;
}

const ImagePreview: React.FC<ImagePreviewProps> = ({
  images,
  postInfo,
  onReorder,
  onAddManual,
  onRemove,
  onGenerate,
  onReset,
  isGenerating,
  progress,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const moveImage = (index: number, direction: 'up' | 'down') => {
    const newImages = [...images];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex >= 0 && targetIndex < images.length) {
      [newImages[index], newImages[targetIndex]] = [newImages[targetIndex], newImages[index]];
      onReorder(newImages);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Post info header */}
      {postInfo?.username && (
        <div className="mb-6 flex items-center gap-3 bg-white rounded-xl px-5 py-3 border border-slate-100 shadow-sm">
          <div className="w-8 h-8 bg-gradient-to-tr from-amber-400 via-rose-500 to-violet-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
            {postInfo.username[0]?.toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="font-semibold text-sm text-slate-900">@{postInfo.username}</p>
            {postInfo.caption && (
              <p className="text-xs text-slate-500 truncate max-w-md">{postInfo.caption}</p>
            )}
          </div>
        </div>
      )}

      {/* Images Grid */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-lg shadow-slate-100/50 overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ImageIcon className="w-5 h-5 text-violet-500" />
            <h3 className="font-bold text-lg text-slate-900">
              {images.length} {images.length === 1 ? 'Image' : 'Images'} Ready
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-1.5 text-sm font-medium text-violet-600 hover:bg-violet-50 px-3 py-1.5 rounded-lg transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add More
            </button>
            <button
              onClick={onReset}
              className="flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:bg-slate-50 px-3 py-1.5 rounded-lg transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Start Over
            </button>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/*"
            className="hidden"
            onChange={(e) => e.target.files && onAddManual(e.target.files)}
          />
        </div>

        <div className="p-5">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {images.map((img, index) => (
              <div
                key={img.id}
                className={`group relative aspect-square rounded-xl overflow-hidden cursor-pointer border-2 transition-all ${
                  selectedId === img.id
                    ? 'border-violet-400 shadow-lg shadow-violet-100'
                    : 'border-transparent hover:border-slate-200'
                }`}
                onClick={() => setSelectedId(selectedId === img.id ? null : img.id)}
              >
                <img
                  src={img.url}
                  alt={img.name}
                  className="w-full h-full object-cover"
                  crossOrigin="anonymous"
                  onError={(e) => {
                    // Try loading via proxy on error
                    const target = e.target as HTMLImageElement;
                    if (!target.src.includes('corsproxy.io')) {
                      target.src = `https://corsproxy.io/?${encodeURIComponent(img.url)}`;
                    }
                  }}
                />

                {/* Page Number Badge */}
                <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-1 rounded-md">
                  {index + 1}
                </div>

                {/* Hover Controls */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-2">
                  <div className="flex items-center justify-center gap-1">
                    <button
                      disabled={index === 0}
                      onClick={(e) => { e.stopPropagation(); moveImage(index, 'up'); }}
                      className={`p-1.5 rounded-lg text-white transition-colors ${
                        index === 0 ? 'bg-white/10 opacity-30' : 'bg-white/20 hover:bg-white/40'
                      }`}
                      title="Move left"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      disabled={index === images.length - 1}
                      onClick={(e) => { e.stopPropagation(); moveImage(index, 'down'); }}
                      className={`p-1.5 rounded-lg text-white transition-colors ${
                        index === images.length - 1 ? 'bg-white/10 opacity-30' : 'bg-white/20 hover:bg-white/40'
                      }`}
                      title="Move right"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); onRemove(img.id); }}
                      className="p-1.5 rounded-lg text-white bg-red-500/70 hover:bg-red-500 transition-colors"
                      title="Remove"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {/* Add more button */}
            <button
              onClick={() => fileInputRef.current?.click()}
              className="aspect-square border-2 border-dashed border-slate-200 rounded-xl flex flex-col items-center justify-center gap-1 text-slate-400 hover:border-violet-300 hover:text-violet-500 hover:bg-violet-50/50 transition-all"
            >
              <Plus className="w-6 h-6" />
              <span className="text-[10px] font-semibold">ADD</span>
            </button>
          </div>

          <p className="mt-3 text-xs text-slate-400 text-center">
            Hover over images to reorder or remove them. They will appear in this order in the PDF.
          </p>
        </div>

        {/* Generate Button */}
        <div className="p-6 bg-slate-50/50 border-t border-slate-100">
          <div className="flex flex-col items-center gap-4">
            <button
              onClick={onGenerate}
              disabled={isGenerating || images.length === 0}
              className={`w-full max-w-sm px-8 py-4 rounded-2xl font-bold text-base flex items-center justify-center gap-3 transition-all ${
                isGenerating
                  ? 'bg-violet-100 text-violet-400 cursor-wait'
                  : images.length === 0
                  ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-violet-600 to-rose-500 text-white hover:shadow-xl hover:shadow-violet-200/50 active:scale-[0.98]'
              }`}
            >
              {isGenerating ? (
                <>
                  <div className="w-5 h-5 border-2 border-violet-300 border-t-violet-600 rounded-full animate-spin" />
                  {progress
                    ? `Processing image ${progress.current} of ${progress.total}...`
                    : 'Generating PDF...'}
                </>
              ) : (
                <>
                  <FileText className="w-5 h-5" />
                  Download as PDF
                </>
              )}
            </button>

            <div className="flex items-center gap-1.5 text-xs text-slate-400">
              <Shield className="w-3.5 h-3.5 text-green-500" />
              All processing happens in your browser. Nothing is uploaded.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImagePreview;
