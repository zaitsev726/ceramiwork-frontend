// src/components/About/Contacts/index.tsx

import { FC } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock, ExternalLink, MapPin, MessageSquare, Phone, Sparkles } from 'lucide-react';
import { InstagramIcon, PinterestIcon, TGIcon, VKIcon, YoutubeIcon } from 'assets/icons';

const ContactsPage: FC = () => {
  return (
    <div className='min-h-screen bg-gradient-to-br from-background via-muted/20 to-background'>
      {/* Hero Section */}
      <section className='py-16 px-4'>
        <div className='container mx-auto max-w-6xl'>
          <div className='text-center mb-12'>
            <Badge variant='outline' className='mb-4 px-4 py-2'>
              <MessageSquare className='h-4 w-4 mr-2' />
              Свяжитесь с нами
            </Badge>
            <h1 className='text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight'>
              Мы всегда{' '}
              <span className='bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent'>
                на связи
              </span>
            </h1>
            <p className='text-lg text-muted-foreground max-w-2xl mx-auto'>
              Свяжитесь с нашей командой любым удобным способом. Мы ответим на все ваши вопросы об
              инвестициях в недвижимость.
            </p>
          </div>

          {/* Contact Cards Grid */}
          <div className='grid md:grid-cols-2 gap-6 mb-12'>
            {/* Contact Information Card */}
            <Card className='shadow-xl hover:shadow-2xl transition-all duration-300 border-l-4 border-l-primary'>
              <CardHeader className='pb-4'>
                <div className='bg-primary/10 w-14 h-14 rounded-xl flex items-center justify-center mb-4'>
                  <Phone className='h-7 w-7 text-primary' />
                </div>
                <CardTitle className='text-2xl font-bold text-foreground'>
                  Связаться с нами
                </CardTitle>
                <CardDescription className='text-base'>
                  Позвоните или напишите нам для консультации
                </CardDescription>
              </CardHeader>
              <CardContent className='space-y-6'>
                <div className='space-y-4'>
                  <div className='bg-muted/30 rounded-lg p-4 hover:bg-muted/50 transition-colors group'>
                    <div className='flex items-center gap-3 mb-2'>
                      <Phone className='h-5 w-5 text-primary' />
                      <span className='text-sm text-muted-foreground'>Телефон</span>
                    </div>
                    <a
                      href='tel:+79139131313'
                      className='text-lg font-semibold text-foreground hover:text-primary transition-colors group-hover:translate-x-1 inline-block'>
                      +7 (913) 913-13-13
                    </a>
                  </div>

                  {/*<div className='bg-muted/30 rounded-lg p-4 hover:bg-muted/50 transition-colors group'>*/}
                  {/*  <div className='flex items-center gap-3 mb-2'>*/}
                  {/*    <Mail className='h-5 w-5 text-primary' />*/}
                  {/*    <span className='text-sm text-muted-foreground'>Email</span>*/}
                  {/*  </div>*/}
                  {/*  <a*/}
                  {/*    href='mailto:support@kalitka.moscow'*/}
                  {/*    className='text-lg font-semibold text-foreground hover:text-primary transition-colors group-hover:translate-x-1 inline-block break-all'>*/}
                  {/*    support@kalitka.moscow*/}
                  {/*  </a>*/}
                  {/*</div>*/}
                </div>

                <Button className='w-full shadow-lg hover:shadow-xl transition-all duration-300'>
                  <MessageSquare className='h-5 w-5 mr-2' />
                  Написать нам
                </Button>
              </CardContent>
            </Card>

            {/* Working Hours Card */}
            <Card className='shadow-xl hover:shadow-2xl transition-all duration-300 border-l-4 border-l-primary'>
              <CardHeader className='pb-4'>
                <div className='bg-primary/10 w-14 h-14 rounded-xl flex items-center justify-center mb-4'>
                  <Clock className='h-7 w-7 text-primary' />
                </div>
                <CardTitle className='text-2xl font-bold text-foreground'>График работы</CardTitle>
                <CardDescription className='text-base'>
                  Мы работаем для вашего удобства
                </CardDescription>
              </CardHeader>
              <CardContent className='space-y-6'>
                <div className='bg-gradient-to-r from-muted/30 to-primary/10 rounded-lg p-6 border border-primary/20'>
                  <div className='space-y-3'>
                    <div className='flex items-center justify-between'>
                      <span className='text-foreground font-medium'>Понедельник - Пятница</span>
                      <Badge variant='outline' className='bg-primary/10'>
                        9:00 - 18:00
                      </Badge>
                    </div>
                    <div className='h-px bg-border' />
                    <div className='flex items-center justify-between'>
                      <span className='text-foreground font-medium'>Суббота</span>
                      <Badge variant='outline' className='bg-primary/10'>
                        10:00 - 16:00
                      </Badge>
                    </div>
                    <div className='h-px bg-border' />
                    <div className='flex items-center justify-between'>
                      <span className='text-foreground font-medium'>Воскресенье</span>
                      <Badge variant='secondary'>Выходной</Badge>
                    </div>
                  </div>
                </div>

                <div className='bg-accent/10 border border-accent/20 rounded-lg p-4'>
                  <p className='text-sm text-muted-foreground flex items-start gap-2'>
                    <Sparkles className='h-4 w-4 text-accent mt-0.5 flex-shrink-0' />
                    <span>
                      Для индивидуальных консультаций возможна запись на удобное для вас время
                    </span>
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Office Location Card */}
          <Card className='shadow-2xl border-t-4 border-t-primary mb-12'>
            <CardHeader className='pb-4'>
              <div className='flex items-start gap-4'>
                <div className='bg-primary/10 w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0'>
                  <MapPin className='h-7 w-7 text-primary' />
                </div>
                <div>
                  <CardTitle className='text-2xl font-bold text-foreground mb-2'>
                    Наш офис
                  </CardTitle>
                  <CardDescription className='text-base'>
                    Приходите к нам на личную встречу для подробной консультации
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className='space-y-6'>
              <div className='bg-gradient-to-r from-primary/5 via-muted/30 to-primary/5 rounded-lg p-6 border border-primary/20'>
                <p className='text-lg text-foreground font-medium leading-relaxed'>
                  630004, Новосибирская область, г. Новосибирск,
                  <br />
                  проспект Димитрова, 4/1, офис 9D
                </p>
              </div>

              <div className='rounded-xl overflow-hidden shadow-lg border border-border'>
                <div className='aspect-[16/9] md:aspect-[21/9]'>
                  <iframe
                    title='Карта офиса'
                    src='https://yandex.ru/map-widget/v1/?um=constructor%3A707fa8cf14309023dd0a2e6d89384c749ebef0ec53ba494ae18ec0b2f7f920ee&amp;source=constructor'
                    width='100%'
                    height='100%'
                    style={{ border: 0 }}
                    allowFullScreen
                    loading='lazy'
                  />
                </div>
              </div>

              <Button
                variant='outline'
                className='w-full shadow-lg hover:shadow-xl transition-all duration-300 border-primary/50 hover:border-primary hover:bg-primary/10'>
                <ExternalLink className='h-5 w-5 mr-2' />
                Открыть в Яндекс.Картах
              </Button>
            </CardContent>
          </Card>

          {/* Social Media Card */}
          <Card className='shadow-xl hover:shadow-2xl transition-all duration-300 bg-gradient-to-br from-card to-muted/30'>
            <CardHeader className='pb-6'>
              <CardTitle className='text-2xl font-bold text-foreground flex items-center gap-3'>
                <MessageSquare className='h-6 w-6 text-primary' />
                Социальные сети
              </CardTitle>
              <CardDescription className='text-base'>
                Подписывайтесь на наши социальные сети, чтобы быть в курсе последних новостей и
                предложений
              </CardDescription>
            </CardHeader>
            <CardContent className='space-y-6'>
              <div className='flex flex-wrap gap-4 justify-center md:justify-start'>
                <a
                  href='#'
                  target='_blank'
                  rel='noreferrer'
                  className='group bg-muted/50 hover:bg-primary/10 w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg border border-border hover:border-primary'>
                  <VKIcon className='transition-transform group-hover:scale-110' />
                </a>
                <a
                  href='#'
                  target='_blank'
                  rel='noreferrer'
                  className='group bg-muted/50 hover:bg-primary/10 w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg border border-border hover:border-primary'>
                  <TGIcon className='transition-transform group-hover:scale-110' />
                </a>
                <a
                  href='#'
                  target='_blank'
                  rel='noreferrer'
                  className='group bg-muted/50 hover:bg-primary/10 w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg border border-border hover:border-primary'>
                  <YoutubeIcon className='transition-transform group-hover:scale-110' />
                </a>
                <a
                  href='#'
                  target='_blank'
                  rel='noreferrer'
                  className='group bg-muted/50 hover:bg-primary/10 w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg border border-border hover:border-primary'>
                  <PinterestIcon className='transition-transform group-hover:scale-110' />
                </a>
                <a
                  href='#'
                  target='_blank'
                  rel='noreferrer'
                  className='group bg-muted/50 hover:bg-primary/10 w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg border border-border hover:border-primary'>
                  <InstagramIcon className='transition-transform group-hover:scale-110' />
                </a>
              </div>

              <div className='bg-muted/30 border border-border rounded-lg p-4'>
                <p className='text-xs text-muted-foreground'>
                  * Instagram принадлежит компании Meta, деятельность которой признана
                  экстремистской в РФ
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default ContactsPage;