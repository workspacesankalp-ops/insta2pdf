import React from 'react';
import { Link, Loader, ArrowUpDown, Download } from 'lucide-react';

const steps = [
  {
    icon: <Link className="w-7 h-7" />,
    title: 'Paste the Link',
    desc: 'Copy the Instagram carousel post URL from your browser or app and paste it in the input field.',
  },
  {
    icon: <Loader className="w-7 h-7" />,
    title: 'Auto-Fetch Images',
    desc: 'We attempt to extract all carousel images automatically. If it fails, you can upload them manually.',
  },
  {
    icon: <ArrowUpDown className="w-7 h-7" />,
    title: 'Review & Reorder',
    desc: 'Check the images, reorder them as needed, and remove any you don\'t want in the final PDF.',
  },
  {
    icon: <Download className="w-7 h-7" />,
    title: 'Download PDF',
    desc: 'Click the download button and get a beautifully formatted PDF with each slide on its own page.',
  },
];

const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-3xl overflow-hidden">
          <div className="p-10 md:p-16">
            <div className="text-center mb-14">
              <p className="text-sm font-bold text-violet-400 uppercase tracking-wider mb-2">How it works</p>
              <h2 className="text-3xl font-extrabold text-white">
                Four simple steps to your PDF
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {steps.map((step, i) => (
                <div key={i} className="relative">
                  {/* Connector line */}
                  {i < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-10 left-[calc(50%+30px)] w-[calc(100%-60px)] h-px bg-gradient-to-r from-slate-600 to-slate-700" />
                  )}

                  <div className="flex flex-col items-center text-center">
                    <div className="relative mb-5">
                      <div className="w-20 h-20 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center text-violet-400">
                        {step.icon}
                      </div>
                      <div className="absolute -top-2 -right-2 w-7 h-7 bg-violet-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        {i + 1}
                      </div>
                    </div>
                    <h4 className="font-bold text-white mb-2">{step.title}</h4>
                    <p className="text-sm text-slate-400 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
