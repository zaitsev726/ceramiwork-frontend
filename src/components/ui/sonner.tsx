import { useEffect, useState } from 'react';
import { Toaster as Sonner } from 'sonner';

type ToasterProps = React.ComponentProps<typeof Sonner>;

/**
 * Премиальный Toaster для уведомлений ИнвестПро
 *
 * Особенности:
 * - Автоматическое определение темной/светлой темы
 * - Премиальные тени и анимации
 * - Системные цвета темы
 * - Backdrop blur для глубины
 * - Rich colors для success/error
 */
const Toaster = ({ ...props }: ToasterProps) => {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    // Определяем тему на основе класса .dark на document.documentElement
    const checkTheme = () => {
      const isDark = document.documentElement.classList.contains('dark');
      setTheme(isDark ? 'dark' : 'light');
    };

    // Проверяем тему при монтировании
    checkTheme();

    // Наблюдаем за изменениями класса dark
    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class']
    });

    return () => observer.disconnect();
  }, []);

  return (
    <Sonner
      theme={theme}
      className='toaster group'
      toastOptions={{
        classNames: {
          toast:
            'group toast bg-card/95 backdrop-blur-sm text-foreground border border-border shadow-xl rounded-xl',
          description: 'text-muted-foreground text-sm',
          actionButton:
            'bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 shadow-lg rounded-lg',
          cancelButton:
            'bg-muted text-muted-foreground hover:bg-muted/80 transition-all duration-300 rounded-lg',
          closeButton:
            'bg-card text-muted-foreground border border-border hover:bg-muted transition-all duration-300'
        }
      }}
      {...props}
    />
  );
};

export { Toaster };
