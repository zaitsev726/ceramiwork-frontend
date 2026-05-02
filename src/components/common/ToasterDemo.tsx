import { FC } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle, CheckCircle2, Info, XCircle } from 'lucide-react';

/**
 * Компонент для тестирования премиальных уведомлений Toaster
 *
 * Проверяет:
 * - Системные цвета (primary, destructive из темы)
 * - Акцентные границы
 * - Backdrop blur эффекты
 * - Премиальные анимации
 */
export const ToasterDemo: FC = () => {
  const showSuccessToast = () => {
    toast.success('Данные успешно сохранены', {
      description: 'Все изменения применены к проекту',
      duration: 4000
    });
  };

  const showErrorToast = () => {
    toast.error('Не удалось загрузить данные', {
      description: 'Проверьте подключение к интернету',
      duration: 4000
    });
  };

  const showWarningToast = () => {
    toast.warning('Некоторые поля не заполнены', {
      description: 'Заполните обязательные поля перед сохранением',
      duration: 4000
    });
  };

  const showInfoToast = () => {
    toast.info('Проект находится на модерации', {
      description: 'Ожидайте уведомление о проверке',
      duration: 4000
    });
  };

  const showCustomToast = () => {
    toast.success('Инвестиция добавлена', {
      description: 'Сумма: 1 000 000 ₽',
      icon: <CheckCircle2 className='h-5 w-5' />,
      duration: 5000,
      action: {
        label: 'Отменить',
        onClick: () => toast.info('Действие отменено')
      }
    });
  };

  const showPromiseToast = () => {
    const promise = new Promise(resolve => setTimeout(resolve, 3000));

    toast.promise(promise, {
      loading: 'Сохранение данных...',
      success: 'Проект успешно сохранен',
      error: 'Ошибка при сохранении'
    });
  };

  return (
    <Card className='shadow-lg hover:shadow-xl transition-all duration-300'>
      <CardHeader className='pb-3'>
        <CardTitle className='text-2xl font-bold text-foreground flex items-center gap-3'>
          <Info className='h-6 w-6 text-primary' />
          Демо: Премиальные уведомления
        </CardTitle>
        <p className='text-sm text-muted-foreground mt-2'>
          Проверка системных цветов и премиального дизайна
        </p>
      </CardHeader>
      <CardContent className='space-y-4'>
        <div className='grid grid-cols-2 gap-4'>
          <Button onClick={showSuccessToast} variant='default' className='flex items-center gap-2'>
            <CheckCircle2 className='h-4 w-4' />
            Success Toast
          </Button>

          <Button
            onClick={showErrorToast}
            variant='destructive'
            className='flex items-center gap-2'>
            <XCircle className='h-4 w-4' />
            Error Toast
          </Button>

          <Button onClick={showWarningToast} variant='outline' className='flex items-center gap-2'>
            <AlertTriangle className='h-4 w-4' />
            Warning Toast
          </Button>

          <Button onClick={showInfoToast} variant='secondary' className='flex items-center gap-2'>
            <Info className='h-4 w-4' />
            Info Toast
          </Button>
        </div>

        <div className='pt-4 border-t border-border space-y-3'>
          <Button onClick={showCustomToast} variant='outline' className='w-full'>
            Custom Toast с Action
          </Button>

          <Button onClick={showPromiseToast} variant='outline' className='w-full'>
            Promise Toast
          </Button>
        </div>

        <div className='pt-4 border-t border-border'>
          <div className='bg-accent/10 border border-accent rounded-lg p-4'>
            <p className='text-sm font-semibold text-foreground mb-2'>✅ Проверьте цвета:</p>
            <ul className='text-xs text-muted-foreground space-y-1'>
              <li>
                🟢 Success: зеленый из <code className='text-primary'>--primary</code>
              </li>
              <li>
                🔴 Error: красный из <code className='text-destructive'>--destructive</code>
              </li>
              <li>🟠 Warning: оранжевый #F59E0B</li>
              <li>🔵 Info: синий #3B82F6</li>
            </ul>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
