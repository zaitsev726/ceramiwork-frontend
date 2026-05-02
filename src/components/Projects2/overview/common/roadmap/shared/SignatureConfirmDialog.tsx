/**
 * SignatureConfirmDialog - Модальное окно подтверждения подписи
 * 
 * Переиспользуемый компонент для подтверждения подписи документа.
 * Используется в LAND_PLOT и других типах этапов.
 */

import { FC, ReactNode } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { AlertTriangle, Loader2 } from 'lucide-react';

interface SignatureConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  isLoading: boolean;
  title: string;
  description: string | ReactNode;
  confirmButtonText?: string;
  cancelButtonText?: string;
}

/**
 * Модальное окно подтверждения подписи
 * Используется для подтверждения подписи контрагента (админ) и покупателя
 */
export const SignatureConfirmDialog: FC<SignatureConfirmDialogProps> = ({
  open,
  onOpenChange,
  onConfirm,
  isLoading,
  title,
  description,
  confirmButtonText = 'Подтвердить',
  cancelButtonText = 'Отмена'
}) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='sm:max-w-[500px]'>
        <DialogHeader>
          <DialogTitle className='flex items-center gap-2 text-lg'>
            <AlertTriangle className='h-5 w-5 text-amber-500' />
            {title}
          </DialogTitle>
          <DialogDescription className='text-base pt-2'>{description}</DialogDescription>
        </DialogHeader>

        <div className='p-4 bg-amber-50 border border-amber-200 rounded-md'>
          <p className='text-sm text-amber-900 font-medium'>⚠️ Это действие нельзя отменить</p>
          <p className='text-xs text-amber-700 mt-1'>
            Убедитесь, что документ действительно подписан, прежде чем подтверждать
          </p>
        </div>

        <DialogFooter className='gap-2'>
          <Button variant='outline' onClick={() => onOpenChange(false)} disabled={isLoading}>
            {cancelButtonText}
          </Button>
          <Button
            onClick={onConfirm}
            disabled={isLoading}
            className='bg-primary text-primary-foreground'>
            {isLoading ? (
              <>
                <Loader2 className='h-4 w-4 mr-2 animate-spin' />
                Подтверждение...
              </>
            ) : (
              confirmButtonText
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
