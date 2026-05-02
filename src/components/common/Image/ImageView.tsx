import React, { useState, useRef, useEffect } from 'react';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { cn } from '@/lib/utils';
import { FileByIdContent } from '@/components/common/File/FileByIdContent';

export interface ProductImageProps {
  id: string;
  mode: 'crop' | 'contain';
  aspectRatio?: number; // для режима crop (ширина/высота, например 16/9)
  className?: string;
}

export const ImageComponent: React.FC<ProductImageProps> = ({
                                                            id,
                                                            mode = 'crop',
                                                            aspectRatio = 1, // по умолчанию квадрат
                                                            className
                                                          }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  if (mode === 'crop') {
    return (
      <div className={cn("overflow-hidden bg-muted", className)}>
        <AspectRatio ratio={aspectRatio}>
          <div className="relative w-full h-full">
            <FileByIdContent
              fileId={id}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        </AspectRatio>
      </div>
    );
  }

  // Режим contain с заполнением фона
  return (
    <div
      ref={containerRef}
      className={cn("relative w-full h-full bg-muted overflow-hidden", className)}
    >
      {/* Фоновое изображение (заблюренное) */}
      <div className="absolute inset-0">
        <FileByIdContent
          fileId={id}
          className="w-full h-full object-cover blur-lg scale-110 opacity-30"
        />
      </div>

      {/* Основное изображение */}
      <div className="relative z-10 w-full h-full flex items-center justify-center">
        <FileByIdContent
          fileId={id}
          className="max-w-full max-h-full object-contain"
        />
      </div>

      {/* Градиентные края для лучшего перехода */}
      <div className="absolute inset-0 bg-gradient-to-r from-muted/20 via-transparent to-muted/20 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-muted/20 via-transparent to-muted/20 pointer-events-none" />
    </div>
  );
};