import React from 'react';
import { Zap, Shield, ArrowUpDown, FileText, Globe, Lock } from 'lucide-react';

const features = [
  {
    icon: <Zap className="w-6 h-6" />,
    title: 'Instant Conversion',
    desc: 'Paste a link, click convert, and download your PDF in seconds. No waiting, no complicated steps.',
    color: 'bg-amber-50 text-amber-600',
  },
  {
    icon: <ArrowUpDown className="w-6 h-6" />,
    title: 'Reorder Slides',
    desc: 'Rearrange, add, or remove images before generating your PDF. Full control over page order.',
    color: 'bg-violet-50 text-violet-600',
  },
  {
    icon: <Lock className="w-6 h-6" />,
    title: '100% Private',
    desc: 'Everything runs locally in your browser. Your images and links are never stored or sent to our servers.',
    color: 'bg-emerald-50 text-emerald-600',
  },
  {
    icon: <FileText className="w-6 h-6" />,
    title: 'High-Quality PDF',
    desc: 'Images are exported at their original resolution with optimized page layouts for beautiful results.',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    icon: <Globe className="w-6 h-6" />,
    title: 'Works Everywhere',
    desc: 'Use on any device with a modern browser — desktop, tablet, or phone. No app install needed.',
    color: 'bg-rose-50 text-rose-600',
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: 'No Login Required',
    desc: 'You never need to enter your Instagram credentials. We don\'t ask for passwords or permissions.',
    color: 'bg-cyan-50 text-cyan-600',
  },
];

const Features: React.FC = () => {
  return (
    <section id="features" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <p className="text-sm font-bold text-violet-500 uppercase tracking-wider mb-2">Features</p>
          <h2 className="text-3xl font-extrabold text-slate-900">
            Everything you need, nothing you don't
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-7 border border-slate-100 hover:border-slate-200 hover:shadow-lg hover:shadow-slate-100/50 transition-all group"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${f.color} transition-transform group-hover:scale-110`}>
                {f.icon}
              </div>
              <h3 className="font-bold text-slate-900 mb-2">{f.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
