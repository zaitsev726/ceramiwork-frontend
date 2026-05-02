import { FC, useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Eye } from 'lucide-react';
import { FileByIdViewer } from './FileByIdViewer';

interface FilePreviewButtonProps {
  fileId: string;
  fileName?: string;
  /** Вариант отображения кнопки */
  variant?: 'default' | 'outline' | 'ghost';
  /** Размер кнопки */
  size?: 'default' | 'sm' | 'lg' | 'icon';
  /** Показывать только иконку без текста */
  iconOnly?: boolean;
  /** Дополнительные CSS классы для кнопки */
  className?: string;
}

/**
 * Переиспользуемый компонент для просмотра содержимого файла в модальном окне
 * 
 * @example
 * // С текстом
 * <FilePreviewButton fileId="123" fileName="Договор.pdf" />
 * 
 * @example
 * // Только иконка
 * <FilePreviewButton fileId="123" iconOnly size="sm" variant="ghost" />
 */
export const FilePreviewButton: FC<FilePreviewButtonProps> = ({
  fileId,
  fileName,
  variant = 'outline',
  size = 'default',
  iconOnly = false,
  className = ''
}) => {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          onClick={() => setOpen(true)}
          variant={variant}
          size={size}
          className={`hover:shadow-md cursor-pointer ${className}`}
        >
          <Eye className={iconOnly ? 'h-4 w-4' : 'h-5 w-5 mr-2'} />
          {!iconOnly && 'Посмотреть'}
        </Button>
      </DialogTrigger>
      <DialogContent className='bg-white !max-w-5xl'>
        <DialogHeader>
          <DialogTitle>
            {fileName ? `Предпросмотр: ${fileName}` : 'Предпросмотр файла'}
          </DialogTitle>
        </DialogHeader>
        <div className='mt-2'>
          <FileByIdViewer fileId={fileId} fileName={fileName} />
        </div>
      </DialogContent>
    </Dialog>
  );
};
