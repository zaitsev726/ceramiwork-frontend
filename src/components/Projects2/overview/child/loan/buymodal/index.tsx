import React, { FC, useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Card } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

export const BuyLoanAgreementProject: FC = () => {
  const [buyerType, setBuyerType] = useState<'individual' | 'company'>('individual');
  const [selectedDoc, setSelectedDoc] = useState<string | null>(null);

  const [open, setOpen] = useState(false);

  const handleContinue = () => {
    // 👉 здесь пишешь бизнес-логику
    console.log('Продолжить оформление...');

    // закрыть модалку
    setOpen(false);
  };

  const documents = {
    individual: ['Договор купли-продажи.pdf', 'График платежей.xlsx', 'Паспортные данные.docx'],
    company: [
      'Договор купли-продажи.pdf',
      'График платежей.xlsx',
      'Устав компании.pdf',
      'Выписка ЕГРЮЛ.pdf'
    ]
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button onClick={() => setOpen(true)}>Участвовать</Button>
      </DialogTrigger>
      <DialogContent className='!max-w-fit'>
        <DialogHeader>
          <DialogTitle>Покупка долевого проекта</DialogTitle>
          <DialogDescription>
            Выберите, как оформить покупку, и ознакомьтесь с необходимыми документами.
          </DialogDescription>
        </DialogHeader>
        <div className='grid md:grid-cols-2 gap-6 mt-4'>
          {/* Левая колонка */}
          <div className='space-y-4'>
            <ToggleGroup
              type='single'
              value={buyerType}
              onValueChange={val => val && setBuyerType(val as 'individual' | 'company')}
              className='grid grid-cols-2 gap-2'>
              <ToggleGroupItem
                value='individual'
                aria-label='Физ. лицо'
                className='data-[state=on]:bg-primary data-[state=on]:text-primary-foreground'>
                Физическое лицо
              </ToggleGroupItem>
              <ToggleGroupItem
                value='company'
                aria-label='Юр. лицо'
                className='data-[state=on]:bg-primary data-[state=on]:text-primary-foreground'>
                Юридическое лицо
              </ToggleGroupItem>
            </ToggleGroup>

            <div>
              <h3 className='font-semibold mb-2'>Необходимые документы</h3>
              <ScrollArea className='h-64 pr-2'>
                <div className='space-y-2'>
                  {documents[buyerType].map(doc => (
                    <Card
                      key={doc}
                      className='flex items-center justify-between px-4 py-3 cursor-pointer hover:bg-accent'>
                      <span className='text-sm font-medium'>{doc}</span>
                      <div className='flex gap-2'>
                        <Button variant='outline' size='sm' onClick={() => setSelectedDoc(doc)}>
                          Просмотреть
                        </Button>
                        <Button size='sm'>Скачать</Button>
                      </div>
                    </Card>
                  ))}
                </div>
              </ScrollArea>
            </div>
          </div>

          {/* Правая колонка */}
          <div className='flex flex-col'>
            <h3 className='font-semibold mb-2'>Предпросмотр документа</h3>
            <Card className='flex-1 flex items-center justify-center text-muted-foreground'>
              {selectedDoc ? (
                <span>Здесь будет показан документ: {selectedDoc}</span>
              ) : (
                <span>Выберите документ для просмотра</span>
              )}
            </Card>
          </div>
        </div>

        <Separator className='my-4' />

        <div className='flex items-center justify-between'>
          <div className='font-semibold'>Стоимость проекта: 45 000 000 ₽</div>
          <Button size='lg' onClick={handleContinue}>
            Участвовать
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};