import React from 'react';
import { FileDown, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-200 bg-white py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-gradient-to-tr from-amber-400 via-rose-500 to-violet-600 rounded-lg flex items-center justify-center">
              <FileDown className="w-4 h-4 text-white" strokeWidth={2.5} />
            </div>
            <span className="font-extrabold text-slate-900">
              Insta<span className="bg-gradient-to-r from-rose-500 to-violet-600 bg-clip-text text-transparent">PDF</span>
            </span>
          </div>

          <p className="text-sm text-slate-400 flex items-center gap-1">
            Made with <Heart className="w-3.5 h-3.5 text-red-400 fill-red-400" /> for creators everywhere
          </p>

          <p className="text-sm text-slate-400">
            © {new Date().getFullYear()} InstaPDF. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
