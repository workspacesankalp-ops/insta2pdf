import React from 'react';
import { FileDown } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-9 h-9 bg-gradient-to-tr from-amber-400 via-rose-500 to-violet-600 rounded-xl flex items-center justify-center shadow-md shadow-rose-200/50">
              <FileDown className="w-5 h-5 text-white" strokeWidth={2.5} />
            </div>
          </div>
          <div>
            <h1 className="font-extrabold text-lg tracking-tight text-slate-900">
              Insta<span className="bg-gradient-to-r from-rose-500 to-violet-600 bg-clip-text text-transparent">PDF</span>
            </h1>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-500">
          <a href="#how-it-works" className="hover:text-slate-900 transition-colors">How it works</a>
          <a href="#features" className="hover:text-slate-900 transition-colors">Features</a>
          <a href="#faq" className="hover:text-slate-900 transition-colors">FAQ</a>
        </div>
      </div>
    </nav>
  );
};

export default Header;
