import { FC, useRef, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import * as VisuallyHidden from '@radix-ui/react-visually-hidden';
import { useFindAllProjectImagesQuery } from '@/clients/projects/image/projectImageApi';
import { useWrappedRTKQuery } from '@/utils/rtk/WrappedQueryResult';
import { QueryHandler } from '@/components/common/DataQuery';
import { ProjectImagePreview } from '@/clients/projects/image/dto/response/ProjectImagePreview';
import { FileByIdContent } from '@/components/common/File/FileByIdContent';
import { ChevronLeft, ChevronRight, Images, Maximize2, X } from 'lucide-react';

export const ProjectGallery: FC<{ projectId: string }> = ({ projectId }) => {
  const projectImagesQuery = useWrappedRTKQuery(
    useFindAllProjectImagesQuery({ projectId })
  ).flatMap(it => it.data);

  return (
    <QueryHandler {...projectImagesQuery}>
      {images => {
        if (images.length === 0) {
          return (
            <Card className='shadow-lg border-l-4 border-l-muted'>
              <CardContent className='p-8 text-center'>
                <Images className='h-12 w-12 text-muted-foreground mx-auto mb-3' />
                <p className='text-muted-foreground'>Нет изображений</p>
              </CardContent>
            </Card>
          );
        }
        return <ProjectGalleryContent images={images} />;
      }}
    </QueryHandler>
  );
};

const ProjectGalleryContent: FC<{ images: ProjectImagePreview[] }> = ({ images }) => {
  const [activeImage, setActiveImage] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const thumbnailsRef = useRef<HTMLDivElement>(null);

  const goToPrevious = () => {
    setActiveImage(prev => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setActiveImage(prev => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const scrollThumbnails = (direction: 'left' | 'right') => {
    if (thumbnailsRef.current) {
      const scrollAmount = 200;
      thumbnailsRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const handleImageChange = (idx: number) => {
    setActiveImage(idx);
    // Scroll thumbnail into view
    if (thumbnailsRef.current) {
      const thumbnail = thumbnailsRef.current.children[idx] as HTMLElement;
      if (thumbnail) {
        thumbnail.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    }
  };

  return (
    <>
      <Card className='shadow-lg hover:shadow-xl transition-shadow duration-300 border-l-4 border-l-primary'>
        <CardContent className='p-0'>
          {/* Main Image Viewer */}
          <div className='relative bg-muted/20 overflow-hidden rounded-t-lg'>
            <div className='relative w-full' style={{ aspectRatio: '16/9' }}>
              <div className='w-full h-full cursor-zoom-in' onClick={() => setIsFullscreen(true)}>
                <FileByIdContent
                  fileId={images[activeImage].fileId}
                  className='w-full h-full object-contain'
                />
              </div>

              {/* Image Counter Badge */}
              <div className='absolute top-4 right-4 bg-background/90 backdrop-blur-sm rounded-lg px-3 py-1.5 shadow-lg border border-border'>
                <p className='text-sm font-semibold text-foreground'>
                  {activeImage + 1} / {images.length}
                </p>
              </div>

              {/* Fullscreen Button */}
              <Button
                variant='outline'
                size='icon'
                className='absolute bottom-4 right-4 bg-background/90 backdrop-blur-sm hover:bg-background hover:scale-110 shadow-lg transition-all duration-300'
                onClick={() => setIsFullscreen(true)}>
                <Maximize2 className='h-5 w-5' />
              </Button>

              {/* Navigation Buttons */}
              {images.length > 1 && (
                <>
                  <Button
                    variant='outline'
                    size='icon'
                    className='absolute left-4 top-1/2 -translate-y-1/2 bg-background/90 backdrop-blur-sm hover:bg-background hover:scale-110 shadow-lg transition-all duration-300'
                    onClick={goToPrevious}>
                    <ChevronLeft className='h-6 w-6' />
                  </Button>

                  <Button
                    variant='outline'
                    size='icon'
                    className='absolute right-4 top-1/2 -translate-y-1/2 bg-background/90 backdrop-blur-sm hover:bg-background hover:scale-110 shadow-lg transition-all duration-300'
                    onClick={goToNext}>
                    <ChevronRight className='h-6 w-6' />
                  </Button>
                </>
              )}
            </div>
          </div>

          {/* Thumbnails Strip */}
          <div className='relative p-4 bg-gradient-to-r from-muted/30 to-muted/10 border-t border-border'>
            {images.length > 4 && (
              <>
                <Button
                  variant='ghost'
                  size='icon'
                  className='absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-background/90 backdrop-blur-sm hover:bg-background shadow-lg transition-all duration-300'
                  onClick={() => scrollThumbnails('left')}>
                  <ChevronLeft className='h-4 w-4' />
                </Button>

                <Button
                  variant='ghost'
                  size='icon'
                  className='absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-background/90 backdrop-blur-sm hover:bg-background shadow-lg transition-all duration-300'
                  onClick={() => scrollThumbnails('right')}>
                  <ChevronRight className='h-4 w-4' />
                </Button>
              </>
            )}

            <div
              ref={thumbnailsRef}
              className='flex gap-3 overflow-x-auto scrollbar-hide scroll-smooth px-8'
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
              {images.map((img, idx) => (
                <div
                  key={img.fileId}
                  onClick={() => handleImageChange(idx)}
                  className='flex-shrink-0'>
                  <FileByIdContent
                    fileId={img.fileId}
                    className={`w-24 h-16 object-cover rounded-md cursor-pointer transition-all duration-300 ${
                      activeImage === idx
                        ? 'ring-2 ring-primary ring-offset-2 ring-offset-background scale-105 shadow-lg'
                        : 'opacity-60 hover:opacity-100 hover:scale-105 hover:shadow-md'
                    }`}
                  />
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Fullscreen Modal */}
      <Dialog open={isFullscreen} onOpenChange={setIsFullscreen}>
        <DialogContent
          className='!max-w-[95vw] w-full max-h-[95vh] p-6 bg-transparent border-0 overflow-hidden'
          showCloseButton={false}>
          <VisuallyHidden.Root>
            <DialogTitle>Просмотр изображения</DialogTitle>
          </VisuallyHidden.Root>

          <div className='flex flex-col h-full gap-4 max-h-[88vh]'>
            {/* Image Counter Badge - Above Image */}
            <div className='flex-shrink-0 flex justify-center'>
              <div className='bg-background/95 backdrop-blur-md rounded-lg px-4 py-2 shadow-xl border-2 border-border'>
                <p className='text-sm font-semibold text-foreground'>
                  {activeImage + 1} / {images.length}
                </p>
              </div>
            </div>

            {/* Image Container with Navigation */}
            <div className='flex items-center gap-4 flex-1 min-h-0'>
              {/* Left Navigation Button - Outside Image */}
              {images.length > 1 && (
                <Button
                  variant='outline'
                  size='icon'
                  className='bg-background/95 backdrop-blur-sm hover:bg-background hover:scale-110 shadow-xl transition-all duration-300 border-2 flex-shrink-0'
                  onClick={goToPrevious}>
                  <ChevronLeft className='h-6 w-6' />
                </Button>
              )}

              {/* Image */}
              <div className='flex-1 h-full overflow-hidden rounded-lg bg-background/98 backdrop-blur-xl border-2 border-border shadow-2xl flex items-center justify-center'>
                <FileByIdContent
                  fileId={images[activeImage].fileId}
                  className='w-full h-full object-contain'
                />
              </div>

              {/* Right Navigation Button - Outside Image */}
              {images.length > 1 && (
                <Button
                  variant='outline'
                  size='icon'
                  className='bg-background/95 backdrop-blur-sm hover:bg-background hover:scale-110 shadow-xl transition-all duration-300 border-2 flex-shrink-0'
                  onClick={goToNext}>
                  <ChevronRight className='h-6 w-6' />
                </Button>
              )}
            </div>
          </div>

          {/* Enhanced Close Button */}
          <Button
            variant='outline'
            size='icon'
            className='absolute top-4 right-4 bg-background/95 backdrop-blur-sm hover:bg-destructive hover:text-destructive-foreground hover:scale-110 shadow-xl transition-all duration-300 border-2 z-50'
            onClick={() => setIsFullscreen(false)}>
            <X className='h-5 w-5' />
          </Button>
        </DialogContent>
      </Dialog>
    </>
  );
};
