import type { FC } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatedTimeline } from './AnimatedTimeline';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  AlertCircle,
  ArrowRight,
  Building2,
  CheckCircle2,
  Eye,
  FileText,
  Home,
  PieChart,
  Smartphone,
  TrendingUp,
  Users,
  Wallet
} from 'lucide-react';

export const LandingPage: FC = () => {
  const navigate = useNavigate();

  const handleNavigateToProjects = () => {
    navigate('/projects');
  };

  return (
    <div className='min-h-screen bg-gradient-to-b from-background to-muted/30'>
      {/* Hero Section */}
      <section className='relative overflow-hidden'>
        <div className='absolute inset-0 bg-grid-pattern opacity-5' />
        <div className='container mx-auto px-4 py-20 md:py-32 relative'>
          <div className='max-w-5xl mx-auto text-center space-y-8'>
            {/* Main Heading */}
            <h1 className='text-4xl md:text-6xl font-bold text-foreground leading-tight'>
              Участвуйте в строительных проектах{' '}
              <span className='bg-gradient-to-r from-primary to-primary bg-clip-text text-transparent'>
                от 100 000 ₽
              </span>{' '}
              с полной прозрачностью
            </h1>

            {/* Subheading */}
            <p className='text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed'>
              Платформа <strong className='text-foreground'>Капитал</strong> предлагает доступ к
              строительным проектам с интерактивным контролем хода работ и автоматизированным
              документооборотом через ЭДО.
            </p>

            {/* CTA Buttons */}
            <div className='flex flex-col sm:flex-row gap-4 justify-center items-center pt-6'>
              <Button
                size='lg'
                className='group shadow-xl hover:shadow-2xl transition-all duration-300 text-base px-8 py-6'
                onClick={handleNavigateToProjects}>
                Посмотреть проекты
                <ArrowRight className='ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform' />
              </Button>
              <Button
                size='lg'
                variant='outline'
                className='shadow-lg hover:shadow-xl transition-all duration-300 text-base px-8 py-6'
                onClick={() => {
                  document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
                }}>
                Посмотреть, как это работает
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Типы проектов Section */}
      <section className='py-20 bg-muted/30'>
        <div className='container mx-auto px-4'>
          <div className='text-center mb-16'>
            <Badge variant='outline' className='mb-4 px-4 py-2'>
              Варианты участия
            </Badge>
            <h2 className='text-3xl md:text-4xl font-bold text-foreground mb-4'>
              Выберите подходящий формат участия
            </h2>
            <p className='text-lg text-muted-foreground max-w-2xl mx-auto'>
              В Капитал представлены три типа проектов с разными условиями и возможностями
            </p>
          </div>

          <div className='grid md:grid-cols-1 lg:grid-cols-3 gap-6 max-w-7xl mx-auto'>
            {/* Карточка 1: Групповые проекты */}
            <Card className='shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 border-l-4 border-l-muted-foreground group'>
              <CardHeader>
                <div className='bg-muted/20 w-14 h-14 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform'>
                  <Building2 className='h-7 w-7 text-muted-foreground' />
                </div>
                <CardTitle className='text-xl'>Групповые проекты</CardTitle>
                <CardDescription className='text-base'>
                  Объединяют несколько объектов в один комплекс (например, поселок)
                </CardDescription>
              </CardHeader>
              <CardContent className='space-y-4'>
                <p className='text-sm font-semibold text-muted-foreground'>Назначение:</p>
                <p className='text-sm text-muted-foreground'>
                  Используются для навигации и представления общей концепции
                </p>
                <ul className='space-y-2 text-sm text-muted-foreground'>
                  <li className='flex items-start gap-2'>
                    <div className='h-1.5 w-1.5 rounded-full bg-muted-foreground mt-2' />
                    <span>Не предназначены для покупки</span>
                  </li>
                  <li className='flex items-start gap-2'>
                    <div className='h-1.5 w-1.5 rounded-full bg-muted-foreground mt-2' />
                    <span>Содержат несколько подпроектов</span>
                  </li>
                  <li className='flex items-start gap-2'>
                    <div className='h-1.5 w-1.5 rounded-full bg-muted-foreground mt-2' />
                    <span>Общая визуализация комплекса</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Карточка 2: Долевые проекты */}
            <Card className='shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 border-l-4 border-l-primary group'>
              <CardHeader>
                <div className='bg-primary/10 w-14 h-14 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform'>
                  <Users className='h-7 w-7 text-primary' />
                </div>
                <CardTitle className='text-xl'>Долевое участие</CardTitle>
                <CardDescription className='text-base font-semibold text-foreground'>
                  Доступность и простота
                </CardDescription>
              </CardHeader>
              <CardContent className='space-y-4'>
                <p className='text-sm text-muted-foreground'>
                  Участие в проекте вместе с другими покупателями
                </p>
                <ul className='space-y-2 text-sm'>
                  <li className='flex items-start gap-2'>
                    <CheckCircle2 className='h-4 w-4 text-primary mt-0.5 flex-shrink-0' />
                    <span>
                      <strong className='text-foreground'>Порог входа:</strong> От 100 000 ₽
                      (покупка доли)
                    </span>
                  </li>
                  <li className='flex items-start gap-2'>
                    <CheckCircle2 className='h-4 w-4 text-primary mt-0.5 flex-shrink-0' />
                    <span>
                      <strong className='text-foreground'>Доходность:</strong> 15-20% годовых
                    </span>
                  </li>
                  <li className='flex items-start gap-2'>
                    <CheckCircle2 className='h-4 w-4 text-primary mt-0.5 flex-shrink-0' />
                    <span>
                      <strong className='text-foreground'>Гибкость:</strong> Можно купить несколько
                      долей
                    </span>
                  </li>
                  <li className='flex items-start gap-2'>
                    <AlertCircle className='h-4 w-4 text-orange-500 mt-0.5 flex-shrink-0' />
                    <span>
                      <strong className='text-foreground'>Условие запуска:</strong> Проект
                      начинается только после выкупа всех долей
                    </span>
                  </li>
                </ul>
                <p className='text-xs text-muted-foreground italic pt-2'>
                  Для кого: Первые шаги в проектах, диверсификация портфеля
                </p>
              </CardContent>
            </Card>

            {/* Карточка 3: Проект целиком */}
            <Card className='shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 border-l-4 border-l-primary group'>
              <CardHeader>
                <div className='bg-primary/10 w-14 h-14 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform'>
                  <Home className='h-7 w-7 text-primary' />
                </div>
                <CardTitle className='text-xl'>Проект целиком</CardTitle>
                <CardDescription className='text-base font-semibold text-foreground'>
                  Максимальный контроль и доходность
                </CardDescription>
              </CardHeader>
              <CardContent className='space-y-4'>
                <p className='text-sm text-muted-foreground'>
                  Полное финансирование проекта одним покупателем
                </p>
                <ul className='space-y-2 text-sm'>
                  <li className='flex items-start gap-2'>
                    <CheckCircle2 className='h-4 w-4 text-primary mt-0.5 flex-shrink-0' />
                    <span>
                      <strong className='text-foreground'>Доходность:</strong> 20-25% годовых (выше)
                    </span>
                  </li>
                  <li className='flex items-start gap-2'>
                    <CheckCircle2 className='h-4 w-4 text-primary mt-0.5 flex-shrink-0' />
                    <span>
                      <strong className='text-foreground'>Безопасность:</strong> Договоры на имя
                      покупателя на всех этапах
                    </span>
                  </li>
                  <li className='flex items-start gap-2'>
                    <CheckCircle2 className='h-4 w-4 text-primary mt-0.5 flex-shrink-0' />
                    <span>
                      <strong className='text-foreground'>Контроль:</strong> Полное владение на всех
                      стадиях
                    </span>
                  </li>
                  <li className='flex items-start gap-2'>
                    <AlertCircle className='h-4 w-4 text-orange-500 mt-0.5 flex-shrink-0' />
                    <span>
                      <strong className='text-foreground'>Порог входа:</strong> Высокий (оплата
                      траншами по мере строительства)
                    </span>
                  </li>
                  <li className='flex items-start gap-2'>
                    <CheckCircle2 className='h-4 w-4 text-primary mt-0.5 flex-shrink-0' />
                    <span>
                      <strong className='text-foreground'>Гарантии:</strong> Застройщик — подрядчик,
                      вы — заказчик
                    </span>
                  </li>
                </ul>
                <p className='text-xs text-muted-foreground italic pt-2'>
                  Для кого: Опытные участники, готовые к крупным вложениям
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id='how-it-works' className='py-20 bg-background'>
        <div className='container mx-auto px-4'>
          <div className='text-center mb-16'>
            <Badge variant='outline' className='mb-4 px-4 py-2'>
              Простой процесс
            </Badge>
            <h2 className='text-3xl md:text-4xl font-bold text-foreground mb-4'>
              Как начать участвовать
            </h2>
            <p className='text-lg text-muted-foreground max-w-2xl mx-auto'>
              От выбора проекта до получения дохода — прозрачный путь
            </p>
          </div>

          {/* Анимированный Timeline */}
          <AnimatedTimeline />
        </div>
      </section>

      {/* Advantages Section */}
      <section className='py-20 bg-muted/30'>
        <div className='container mx-auto px-4'>
          <div className='text-center mb-16'>
            <Badge variant='outline' className='mb-4 px-4 py-2'>
              Почему Капитал
            </Badge>
            <h2 className='text-3xl md:text-4xl font-bold text-foreground mb-4'>
              Наши преимущества
            </h2>
            <p className='text-lg text-muted-foreground max-w-2xl mx-auto'>
              Технологии и сервис для вашего комфорта
            </p>
          </div>

          <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto'>
            {/* Advantage 1: Низкий порог входа */}
            <Card className='group shadow-lg hover:shadow-2xl transition-all duration-300 border-l-4 border-l-primary hover:scale-105'>
              <CardHeader className='pb-4'>
                <div className='bg-primary/10 w-16 h-16 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform'>
                  <Wallet className='h-8 w-8 text-primary' />
                </div>
                <CardTitle className='text-xl'>Низкий порог входа</CardTitle>
                <CardDescription className='text-base font-medium'>
                  Доступность для каждого
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className='text-muted-foreground leading-relaxed'>
                  Стоимость одной доли начинается от{' '}
                  <strong className='text-primary'>100 000 ₽</strong> — инвестиции в недвижимость
                  теперь доступны каждому.
                </p>
              </CardContent>
            </Card>

            {/* Advantage 2: Высокая доходность */}
            <Card className='group shadow-lg hover:shadow-2xl transition-all duration-300 border-l-4 border-l-primary hover:scale-105'>
              <CardHeader className='pb-4'>
                <div className='bg-primary/10 w-16 h-16 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform'>
                  <TrendingUp className='h-8 w-8 text-primary' />
                </div>
                <CardTitle className='text-xl'>Высокая доходность</CardTitle>
                <CardDescription className='text-base font-medium'>
                  Выгоднее банковских вкладов
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className='text-muted-foreground leading-relaxed'>
                  <strong className='text-primary'>15-25% годовых</strong> — значительно опережает
                  традиционные финансовые инструменты.
                </p>
              </CardContent>
            </Card>

            {/* Advantage 3: Полная прозрачность (объединено с дорожной картой) */}
            <Card className='group shadow-lg hover:shadow-2xl transition-all duration-300 border-l-4 border-l-primary hover:scale-105'>
              <CardHeader className='pb-4'>
                <div className='bg-primary/10 w-16 h-16 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform'>
                  <Eye className='h-8 w-8 text-primary' />
                </div>
                <CardTitle className='text-xl'>Полная прозрачность</CardTitle>
                <CardDescription className='text-base font-medium'>
                  Контроль на каждом этапе
                </CardDescription>
              </CardHeader>
              <CardContent className='space-y-3'>
                <p className='text-muted-foreground leading-relaxed'>
                  Отслеживайте прогресс строительства в режиме реального времени через интерактивную
                  дорожную карту с фото, документами и финансовыми отчетами.
                </p>
                <ul className='space-y-2 text-sm text-muted-foreground'>
                  <li className='flex items-start gap-2'>
                    <CheckCircle2 className='h-4 w-4 text-primary mt-0.5 flex-shrink-0' />
                    <span>Визуализация всех стадий</span>
                  </li>
                  <li className='flex items-start gap-2'>
                    <CheckCircle2 className='h-4 w-4 text-primary mt-0.5 flex-shrink-0' />
                    <span>Прозрачность траншей</span>
                  </li>
                  <li className='flex items-start gap-2'>
                    <CheckCircle2 className='h-4 w-4 text-primary mt-0.5 flex-shrink-0' />
                    <span>Фотофиксация прогресса</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Advantage 4: Электронный документооборот */}
            <Card className='group shadow-lg hover:shadow-2xl transition-all duration-300 border-l-4 border-l-primary hover:scale-105'>
              <CardHeader className='pb-4'>
                <div className='bg-primary/10 w-16 h-16 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform'>
                  <FileText className='h-8 w-8 text-primary' />
                </div>
                <CardTitle className='text-xl'>Электронный документооборот</CardTitle>
                <CardDescription className='text-base font-medium'>
                  ЭДО через Контур
                </CardDescription>
              </CardHeader>
              <CardContent className='space-y-3'>
                <p className='text-muted-foreground leading-relaxed'>
                  Подписывайте договоры онлайн через Контур.Диадок и Контур.Сайн с юридически
                  значимой ЭЦП.
                </p>
                <ul className='space-y-2 text-sm text-muted-foreground'>
                  <li className='flex items-start gap-2'>
                    <CheckCircle2 className='h-4 w-4 text-primary mt-0.5 flex-shrink-0' />
                    <span>Мгновенное формирование документов</span>
                  </li>
                  <li className='flex items-start gap-2'>
                    <CheckCircle2 className='h-4 w-4 text-primary mt-0.5 flex-shrink-0' />
                    <span>Безопасное хранение</span>
                  </li>
                  <li className='flex items-start gap-2'>
                    <CheckCircle2 className='h-4 w-4 text-primary mt-0.5 flex-shrink-0' />
                    <span>Полная юридическая сила</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Advantage 5: Портфель участника */}
            <Card className='group shadow-lg hover:shadow-2xl transition-all duration-300 border-l-4 border-l-primary hover:scale-105'>
              <CardHeader className='pb-4'>
                <div className='bg-primary/10 w-16 h-16 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform'>
                  <PieChart className='h-8 w-8 text-primary' />
                </div>
                <CardTitle className='text-xl'>Портфель участника</CardTitle>
                <CardDescription className='text-base font-medium'>
                  Единая панель управления
                </CardDescription>
              </CardHeader>
              <CardContent className='space-y-3'>
                <p className='text-muted-foreground leading-relaxed'>
                  Управляйте всеми проектами через интуитивный дашборд с аналитикой и отчетами.
                </p>
                <ul className='space-y-2 text-sm text-muted-foreground'>
                  <li className='flex items-start gap-2'>
                    <CheckCircle2 className='h-4 w-4 text-primary mt-0.5 flex-shrink-0' />
                    <span>Аналитика доходности</span>
                  </li>
                  <li className='flex items-start gap-2'>
                    <CheckCircle2 className='h-4 w-4 text-primary mt-0.5 flex-shrink-0' />
                    <span>История операций</span>
                  </li>
                  <li className='flex items-start gap-2'>
                    <CheckCircle2 className='h-4 w-4 text-primary mt-0.5 flex-shrink-0' />
                    <span>Автоматические уведомления</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Advantage 6: Максимальное удобство */}
            <Card className='group shadow-lg hover:shadow-2xl transition-all duration-300 border-l-4 border-l-primary hover:scale-105'>
              <CardHeader className='pb-4'>
                <div className='bg-primary/10 w-16 h-16 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform'>
                  <Smartphone className='h-8 w-8 text-primary' />
                </div>
                <CardTitle className='text-xl'>Максимальное удобство</CardTitle>
                <CardDescription className='text-base font-medium'>
                  Всё в одном приложении
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className='text-muted-foreground leading-relaxed'>
                  Все функции в одном приложении — от участия в проекте до подписания документов и
                  отслеживания строительства.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className='py-16 bg-gradient-to-r from-primary/10 to-background relative overflow-hidden'>
        <div className='absolute inset-0 bg-grid-pattern opacity-5' />
        <div className='container mx-auto px-4 relative'>
          <div className='max-w-3xl mx-auto'>
            <Card className='shadow-xl border-t-4 border-t-primary bg-card/95 backdrop-blur-sm'>
              <CardHeader className='text-center pb-6'>
                <CardTitle className='text-3xl md:text-4xl font-bold mb-4'>
                  Готовы начать?
                </CardTitle>
                <CardDescription className='text-lg'>
                  Изучите доступные проекты и выберите подходящий формат участия
                </CardDescription>
              </CardHeader>
              <CardContent className='space-y-6'>
                <div className='flex flex-col sm:flex-row gap-4 justify-center'>
                  <Button
                    size='lg'
                    className='group shadow-xl hover:shadow-2xl transition-all duration-300 text-lg px-10 py-7 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary'
                    onClick={handleNavigateToProjects}>
                    Посмотреть проекты
                    <ArrowRight className='ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform' />
                  </Button>
                  {/*<Button*/}
                  {/*    size='lg'*/}
                  {/*    variant='outline'*/}
                  {/*    className='shadow-lg hover:shadow-xl transition-all duration-300 text-lg px-10 py-7 border-primary/50 hover:border-primary hover:bg-primary/10'*/}
                  {/*    onClick={() => navigate(routesPath.info.contacts)}>*/}
                  {/*    Связаться с нами*/}
                  {/*</Button>*/}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};
