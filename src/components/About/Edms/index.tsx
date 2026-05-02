import { FC } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  FileCheck,
  FileSearch,
  Globe,
  Lock,
  Shield,
  Sparkles,
  Zap
} from 'lucide-react';

const EDOPage: FC = () => {
  return (
    <div className='min-h-screen bg-gradient-to-br from-background via-muted/20 to-background'>
      {/* Hero Section */}
      <section className='py-16 px-4'>
        <div className='container mx-auto max-w-6xl'>
          <div className='text-center mb-16'>
            <Badge variant='outline' className='mb-4 px-4 py-2'>
              <FileCheck className='h-4 w-4 mr-2' />
              Электронный документооборот
            </Badge>
            <h1 className='text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight'>
              Современный ЭДО —{' '}
              <span className='bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent'>
                быстро, надежно, юридически значимо
              </span>
            </h1>
            <p className='text-xl text-muted-foreground mb-4 max-w-3xl mx-auto leading-relaxed'>
              Партнерство с <strong className='text-foreground'>СКБ Контур</strong> для
              обеспечения безопасного юридического оформления инвестиций
            </p>
            <p className='text-base text-muted-foreground max-w-4xl mx-auto leading-relaxed'>
              Электронный документооборот полностью трансформирует процесс инвестирования в
              строительные проекты, устраняя необходимость личных встреч и бумажной волокиты.
              Благодаря интеграции с Контур, все документы подписываются онлайн, имеют полную
              юридическую силу и доступны из любой точки мира.
            </p>
          </div>

          {/* Key Statistics */}
          <div className='grid grid-cols-2 md:grid-cols-4 gap-6 mb-16'>
            <Card className='shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-l-primary'>
              <CardContent className='pt-6 text-center'>
                <div className='text-3xl font-bold text-primary mb-2'>100%</div>
                <p className='text-sm text-muted-foreground'>Юридическая сила</p>
              </CardContent>
            </Card>
            <Card className='shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-l-primary'>
              <CardContent className='pt-6 text-center'>
                <div className='text-3xl font-bold text-primary mb-2'>24/7</div>
                <p className='text-sm text-muted-foreground'>Доступность</p>
              </CardContent>
            </Card>
            <Card className='shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-l-primary'>
              <CardContent className='pt-6 text-center'>
                <div className='text-3xl font-bold text-primary mb-2'>3 мин</div>
                <p className='text-sm text-muted-foreground'>Подписание</p>
              </CardContent>
            </Card>
            <Card className='shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-l-primary'>
              <CardContent className='pt-6 text-center'>
                <div className='text-3xl font-bold text-primary mb-2'>0₽</div>
                <p className='text-sm text-muted-foreground'>Для инвесторов</p>
              </CardContent>
            </Card>
          </div>

          {/* Key Advantages */}
          <div className='mb-16'>
            <div className='text-center mb-12'>
              <h2 className='text-3xl md:text-4xl font-bold text-foreground mb-4'>
                Ключевые преимущества ЭДО
              </h2>
              <p className='text-lg text-muted-foreground max-w-2xl mx-auto'>
                Современные технологии для безопасного и удобного управления документами
              </p>
            </div>

            <div className='grid md:grid-cols-2 gap-6'>
              {/* Advantage 1 */}
              <Card className='shadow-xl hover:shadow-2xl transition-all duration-300 border-t-4 border-t-primary group'>
                <CardHeader className='pb-4'>
                  <div className='flex items-start gap-4'>
                    <div className='bg-primary/10 w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform'>
                      <Shield className='h-7 w-7 text-primary' />
                    </div>
                    <div>
                      <CardTitle className='text-xl font-bold text-foreground mb-2'>
                        Юридическая значимость
                      </CardTitle>
                      <CardDescription className='text-base leading-relaxed'>
                        Все документы, подписанные в системе, имеют полную юридическую силу и
                        равнозначны документам с собственноручной подписью.
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className='bg-gradient-to-r from-primary/5 to-muted/30 rounded-lg p-4 border border-primary/20'>
                    <p className='text-sm text-muted-foreground flex items-start gap-2'>
                      <CheckCircle2 className='h-4 w-4 text-primary mt-0.5 flex-shrink-0' />
                      <span>
                        Соответствие Федеральному закону № 63-ФЗ "Об электронной подписи"
                      </span>
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Advantage 2 */}
              <Card className='shadow-xl hover:shadow-2xl transition-all duration-300 border-t-4 border-t-primary group'>
                <CardHeader className='pb-4'>
                  <div className='flex items-start gap-4'>
                    <div className='bg-primary/10 w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform'>
                      <Globe className='h-7 w-7 text-primary' />
                    </div>
                    <div>
                      <CardTitle className='text-xl font-bold text-foreground mb-2'>
                        Дистанционное подписание
                      </CardTitle>
                      <CardDescription className='text-base leading-relaxed'>
                        Подписание всех необходимых документов возможно из любой точки мира, без
                        необходимости посещать офис или встречаться с представителями компании.
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className='bg-gradient-to-r from-primary/5 to-muted/30 rounded-lg p-4 border border-primary/20'>
                    <p className='text-sm text-muted-foreground flex items-start gap-2'>
                      <CheckCircle2 className='h-4 w-4 text-primary mt-0.5 flex-shrink-0' />
                      <span>Работает на любом устройстве: ПК, планшет, смартфон</span>
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Advantage 3 */}
              <Card className='shadow-xl hover:shadow-2xl transition-all duration-300 border-t-4 border-t-primary group'>
                <CardHeader className='pb-4'>
                  <div className='flex items-start gap-4'>
                    <div className='bg-primary/10 w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform'>
                      <Lock className='h-7 w-7 text-primary' />
                    </div>
                    <div>
                      <CardTitle className='text-xl font-bold text-foreground mb-2'>
                        Безопасность транзакций
                      </CardTitle>
                      <CardDescription className='text-base leading-relaxed'>
                        Система использует современные методы защиты информации, гарантирующие
                        сохранность ваших инвестиций и персональных данных.
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className='bg-gradient-to-r from-primary/5 to-muted/30 rounded-lg p-4 border border-primary/20'>
                    <p className='text-sm text-muted-foreground flex items-start gap-2'>
                      <CheckCircle2 className='h-4 w-4 text-primary mt-0.5 flex-shrink-0' />
                      <span>Шифрование данных по стандарту ГОСТ и SSL/TLS</span>
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Advantage 4 */}
              <Card className='shadow-xl hover:shadow-2xl transition-all duration-300 border-t-4 border-t-primary group'>
                <CardHeader className='pb-4'>
                  <div className='flex items-start gap-4'>
                    <div className='bg-primary/10 w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform'>
                      <FileSearch className='h-7 w-7 text-primary' />
                    </div>
                    <div>
                      <CardTitle className='text-xl font-bold text-foreground mb-2'>
                        Прозрачность процессов
                      </CardTitle>
                      <CardDescription className='text-base leading-relaxed'>
                        Инвестор в любой момент имеет доступ к истории подписанных документов,
                        может отслеживать статус каждого документа и получать уведомления о всех
                        изменениях в режиме реального времени.
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className='bg-gradient-to-r from-primary/5 to-muted/30 rounded-lg p-4 border border-primary/20'>
                    <p className='text-sm text-muted-foreground flex items-start gap-2'>
                      <CheckCircle2 className='h-4 w-4 text-primary mt-0.5 flex-shrink-0' />
                      <span>Полная история операций с метками времени</span>
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* How It Works */}
          <div className='mb-16'>
            <div className='text-center mb-12'>
              <Badge variant='outline' className='mb-4 px-4 py-2'>
                <Zap className='h-4 w-4 mr-2' />
                Простой процесс
              </Badge>
              <h2 className='text-3xl md:text-4xl font-bold text-foreground mb-4'>
                Как это работает
              </h2>
              <p className='text-lg text-muted-foreground max-w-2xl mx-auto'>
                Подпишите инвестиционные документы за несколько минут
              </p>
            </div>

            <div className='space-y-6'>
              {/* Step 1 */}
              <Card className='shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-l-primary'>
                <CardContent className='pt-6'>
                  <div className='flex items-start gap-6'>
                    <div className='bg-primary text-primary-foreground w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold flex-shrink-0'>
                      1
                    </div>
                    <div className='flex-1'>
                      <h3 className='text-xl font-semibold text-foreground mb-2 flex items-center gap-2'>
                        Регистрация в системе
                        <Clock className='h-5 w-5 text-muted-foreground' />
                      </h3>
                      <p className='text-muted-foreground leading-relaxed'>
                        Получите доступ к личному кабинету после простой регистрации. Система
                        автоматически создаст для вас безопасное хранилище документов.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Step 2 */}
              <Card className='shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-l-primary'>
                <CardContent className='pt-6'>
                  <div className='flex items-start gap-6'>
                    <div className='bg-primary text-primary-foreground w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold flex-shrink-0'>
                      2
                    </div>
                    <div className='flex-1'>
                      <h3 className='text-xl font-semibold text-foreground mb-2'>
                        Получение документов
                      </h3>
                      <p className='text-muted-foreground leading-relaxed'>
                        После выбора проекта и суммы инвестиций, документы автоматически
                        формируются и отправляются вам для ознакомления и подписания.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Step 3 */}
              <Card className='shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-l-primary'>
                <CardContent className='pt-6'>
                  <div className='flex items-start gap-6'>
                    <div className='bg-primary text-primary-foreground w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold flex-shrink-0'>
                      3
                    </div>
                    <div className='flex-1'>
                      <h3 className='text-xl font-semibold text-foreground mb-2'>
                        Электронная подпись
                      </h3>
                      <p className='text-muted-foreground leading-relaxed mb-4'>
                        Подпишите документы с помощью квалифицированной электронной подписи (КЭП)
                        или простой электронной подписи через SMS-код.
                      </p>
                      <div className='bg-muted/30 rounded-lg p-4'>
                        <p className='text-sm text-muted-foreground'>
                          💡 КЭП можно получить у аккредитованных удостоверяющих центров или
                          использовать упрощенную подпись через Госуслуги
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Step 4 */}
              <Card className='shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-l-primary'>
                <CardContent className='pt-6'>
                  <div className='flex items-start gap-6'>
                    <div className='bg-primary text-primary-foreground w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold flex-shrink-0'>
                      4
                    </div>
                    <div className='flex-1'>
                      <h3 className='text-xl font-semibold text-foreground mb-2 flex items-center gap-2'>
                        Готово!
                        <Sparkles className='h-5 w-5 text-primary' />
                      </h3>
                      <p className='text-muted-foreground leading-relaxed'>
                        Документы подписаны и имеют полную юридическую силу. Вы можете в любой
                        момент скачать их из личного кабинета.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* CTA Section */}
          <Card className='shadow-2xl border-t-4 border-t-primary bg-gradient-to-br from-card to-muted/30'>
            <CardContent className='pt-8 pb-8'>
              <div className='text-center space-y-6'>
                <div>
                  <h3 className='text-2xl font-bold text-foreground mb-3'>
                    Готовы начать инвестировать?
                  </h3>
                  <p className='text-muted-foreground max-w-2xl mx-auto'>
                    Все документы оформляются онлайн через защищенную систему электронного
                    документооборота
                  </p>
                </div>
                <Button
                  size='lg'
                  className='shadow-xl hover:shadow-2xl transition-all duration-300 text-lg px-10 py-6'>
                  Начать инвестировать
                  <ArrowRight className='ml-2 h-5 w-5' />
                </Button>
                <div className='pt-4 border-t border-border'>
                  <p className='text-sm text-muted-foreground flex items-center justify-center gap-2'>
                    <Lock className='h-4 w-4 text-primary' />
                    Защищено технологиями СКБ Контур
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default EDOPage;