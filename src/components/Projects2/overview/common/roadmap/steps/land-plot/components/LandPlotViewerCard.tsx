/**
 * LandPlotViewerCard - Карточка LAND_PLOT для публичного просмотра
 */

import { FC } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alerts';
import { FileText, Info } from 'lucide-react';
import { ViewerCardProps } from '../../../core/StepRegistry';
import { LandPlotStep } from '../types';
import { LAND_PLOT_META } from '../constants';
import { formatCurrency, getLandPlotIcon } from '../../../core/utils';

/**
 * Карточка этапа LAND_PLOT для публичного просмотра (магазин)
 */
export const LandPlotViewerCard: FC<ViewerCardProps<LandPlotStep>> = ({ step }) => {
  return (
    <Card className='shadow-lg border-l-4 border-l-accent'>
      <CardHeader className='bg-gradient-to-r from-accent/10 to-muted/20'>
        <div className='flex items-center justify-between'>
          <CardTitle className='text-xl font-semibold text-foreground flex items-center gap-2'>
            <span className='text-2xl'>{LAND_PLOT_META.icon}</span>
            {step.title}
          </CardTitle>
          <Badge variant='outline' className='bg-accent/10'>
            {getLandPlotIcon('h-3 w-3 mr-1')}
            Покупка земли
          </Badge>
        </div>
      </CardHeader>

      <CardContent className='space-y-4 pt-6'>
        {/* Стоимость */}
        <div className='flex justify-between items-center'>
          <span className='text-muted-foreground'>Стоимость земельного участка:</span>
          <span className='font-semibold text-foreground text-lg'>
            {formatCurrency(step.amount)}
          </span>
        </div>

        {/* Описание процесса */}
        <Alert className='bg-muted/50'>
          <Info className='h-4 w-4' />
          <AlertDescription className='text-sm'>
            <p className='font-medium mb-1'>Процесс покупки земли:</p>
            <ul className='list-disc list-inside space-y-1 text-muted-foreground'>
              <li>Подписание договора с продавцом во внешней системе ЭДО</li>
              <li>Подтверждение вашей подписи в системе</li>
              <li>Оплата стоимости земельного участка</li>
            </ul>
          </AlertDescription>
        </Alert>

        {/* Документы */}
        <div className='p-3 bg-muted/30 rounded-md border border-border'>
          <div className='flex items-center gap-2 text-muted-foreground'>
            <FileText className='h-4 w-4' />
            <span className='text-sm'>Договор будет сформирован после участия в проекте</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
