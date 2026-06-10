import React, { useState, useCallback } from 'react';
import { CarouselImage, AppStep } from './types';
import { fetchCarouselImages } from './utils/instagram';
import { generatePDF } from './utils/pdf';
import Header from './components/Header';
import UrlInput from './components/UrlInput';
import ImagePreview from './components/ImagePreview';
import ManualUpload from './components/ManualUpload';
import LoadingState from './components/LoadingState';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import confetti from 'canvas-confetti';

const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>('input');
  const [images, setImages] = useState<CarouselImage[]>([]);
  const [errorMessage, setErrorMessage] = useState('');
  const [postInfo, setPostInfo] = useState<{ username?: string; caption?: string }>();
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState<{ current: number; total: number } | null>(null);
  const [currentUrl, setCurrentUrl] = useState('');

  const handleUrlSubmit = useCallback(async (url: string) => {
    setStep('loading');
    setCurrentUrl(url);
    setErrorMessage('');

    try {
      const result = await fetchCarouselImages(url);

      if (result.success && result.images.length > 0) {
        setImages(result.images);
        setPostInfo(result.postInfo);
        setStep('preview');
      } else {
        setErrorMessage(result.error || 'Could not fetch images from this post.');
        setStep('error');
      }
    } catch (err) {
      setErrorMessage('An unexpected error occurred while fetching the post. Please try the manual upload option.');
      setStep('error');
    }
  }, []);

  const handleManualUpload = useCallback((files: FileList) => {
    const fileArray = Array.from(files);
    const newImages: CarouselImage[] = [];

    let loaded = 0;
    fileArray.forEach((file) => {
      if (!file.type.startsWith('image/')) return;

      const reader = new FileReader();
      reader.onload = (e) => {
        newImages.push({
          id: Math.random().toString(36).substr(2, 9),
          url: e.target?.result as string,
          name: file.name,
        });
        loaded++;
        if (loaded === fileArray.filter((f) => f.type.startsWith('image/')).length) {
          setImages((prev) => [...prev, ...newImages]);
          if (newImages.length > 0) {
            setStep('preview');
          }
        }
      };
      reader.readAsDataURL(file);
    });
  }, []);

  const handleGenerate = useCallback(async () => {
    if (images.length === 0) return;
    setIsGenerating(true);
    setProgress(null);

    try {
      await generatePDF(images, (current, total) => {
        setProgress({ current, total });
      });

      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.65 },
        colors: ['#7c3aed', '#f43f5e', '#f59e0b', '#10b981'],
      });
    } catch (err) {
      console.error('PDF generation failed:', err);
      alert('Failed to generate PDF. Please try again.');
    } finally {
      setIsGenerating(false);
      setProgress(null);
    }
  }, [images]);

  const handleReset = useCallback(() => {
    setStep('input');
    setImages([]);
    setErrorMessage('');
    setPostInfo(undefined);
    setCurrentUrl('');
    setProgress(null);
  }, []);

  const handleRemoveImage = useCallback((id: string) => {
    setImages((prev) => {
      const next = prev.filter((img) => img.id !== id);
      if (next.length === 0) setStep('input');
      return next;
    });
  }, []);

  const handleRetry = useCallback(() => {
    if (currentUrl) {
      handleUrlSubmit(currentUrl);
    }
  }, [currentUrl, handleUrlSubmit]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white font-sans text-slate-900">
      <Header />

      <main>
        {/* Hero + Converter Section */}
        <section className="pt-16 pb-10 md:pt-24 md:pb-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            {/* Hero Text (only on input step) */}
            {(step === 'input' || step === 'error') && (
              <div className="text-center mb-12">
                <div className="inline-flex items-center gap-2 bg-violet-50 text-violet-700 text-xs font-bold px-4 py-1.5 rounded-full mb-6 border border-violet-100">
                  <span className="w-2 h-2 bg-violet-400 rounded-full animate-pulse" />
                  Free • No Login Required • 100% Private
                </div>

                <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
                  <span className="block text-slate-900">Instagram Carousel</span>
                  <span className="block bg-gradient-to-r from-violet-600 via-rose-500 to-amber-500 bg-clip-text text-transparent">
                    to PDF Converter
                  </span>
                </h1>

                <p className="text-lg text-slate-500 max-w-xl mx-auto mb-10">
                  Paste a post link and we'll extract all carousel images into a beautifully formatted PDF document. It's that simple.
                </p>
              </div>
            )}

            {/* App States */}
            <div className="flex flex-col items-center">
              {step === 'input' && (
                <>
                  <UrlInput onSubmit={handleUrlSubmit} isLoading={false} />

                  <div className="mt-10 flex items-center gap-4 w-full max-w-2xl">
                    <div className="flex-1 h-px bg-slate-200" />
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">or upload images directly</span>
                    <div className="flex-1 h-px bg-slate-200" />
                  </div>

                  <div className="mt-6 w-full">
                    <ManualUpload onUpload={handleManualUpload} />
                  </div>
                </>
              )}

              {step === 'loading' && <LoadingState />}

              {step === 'error' && (
                <>
                  <UrlInput onSubmit={handleUrlSubmit} isLoading={false} />

                  <div className="mt-8 w-full">
                    <ManualUpload
                      onUpload={handleManualUpload}
                      errorMessage={errorMessage}
                      onRetry={handleRetry}
                    />
                  </div>
                </>
              )}

              {step === 'preview' && (
                <ImagePreview
                  images={images}
                  postInfo={postInfo}
                  onReorder={setImages}
                  onAddManual={handleManualUpload}
                  onRemove={handleRemoveImage}
                  onGenerate={handleGenerate}
                  onReset={handleReset}
                  isGenerating={isGenerating}
                  progress={progress}
                />
              )}
            </div>
          </div>
        </section>

        <HowItWorks />
        <Features />
        <FAQ />
      </main>

      <Footer />
    </div>
  );
};

export default App;
