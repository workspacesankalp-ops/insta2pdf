import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqs = [
  {
    q: 'Why does the auto-fetch sometimes fail?',
    a: 'Instagram restricts direct access to its media through various security measures, including CORS policies and authentication requirements. When automatic fetching fails, simply save the images from Instagram manually and upload them — the PDF conversion will work perfectly.',
  },
  {
    q: 'Is this tool free to use?',
    a: 'Yes, InstaPDF is completely free with no limits on conversions. Everything runs in your browser, so there are no server costs for us to pass on.',
  },
  {
    q: 'Do I need to log in to my Instagram account?',
    a: 'No. We never ask for your Instagram credentials. The tool works entirely without authentication.',
  },
  {
    q: 'Is my data safe?',
    a: 'Absolutely. All image processing happens locally in your browser using JavaScript. Your images and links are never uploaded to, stored on, or transmitted through our servers.',
  },
  {
    q: 'What image formats are supported?',
    a: 'You can upload JPG, PNG, WebP, GIF, and most other browser-supported image formats. The PDF output uses JPEG compression for optimal file size.',
  },
  {
    q: 'Can I use this on my phone?',
    a: 'Yes! InstaPDF works on any device with a modern web browser — iPhones, Android phones, tablets, and desktops.',
  },
  {
    q: 'How do I save images from an Instagram carousel?',
    a: 'On desktop: right-click each image and select "Save image as...". On mobile: press and hold the image and choose "Save" or "Download", or take a screenshot of each slide.',
  },
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <p className="text-sm font-bold text-violet-500 uppercase tracking-wider mb-2">FAQ</p>
          <h2 className="text-3xl font-extrabold text-slate-900">
            Got questions? We've got answers
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`bg-white rounded-xl border transition-all ${
                openIndex === i ? 'border-violet-200 shadow-md shadow-violet-50' : 'border-slate-100'
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 p-5 text-left"
              >
                <div className="flex items-center gap-3">
                  <HelpCircle className={`w-5 h-5 shrink-0 transition-colors ${openIndex === i ? 'text-violet-500' : 'text-slate-300'}`} />
                  <span className="font-semibold text-slate-900 text-sm">{faq.q}</span>
                </div>
                <ChevronDown
                  className={`w-5 h-5 shrink-0 text-slate-400 transition-transform ${
                    openIndex === i ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openIndex === i && (
                <div className="px-5 pb-5 pl-13">
                  <div className="pl-8 text-sm text-slate-600 leading-relaxed border-t border-slate-50 pt-4">
                    {faq.a}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
