import { FC, ReactNode } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alerts';
import { FilePreviewButton } from '@/components/common/File/FilePreviewButton';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileSignature,
  Loader2,
  LucideIcon,
  Upload
} from 'lucide-react';
import { DocumentViewPreview } from '@/clients/documentmanagement/root/dto/DocumentViewPreview';

export interface SigningStatus {
  label: string;
  variant: 'default' | 'secondary' | 'outline';
  description: string;
  icon: LucideIcon;
}

interface BaseDocumentSignerProps {
  /** Документ для подписания */
  document: DocumentViewPreview;
  /** Заголовок компонента */
  title: string;
  /** Иконка для заголовка */
  titleIcon: LucideIcon;
  /** Цвет акцентной границы (border-l-{color}) */
  accentColor: 'primary' | 'accent';
  /** Информация о статусе подписания */
  statusInfo: SigningStatus;
  /** Может ли текущий пользователь подписать документ */
  canSign: boolean;
  /** Роль текущего пользователя */
  currentUserRole: 'ADMIN' | 'BUYER';
  /** Завершен ли процесс подписания */
  isCompleted: boolean;
  /** Загружается ли документ в ЭДО */
  isUploading: boolean;
  /** Обработчик загрузки в ЭДО */
  onUploadToEDMS: () => void;
  /** Обработчик открытия ЭДО */
  onOpenEDMS: () => void;
  /** Дополнительный контент (опционально) */
  additionalContent?: ReactNode;
  /** Текст для кнопки загрузки (по умолчанию "Загрузить документ в ЭДО") */
  uploadButtonText?: string;
  /** Сообщение при успешном завершении */
  completionMessage?: string;
}

/**
 * Базовый компонент для подписания документов через систему ЭДО
 *
 * Универсальный интерфейс подписания:
 * - Отображение статуса документа через badge
 * - Список участников с индикацией подписания
 * - Кнопки действий в зависимости от роли и статуса
 * - Дисклеймер о времени синхронизации с ЭДО
 *
 * Процесс подписания:
 * 1. Администратор загружает документ в ЭДО
 * 2. Участники переходят в ЭДО для подписания
 * 3. Backend автоматически синхронизирует статусы (требует времени)
 * 4. После подписания всеми участниками - документ завершен
 */
export const BaseDocumentSigner: FC<BaseDocumentSignerProps> = ({
  document,
  title,
  titleIcon: TitleIcon,
  accentColor,
  statusInfo,
  canSign,
  currentUserRole,
  isCompleted,
  isUploading,
  onUploadToEDMS,
  onOpenEDMS,
  additionalContent,
  uploadButtonText = 'Загрузить документ в ЭДО',
  completionMessage = 'Документ успешно подписан всеми участниками'
}) => {
  const hasEdmsUrl = !!document.externalUrl;
  const StatusIcon = statusInfo.icon;

  return (
    <Card
      className={`shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 ${
        accentColor === 'primary' ? 'border-l-primary' : 'border-l-accent'
      }`}>
      <CardHeader className='pb-4'>
        <div className='flex flex-col gap-3'>
          <div className='flex items-center justify-between'>
            <CardTitle className='text-lg font-semibold text-foreground flex items-center gap-2'>
              <TitleIcon className={`h-5 w-5 text-${accentColor}`} />
              {title}
            </CardTitle>
            <Badge variant={statusInfo.variant} className='gap-1'>
              <StatusIcon className='h-3 w-3' />
              {statusInfo.label}
            </Badge>
          </div>

          {/* Статусы участников - компактно через badges */}
          <div className='flex items-center gap-2 text-sm'>
            <span className='text-muted-foreground'>Подписи:</span>
            {document.participants.map((participant, index) => (
              <Badge
                key={index}
                variant={participant.signed ? 'default' : 'secondary'}
                className='text-xs'>
                {participant.participationOrder === 1 ? 'Админ' : 'Инвестор'}{' '}
                {participant.signed ? '✓' : '○'}
              </Badge>
            ))}
          </div>
        </div>
      </CardHeader>

      <CardContent className='space-y-4'>
        {/* Информация о документе - компактно */}
        <div className='flex items-center justify-between p-4 bg-muted/30 rounded-lg border border-border'>
          <div className='flex items-center gap-3 flex-1 min-w-0'>
            <FileSignature className='h-5 w-5 text-muted-foreground flex-shrink-0' />
            <div className='min-w-0 flex-1'>
              <p className='font-medium text-foreground truncate'>
                {document.fileNameData.name}.{document.fileNameData.extension}
              </p>
              <p className='text-xs text-muted-foreground'>№{document.publicId}</p>
            </div>
          </div>
          <div className='flex gap-2 flex-shrink-0'>
            {document.externalUrl && (
              <Button
                variant='ghost'
                size='sm'
                onClick={() => window.open(document.externalUrl, '_blank')}>
                <ExternalLink className='h-4 w-4' />
              </Button>
            )}
            <FilePreviewButton
              fileId={document.fileId}
              fileName={`${document.fileNameData.name}.${document.fileNameData.extension}`}
              size='sm'
              variant='ghost'
              iconOnly
            />
          </div>
        </div>

        {/* Дополнительный контент (если есть) */}
        {additionalContent}

        {/* Описание статуса */}
        {statusInfo.description && (
          <Alert className={isCompleted ? 'border-primary bg-primary/5' : ''}>
            <StatusIcon className='h-4 w-4' />
            <AlertTitle>Статус подписания</AlertTitle>
            <AlertDescription>{statusInfo.description}</AlertDescription>
          </Alert>
        )}

        {/* Дисклеймер о синхронизации с ЭДО */}
        {hasEdmsUrl && !isCompleted && (
          <Alert className='border-accent/30 bg-accent/5'>
            <Clock className='h-4 w-4 text-accent' />
            <AlertDescription className='text-sm text-muted-foreground'>
              <strong className='text-foreground'>Важно:</strong> Синхронизация с системой ЭДО
              занимает некоторое время. После подписания документа в ЭДО подождите несколько минут,
              пока статус обновится автоматически.
            </AlertDescription>
          </Alert>
        )}

        {/* Действия - компактно, только необходимое */}
        <div className='space-y-3'>
          {!hasEdmsUrl && currentUserRole === 'ADMIN' && !isCompleted && (
            <Button
              onClick={onUploadToEDMS}
              disabled={isUploading}
              className={`w-full ${accentColor === 'accent' ? 'bg-accent text-accent-foreground hover:bg-accent/90' : ''}`}
              size='lg'>
              {isUploading ? (
                <>
                  <Loader2 className='h-4 w-4 mr-2 animate-spin' />
                  Загрузка в ЭДО...
                </>
              ) : (
                <>
                  <Upload className='h-4 w-4 mr-2' />
                  {uploadButtonText}
                </>
              )}
            </Button>
          )}

          {!hasEdmsUrl && currentUserRole === 'BUYER' && !isCompleted && (
            <Alert>
              <AlertDescription>
                Ожидание загрузки документа администратором в систему ЭДО.
              </AlertDescription>
            </Alert>
          )}

          {hasEdmsUrl && canSign && (
            <Button onClick={onOpenEDMS} variant='default' className='w-full' size='lg'>
              <ExternalLink className='h-4 w-4 mr-2' />
              Перейти в ЭДО для подписания
            </Button>
          )}

          {hasEdmsUrl && !canSign && !isCompleted && (
            <Alert>
              <AlertCircle className='h-4 w-4' />
              <AlertDescription>
                {currentUserRole === 'ADMIN'
                  ? 'Ожидается подписание покупателем'
                  : 'Ожидается подписание администратором'}
              </AlertDescription>
            </Alert>
          )}

          {isCompleted && (
            <Alert className='border-primary bg-primary/5'>
              <CheckCircle2 className='h-4 w-4 text-primary' />
              <AlertTitle className='text-primary'>Документ подписан</AlertTitle>
              <AlertDescription>{completionMessage}</AlertDescription>
            </Alert>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
