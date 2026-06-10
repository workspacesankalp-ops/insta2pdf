import React, { useState } from 'react';
import { Link, ArrowRight, AlertCircle } from 'lucide-react';
import { isValidInstagramUrl } from '../utils/instagram';

interface UrlInputProps {
  onSubmit: (url: string) => void;
  isLoading: boolean;
}

const UrlInput: React.FC<UrlInputProps> = ({ onSubmit, isLoading }) => {
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const trimmed = url.trim();
    if (!trimmed) {
      setError('Please paste an Instagram post URL');
      return;
    }

    if (!isValidInstagramUrl(trimmed)) {
      setError('This doesn\'t look like a valid Instagram post URL. It should look like: instagram.com/p/ABC123...');
      return;
    }

    onSubmit(trimmed);
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="relative">
        <div className={`flex items-center bg-white rounded-2xl border-2 transition-all shadow-lg shadow-slate-100 ${error ? 'border-red-300' : 'border-slate-200 focus-within:border-violet-400 focus-within:shadow-violet-100'}`}>
          <div className="pl-5 text-slate-400">
            <Link className="w-5 h-5" />
          </div>
          <input
            type="text"
            value={url}
            onChange={(e) => { setUrl(e.target.value); setError(''); }}
            placeholder="Paste Instagram post link here..."
            className="flex-1 py-4 px-4 bg-transparent text-slate-900 placeholder-slate-400 text-base outline-none"
            disabled={isLoading}
          />
          <div className="pr-2">
            <button
              type="submit"
              disabled={isLoading || !url.trim()}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-sm transition-all ${
                isLoading || !url.trim()
                  ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-violet-600 to-rose-500 text-white hover:shadow-lg hover:shadow-violet-200/50 active:scale-95'
              }`}
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Fetching...</span>
                </>
              ) : (
                <>
                  <span>Convert</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </div>
      </form>

      {error && (
        <div className="mt-3 flex items-start gap-2 text-red-500 text-sm px-2">
          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <p className="mt-4 text-center text-sm text-slate-400">
        Example: <code className="bg-slate-100 px-2 py-0.5 rounded text-xs text-slate-500">https://www.instagram.com/p/ABC123xyz/</code>
      </p>
    </div>
  );
};

export default UrlInput;
