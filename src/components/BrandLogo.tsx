import React, { useEffect, useState } from 'react';
import oxtailerOfficialLogo from '../assets/images/oxtailer_official_logo_1787483088926.jpg';
import oxtailerIcon from '../assets/images/oxtailer_icon_1787481830354.jpg';

interface BrandLogoProps {
  variant?: 'light' | 'dark' | 'compact';
  className?: string;
  showTagline?: boolean;
}

let cachedTransparentLogo: string | null = null;
let cachedLightTransparentLogo: string | null = null;

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  className = '',
}) => {
  const isLight = variant === 'light'; // on dark bg (e.g. footer)
  const isCompact = variant === 'compact';
  const [processedSrc, setProcessedSrc] = useState<string>(
    isLight 
      ? (cachedLightTransparentLogo || oxtailerOfficialLogo) 
      : (cachedTransparentLogo || oxtailerOfficialLogo)
  );

  useEffect(() => {
    if (isCompact) return;

    if (isLight && cachedLightTransparentLogo) {
      setProcessedSrc(cachedLightTransparentLogo);
      return;
    }
    if (!isLight && cachedTransparentLogo) {
      setProcessedSrc(cachedTransparentLogo);
      return;
    }

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = oxtailerOfficialLogo;
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.drawImage(img, 0, 0);
      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imgData.data;

      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        const minVal = Math.min(r, g, b);
        const brightness = (r + g + b) / 3;

        // Remove white/light background
        if (minVal > 220 && brightness > 225) {
          data[i + 3] = 0; // 100% transparent
        } else if (minVal > 190 && brightness > 200) {
          // Antialiased edge feathering
          const alpha = (255 - brightness) / 55;
          data[i + 3] = Math.min(255, Math.max(0, Math.round(255 * alpha)));
        }

        // For dark backgrounds (light variant)
        if (isLight && data[i + 3] > 15) {
          if (brightness < 120) {
            // Turn dark text/mark into crisp bright white
            data[i] = 255;
            data[i + 1] = 255;
            data[i + 2] = 255;
          }
        }
      }

      ctx.putImageData(imgData, 0, 0);
      const transparentUrl = canvas.toDataURL('image/png');
      if (isLight) {
        cachedLightTransparentLogo = transparentUrl;
      } else {
        cachedTransparentLogo = transparentUrl;
      }
      setProcessedSrc(transparentUrl);
    };
  }, [isLight, isCompact]);

  if (isCompact) {
    return (
      <div className={`flex items-center select-none ${className}`}>
        <img
          src={oxtailerIcon}
          alt="Oxtailer Consulting & Marketing"
          referrerPolicy="no-referrer"
          className="h-10 w-10 object-contain rounded-xl shadow-xs bg-transparent"
        />
      </div>
    );
  }

  return (
    <div className={`flex items-center select-none bg-transparent ${className}`}>
      {isLight ? (
        <img
          src={processedSrc}
          alt="Oxtailer Consulting & Marketing"
          referrerPolicy="no-referrer"
          className="h-12 sm:h-16 md:h-18 w-auto max-w-[280px] sm:max-w-[360px] md:max-w-[400px] object-contain transition-all bg-transparent"
        />
      ) : (
        <img
          src={processedSrc}
          alt="Oxtailer Consulting & Marketing"
          referrerPolicy="no-referrer"
          className="h-14 sm:h-18 md:h-20 w-auto max-w-[280px] sm:max-w-[380px] md:max-w-[420px] object-contain transition-all bg-transparent"
        />
      )}
    </div>
  );
};



