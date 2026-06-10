import React from 'react';

const LoadingState: React.FC = () => {
  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-lg p-10 text-center">
        <div className="flex justify-center mb-6">
          <div className="relative">
            <div className="w-16 h-16 rounded-full border-4 border-slate-100 border-t-violet-500 animate-spin" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-8 h-8 rounded-full border-4 border-slate-50 border-b-rose-400 animate-spin" style={{ animationDirection: 'reverse', animationDuration: '0.8s' }} />
            </div>
          </div>
        </div>

        <h3 className="text-lg font-bold text-slate-900 mb-2">Fetching carousel images...</h3>
        <p className="text-sm text-slate-500 mb-6">
          Trying to extract images from the Instagram post. This may take a few seconds.
        </p>

        <div className="space-y-3">
          {['Parsing Instagram URL', 'Trying GraphQL endpoint', 'Extracting image data'].map((step, i) => (
            <div key={i} className="flex items-center gap-3 justify-center">
              <div className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" style={{ animationDelay: `${i * 300}ms` }} />
              <span className="text-sm text-slate-500">{step}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LoadingState;
