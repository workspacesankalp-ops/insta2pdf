import { jsPDF } from 'jspdf';
import { CarouselImage } from '../types';

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load image: ${url}`));
    img.src = url;
  });
}

function imageToDataURL(img: HTMLImageElement): string {
  const canvas = document.createElement('canvas');
  canvas.width = img.naturalWidth;
  canvas.height = img.naturalHeight;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas context not available');
  ctx.drawImage(img, 0, 0);
  return canvas.toDataURL('image/jpeg', 0.92);
}

export async function generatePDF(
  images: CarouselImage[],
  onProgress?: (current: number, total: number) => void
): Promise<void> {
  if (images.length === 0) throw new Error('No images to convert');

  // We'll use the first image to determine if we should use portrait or square orientation
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'px',
    format: [1080, 1350], // Instagram standard portrait ratio
  });

  for (let i = 0; i < images.length; i++) {
    onProgress?.(i + 1, images.length);

    let dataUrl: string;

    // If image URL is already a data URL (from file upload), use it directly
    if (images[i].url.startsWith('data:')) {
      dataUrl = images[i].url;
    } else {
      // Try loading the image and converting to data URL
      try {
        // First try loading with a CORS proxy
        let img: HTMLImageElement;
        try {
          img = await loadImage(images[i].url);
        } catch {
          // Try with a CORS proxy
          const proxyUrl = `https://corsproxy.io/?${encodeURIComponent(images[i].url)}`;
          img = await loadImage(proxyUrl);
        }
        dataUrl = imageToDataURL(img);
      } catch {
        // If the blob is available, use it
        if (images[i].blob) {
          dataUrl = await blobToDataURL(images[i].blob!);
        } else {
          console.error(`Failed to load image ${i + 1}, skipping...`);
          continue;
        }
      }
    }

    // Get image dimensions from the data URL
    const img = await loadImage(dataUrl);
    const imgWidth = img.naturalWidth;
    const imgHeight = img.naturalHeight;

    // PDF page dimensions
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();

    // Calculate scaling to fit the image properly with aspect ratio preserved
    const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
    const width = imgWidth * ratio;
    const height = imgHeight * ratio;
    const x = (pdfWidth - width) / 2;
    const y = (pdfHeight - height) / 2;

    if (i > 0) pdf.addPage();

    // Draw a white background
    pdf.setFillColor(255, 255, 255);
    pdf.rect(0, 0, pdfWidth, pdfHeight, 'F');

    pdf.addImage(dataUrl, 'JPEG', x, y, width, height);
  }

  pdf.save(`instagram-carousel-${Date.now()}.pdf`);
}

function blobToDataURL(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}
